---
layout: guide
title: "How-tos · GAS Ability & Status Effect System"
nav: How-tos
order: 4
permalink: /docs/ability-status/how-to/
description: "Answers to the common tasks in GAS Ability & Status Effect System: enemies that cast back from a Behavior Tree or State Tree, passive and triggered abilities, abilities granted in play, events, glints, saving, multiplayer, rebinding, your own HUD, effects through Gameplay Cues, animations and abilities of your own."
---

# How-tos

The tasks buyers come back for, each answered in steps, Blueprint first and C++ after where both
apply. They build on the [quickstart](quickstart.md)'s character and targets and the words in
[Concepts](concepts.md).

## Let an enemy cast back

An enemy casts with the same component as the player. With no camera to aim from, it aims at the
target its AI gives it.

1. Add **AS Ability System** to the enemy's Blueprint, and add its abilities to **Starting
   Abilities**.
2. Set its **Team** to `2`, and the player's to `1`. An ability that affects **Enemies** passes
   over its caster's team, so enemies on one team don't hit each other. Team 0, the default, is
   hostile to everyone.
3. Turn off **Show HUD** and **Bind Slot Input**: they are for a player's pawn.
4. Give it an AI that casts, one of these:
    - **A Behavior Tree.** Add a blackboard key of type Object (base class Actor), `Target`. Under a
      Selector, a Sequence with the **Can Cast** decorator, then the **Cast Ability** task and a short
      **Wait**; beside it, a **Wait** for when nothing can go. Set the decorator's and the task's
      **Ability**, or leave it None for the best one ready, and their **Target** to the key. Your
      controller sets the key to the player (**Set Value as Object**).
    - **A State Tree** (schema State Tree AI Component). A state with the **Can Cast** condition on
      entering and the **Cast Ability** task, its **Target** bound to the player, or unbound for the
      AI controller's focus; after it, a state that waits, and back.
    - **Your own code.** Call **Cast At** (Ability, Target) on the component where your AI decides
      to attack, and **Can Cast At** or **Get Best Ability** to choose.

The demo's dummies are set up this way, in `Demo/AI`. When one is hurt, it takes whoever hurt it as
its target for a few seconds: the Duelist's tree, `BT_Duelist`, throws a fan of Frost Bolts while
**Can Cast** holds, and the Warden's, `ST_Warden`, casts Grasp, then rests a moment. The casts run
on the server; one that can't go now (cooling down, blocked, out of reach) fails the task, and the
tree goes on to the next.

{% include figure.html src="demo-duel.jpg" alt="The demo's training ground: a Fireball on its way to the Duelist, the Fire-Warded dummy and a Training Dummy behind, a glint over the Duelist and the Training Dummy." caption="A Fireball on the demo's Duelist, whose Behavior Tree answers each hit with a fan of Frost Bolts." %}

```cpp
#include "ASAbilitySystemComponent.h"
#include "ASLibrary.h"

void AMyEnemy::Attack(AActor* Player)
{
	if (UASAbilitySystemComponent* Abilities = UASLibrary::GetAbilitySystem(this); Abilities && !Abilities->IsDead())
	{
		Abilities->CastAt(nullptr, Player);  // the best one ready; or a UASAbilityAsset* property set to DA_FrostBolt
	}
}
```

## Make a passive or triggered ability

An ability that goes off by itself: a chance to burn on every hit, damage back when hurt, a heal
on a kill, an aura.

1. Make an ability (**Gameplay > AS Ability**) as any other: its archetype, damage and effects.
2. Set **Trigger**:
    - **Passive**: once as it's granted, then each time its **Cooldown** ends. An **Area** around the
      caster with **Follow Caster** on and no **Duration** is an aura for as long as it's granted.
    - **On Hit**, **On Damaged**, **On Kill** or **On Status**: at the target hit, the attacker, the
      one killed or the target the status landed on. **Trigger Chance** is the chance each time, and
      **Trigger Tags** narrow it to damage types or statuses.
3. Set its **Cooldown** as its internal cooldown (Ignite's 2 s keeps it to once every 2 seconds),
   and its **Cost Resource** to None to make it free.
4. Add it to **Starting Abilities**, or grant it with **Grant Ability**: it takes no slot, and the
   HUD shows it over the hotbar.

The plugin's Ignite (On Hit), Thorns (On Damaged) and Frost Aura (an aura) are ready to copy. Bind
**On Ability Triggered** on the component to know when one goes off.
[Triggers](reference.md#triggers) has the rules.

## Give an ability during play

A pickup, a level-up or a trainer grants an ability with **Grant Ability**, on the server.

1. In the pickup's Blueprint, on **On Component Begin Overlap**, check **Has Authority**.
2. Call **Get Ability System** with **Other Actor**. If it is valid, call **Grant Ability** with
   the ability, a **Slot** and a **Level** of 1.

Slots count from 0: slot `6` is key <kbd>7</kbd>, and `-1` grants it with no slot, for an ability
your own code activates. An ability already granted moves to the new slot. **Remove Ability**
takes it away again. The hotbar follows at once, and **On Abilities Changed** fires.

> [!WARNING]
> An ability your Blueprint names, as here, ships in a packaged game; one granted only by name
> doesn't ([Packaging](reference.md#packaging)).

## React to damage, healing and death

The component's events fire on every machine, once armor and resistances are counted.

1. Select the **AS Ability System** component in your Blueprint, and in the **Details** panel's
   **Events**, click **+** beside **On Damaged**, **On Healed** or **On Died**.
2. Use what the event gives: for damage, **Amount** (the whole hit), **Absorbed** (the part the
   shield took), **Damage Type** (`Damage.Fire`...), **Critical** and **Instigator**; **Killer**
   for a death.

A dead actor can't act, be hit or get statuses. For a respawn on the spot, call **Revive** on the
server with the health to come back with (`1` is full). For a new pawn, the new pawn's component
starts fresh: [save](#save-and-load-abilities-and-statuses) what should carry over.

For a status starting or ending, wait on its tag ([Events](reference.md#events)).

```cpp
// In BeginPlay; OnHurt is a UFUNCTION with the event's parameters.
if (UASAbilitySystemComponent* Abilities = UASLibrary::GetAbilitySystem(this))
{
	Abilities->OnDamaged.AddDynamic(this, &AMyCharacter::OnHurt);
}

void AMyCharacter::OnHurt(UASAbilitySystemComponent* Target, float Amount, float Absorbed,
                          FGameplayTag DamageType, bool bCritical, AActor* Instigator)
{
	UE_LOG(LogTemp, Log, TEXT("%.0f %s damage from %s, %.0f on the shield"), Amount,
	       *DamageType.ToString(), *GetNameSafe(Instigator), Absorbed);
}
```

## Show what the player can use

An **AS Glint** is a small sparkle on whatever the player can cast at, pick up or use. The demo's
dummies each carry one while they stand.

1. In the Blueprint of the target, item or prop, click **Add** and search `AS Glint`.
2. Move it to where it should shine. Set **Range** to the distance it should show from.
3. When the thing can't be used any more, such as a target dead or an item picked up, call **Set
   Glint On** with it unticked; tick it again when it can.

To turn glints off, untick the component's **Glint On** for one, or **Glints** in **Project
Settings > Plugins > Ability & Status Effects** for the whole game. In play, **Set Glints Shown** on
**AS Glints** (the local player subsystem, from the player controller) turns them all on or off, for
an options menu.

## Count a successful cleanse

Give a character a training goal for removing a debuff with **Heal**. A key press alone
cannot tell you whether the character had a debuff to remove.

1. In the character Blueprint, select **AS Ability System** and bind **On Ability Cleansed**.
2. Check that **Ability** is `DA_Heal`, **Target** is Self and **Removed** is greater than zero.
3. Set a replicated Boolean for the goal on the server. Use **RepNotify** to update the
   player’s objective display. **Removed** counts effects, so clearing five stacks of
   Poisoned at once counts as one effect.

Use [On Damaged](reference.md#events) with **Absorbed** greater than zero to count a
shield taking a hit, even when health stays full.

## Save and load abilities and statuses

**Save Ability State** puts an actor's attributes, abilities with their slots and cooldowns, running
statuses with their stacks and time left, and rebound keys into one struct, **AS Saved State**, for
your own save game.

1. Open your SaveGame Blueprint (or make one: **Blueprint Class > SaveGame**) and add a variable of
   type **AS Saved State**.
2. To save: call **Save Ability State** with the player's pawn, set the variable to its result, and
   save the game as usual with **Save Game to Slot**.
3. To load: load the save game with **Load Game from Slot**, then call **Load Ability State** with
   the pawn and the variable, on the server, once the pawn is possessed. It returns false, having
   changed nothing, on a client or when the variable was never saved into.

Loading cancels a held cast. Cooldowns, shields, stack expiry and the delay to the next
periodic tick resume from the save. A pawn saved dead loads dead. Missing assets are skipped.
[Save](reference.md#save) lists what the struct holds.

```cpp
#include "ASLibrary.h"

// In your USaveGame subclass:
UPROPERTY(SaveGame) FASSavedState Abilities;

Save->Abilities = UASLibrary::SaveAbilityState(Pawn);   // save
UASLibrary::LoadAbilityState(Pawn, Save->Abilities);    // load, on the server
```

> [!NOTE]
> Rebound keys belong to the local player. For a remote player, save the client's bindings
> separately and restore each one with **Set Slot Key** on that client. The demo sends keys
> with its save request and returns them to the owning player after the server loads the state.
> Calling **Load Ability State** on a client leaves the keys unchanged.

## Play it in multiplayer

The owning player can start a predicted cast immediately. The server confirms it and
decides hits, damage and statuses. Projectiles and lingering areas replicate to clients.

1. Put the component on the pawn (as in the quickstart), not on the PlayerController, which other
   players don't have.
2. Grant, apply, load and revive on the server (**Has Authority**): those nodes do nothing on a
   client ([which](reference.md#multiplayer)). **Try Activate** and **Press Slot** work from the
   owning player's machine.
3. To test, open the **Play** button's menu, set **Number of Players** to 2 and **Net Mode** to
   **Play As Listen Server**, then Play.

Use **On Damaged** for feedback such as a hit flash on machines that receive the event.
Code that changes the game in response (a score, a loot drop) should check **Has Authority**.

## Let players rebind keys

1. In your options menu, add an **Input Key Selector** for each slot.
2. On its **On Key Selected**, call **Get Ability System** with the player's pawn, then **Set Slot
   Key** with the slot (0 for the first) and the **Selected Key**.

The hotbar shows the new key at once, and the gamepad button stays as it was. **Get Slot Key** gives
a slot's key now, to show in the menu. Rebound keys are saved by **Save Ability State**.

To change the keys for every player instead, copy `IMC_AbilitySlots` from the plugin's `Input`
folder into your project, change the copy, and set it as **Slot Mapping** in the
[settings](reference.md#settings).

## Restyle or replace the HUD

**Restyle it:**

1. Right-click in the Content Browser and pick **User Interface > Widget Blueprint**. In **Pick
   Parent Class**, search for and pick **AS HUD Widget**.
2. Design it as you like. A widget with a tree of its own keeps it in place of the built one,
   and the floating combat text still shows over it.
3. On the **Refresh** event, which fires each frame, read what to show from **Get Ability System**:
   the attributes with **Get Attribute**, **Get Statuses**, **Get Cooldown Remaining** for each of
   **Get Slot Ability**, **Get Cast** and **Get Last Failure**.
4. Set it as **HUD Class** in the [settings](reference.md#settings), or on one component.

**Replace it:** turn off **Show HUD** on the component and build your own widget from the same nodes.
The bars over heads are the **AS Overhead Bar** component's, apart from the HUD.

## Play your own effects through Gameplay Cues

Every ability's cast, effect and impact, and every status, play through Gameplay Cues. Set a cue of
your own to play something else, on every machine, without changing the ability.

1. Add a Gameplay Tag under `GameplayCue`, `GameplayCue.Fireball.Impact` say (Project Settings >
   Gameplay Tags).
2. Make a Blueprint whose parent is **Gameplay Cue Notify Static**, set its **Gameplay Cue Tag** to
   it, and override **On Execute**: a camera shake, a decal, a sound of your own. **Parameters**
   hold the **Location**, the **Normal** it faces, **Raw Magnitude** (the radius) and the **Source
   Object**, the ability asset.
3. In the ability, set **Impact Cue** to your tag. **Cast Cue** and **Effect Cue** work the same;
   an effect cue on a projectile or a lingering area gets **While Active** as it starts and **On
   Remove** as it ends, where a **Gameplay Cue Notify Actor** suits one that lasts.

Yours plays instead of the plugin's, so play the asset's own **Impact Effect** from it too if you
want both. A status's cue is the **Cue** on its **AS Status UI Data** component. The engine looks
for notifies under `/Game` unless the project names other folders.
[Gameplay Cues](reference.md#gameplay-cues) lists the inputs for each cue.

## Play an animation as an ability casts

1. Open the ability and set its **Cast Montage** to an Anim Montage of the caster's skeleton. **Hit
   Montage** plays on each target it hits.
2. Press Play and cast.

If nothing plays, the character's Anim Blueprint doesn't play the montage's slot. Open its
**AnimGraph** and add a **Slot 'DefaultSlot'** node before the **Output Pose**, or the slot your
montage uses.

## Make an enemy resist or ignore a status

- **Resist a damage type:** in its component's **Starting Values**, add **FireResistance** (or
  Frost, Lightning, Poison) at `0.75` to take a quarter of the damage, or `1` to take none.
  **Armor** lessens physical damage.
- **Ignore a status:** give it the tag `Immune.Burning` (or any status's `Immune.` tag), or
  `Immune.Debuff` for every debuff. On the server, **Add Loose Gameplay Tags** with the actor
  does it.

[Damage and resistances](concepts.md#damage-and-resistances) has the calculation, and
[Immunity](effects.md#immunity) the tags.

## Write what an ability does in Blueprint

For what the fields don't cover: a summon, a trap, a ward of your own.

1. Make a Blueprint class whose parent is **AS Gameplay Ability**.
2. Override **Fire** (Aim Point, Aim Actor), the ability's work once the cast is done, or **Apply
   To Target** (Target, Scale), what one hit does. Call the parent to keep the archetype's own
   work as well.
3. In an ability asset, set **Ability Class** to your Blueprint.

[Custom abilities](reference.md#custom-abilities-in-blueprint) has what each override gets and
what else the class gives.

## Use it with your own ability system component

Use this path when an existing GAS character should be a target for the kit. Keep its
existing component and ability setup. The plugin’s hotbar and casting workflow require
**AS Ability System**. Adding an attribute set alone won’t install them.

1. Add **AS Attribute Set** to the attribute sets your component starts with (in Lyra, an Ability
   Set's **Granted Attributes**).
2. Apply the plugin's statuses with **Apply Status**, deal damage with **Apply Damage**, and read
   with **Has Status** and **Get Attribute**. The plugin's abilities hit it as any other target.

Damage, the shield, the statuses and death work there; the events, the HUD, movement and casting
need the **AS Ability System** component.
[Other ability system components](reference.md#other-ability-system-components) has the whole
list.
