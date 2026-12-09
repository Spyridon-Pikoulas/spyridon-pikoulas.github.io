---
layout: guide
title: "How-tos · RPG Skill Tree & XP System"
nav: How-tos
order: 4
permalink: /docs/progression-skill-tree/how-to/
description: "Answers to the common tasks in RPG Skill Tree & XP System: XP from kills, pickups, places and quests, several tracks, GAS abilities, stats, level gates, timed buffs, XP lost on death, hidden content, respecs, attribute points, XP curves, your own UI, save and multiplayer."
---

# How-tos

The tasks buyers come back for, each answered in steps, in Blueprint, with C++ where both
apply. They build on the [quickstart](quickstart.md)'s Hero track and tree and the words in [Concepts](concepts.md).

## Give XP for kills, quests or anything else

**Add XP** gives a track XP; it runs on the server only.

1. Where the thing happens (an enemy's death, say), on the server, call **Get Progression
   Component** with the player's pawn, controller or PlayerState.
2. Call **Add XP** with the track, the amount and, if you like, a **Source** tag such as
   `XP.Kill.Wolf`.

The player levels up as far as the XP reaches, and the HUD shows it coming in.

```cpp
#include "PTLibrary.h"
#include "PTProgressionComponent.h"

void AWolf::Die(AController* Killer)
{
    if (UPTProgressionComponent* Progress = UPTLibrary::GetProgressionComponent(Killer))
    {
        Progress->AddXP(HeroTrack, 25, FGameplayTag::RequestGameplayTag("XP.Kill.Wolf"));
    }
}
```

With heyheythere's other plugins, the same node takes their events:

| From | Bind | Then |
|---|---|---|
| [Quest & Dialogue System](/docs/quest-dialogue/) | **On Quest State Changed** on **Get Quest Component** | when **New State** is **Completed**, **Add XP** |
| [Farming & Fishing System](/docs/farming-fishing/) | **On Harvested** on the Farmer Component, **On Fish Caught** on its **Get Fishing** | **Add XP** to a Farming or Fishing track, by count or **Size Cm** |

Bind them in your character Blueprint's **Event Possessed**, which runs on the server. To give each quest its own XP, keep a **Map** variable from quest to XP and look the
completed quest up in it.

## Give XP for a kill, a pickup, a use or a place found

An **XP Source** component gives it without a graph of your own.

1. In the Blueprint of the enemy, item, lever or area, click **Add** and search `XP Source`.
2. Set its **Track**, **XP** and **Trigger**:
   - **Enter**, a place found, and **Pickup** give when a player's pawn overlaps the actor: give
     it a collision that overlaps pawns, with **Generate Overlap Events** on.
   - **Use**: call **Give** with the player when they use it.
   - **Kill**: call **Give Kill** with the killer when it dies. The XP is split by the damage each
     player dealt: damage through **Apply Damage** is counted by itself, other damage with **Add
     Damage**.
3. Tick **Once** for XP a player gets only the first time, kept in their save, or set a **Repeat
   Delay**.
4. For a party, set **Share Radius**: what a player earns is split evenly with the players near
   them. For your game's own parties, make a Blueprint child of the component and override **Find
   Party** to return them.

**Can Give** says whether it would give the player anything now, for a prompt. **On XP Given**
tells who got how much.

## Have a character level and separate skills

A player can level up in any number of tracks at once.

1. Make a track for each: `TK_Hero` for the character level, `TK_Farming`, `TK_Combat`.
2. Make a tree for each and set its **Track**. A tree's nodes cost its own track's points.
3. Add every tree to **Default Trees** in the settings, or give one later with **Add Tree** (on
   the server), when the player meets a trainer, say.

The HUD shows a bar for each track the player has, and the tree screen shows the trees side by
side, each under its track's level and points. A track the player has no XP in starts at level 1.

## Grant a Gameplay Ability System ability from a talent

1. In the node's **Rewards**, add one with **Type** **Ability** and pick the ability class.
2. For a passive bonus, add one with **Type** **Effect** and pick a Gameplay Effect.

Each rank grants the ability, or applies the effect, at the rank as its level; unlearning takes it
away. The player needs an Ability System Component on the PlayerState or its pawn, as the
Gameplay Ability System sets it up (on the pawn, if you put the Progression Component there).

Without the Gameplay Ability System, use an **Event** reward:

1. Give the node a reward with **Type** **Event** and **Event** `Fireball`.
2. Bind **On Reward Event** on **Get Progression Component**.
3. When **Event** is `Fireball`, turn your ability on if **Rank** is above 0, off if it's 0. The
   event fires on the player's machine as well as the server, so put the change behind **Switch
   Has Authority** if it is gameplay rather than a sound or an icon.

With [GAS Ability & Status Effect System](/docs/ability-status/), that is **Grant Ability** on the
character's **AS Ability System** with your ability asset and the rank as its level, and **Remove
Ability** at rank 0.

## Make a stat drive movement, damage or health

Stat rewards add to named numbers on the player's **Stat Component**; your Blueprints decide what
each means.

1. Give a node a reward with **Type** **Stat**, **Stat** `RunBonus`, **Op** **Add**, **Value**
   `100`, or **Op** **Multiply** with `0.1` for +10% a rank.
2. Where your game uses the number, call **Get Stat Component** with the player and **Get Stat**
   with `RunBonus`.

For movement, set **Max Walk Speed** when the stat changes: bind **On Stat Changed** on the Stat
Component, or read it on **Event Tick** as the [quickstart](quickstart.md#4-use-the-stats) does.
For damage, multiply your hit by `1 +` **Get Stat** (`Damage`). A stat no reward has given is 0.

A stat's **base** is your game's own number, set with **Set Base Stat** (a player's gold, their
health at level 1); rewards are **modifiers** on it ([how they add up](reference.md#stat-component)).

## Lock content behind a level or a skill

| To check | Call |
|---|---|
| a track's level | **Get Level** with the track |
| a node learned | **Get Node Rank** with the tree and node id, above 0 |
| a skill that gives a tag | **Has Tag** with the node's Tag reward |

Tags are the easiest to share: give the node a **Tag** reward `Skill.Lockpicking`, and the door
checks **Has Tag** without knowing which tree gave it. The other way round, **Add Tag** from a quest
or a book lets a node's **Required Tags** ask for it.

A **Level Gate** component does the asking, and says what is missing:

1. In the Blueprint of the door, chest or area, click **Add** and search `Level Gate`.
2. Set what it needs: a **Track** and **Level**, **Tags**, a **Tree** and **Node**, or several.
   **Reason**, if you set it, is said instead of the plugin's own words.
3. Before it opens, call **Try Pass** with the player. **On Refused** gives the reason, "Needs
   Agility 3", to show at the thing; **On Passed** opens it.

For an area, tick **Push Out**: a player who can't pass is pushed back out. **Can Pass** answers
on the player's own machine too, for a prompt shown before they try.

### An item that needs a level to equip

With [Inventory & Crafting System](/docs/inventory-crafting/) 1.0, a component on the player's
pawn takes an item back off when its gate isn't met. Add it to your project's C++ module, with
`ProgressionTree`, `InventoryCrafting` and `GameplayTags` in its `Build.cs`, and fill its **Gates** with items and
what each needs.

```cpp
// EquipLevelComponent.h
#pragma once

#include "CoreMinimal.h"
#include "Components/ActorComponent.h"
#include "PTTypes.h"
#include "EquipLevelComponent.generated.h"

class UInvItemDefinition;
struct FInvItemStack;

/** On the player's pawn: an item worn without its gate passed goes back to the bag, and the player is told why. */
UCLASS(ClassGroup = (Progression), meta = (BlueprintSpawnableComponent))
class UEquipLevelComponent : public UActorComponent
{
    GENERATED_BODY()

public:
    UEquipLevelComponent() { SetIsReplicatedByDefault(true); }

    /** What each item needs to be worn: a track's level, tags or a node. */
    UPROPERTY(EditAnywhere, Category = "Equip")
    TMap<TObjectPtr<UInvItemDefinition>, FPTGate> Gates;

protected:
    virtual void BeginPlay() override;

private:
    UFUNCTION()
    void OnEquipmentChanged(FGameplayTag SlotTag, const FInvItemStack& Stack, bool bEquipped);

    UFUNCTION(Client, Reliable)
    void ClientRefused(const FText& Reason);
};
```

```cpp
// EquipLevelComponent.cpp
#include "EquipLevelComponent.h"

#include "Engine/Engine.h"
#include "InvEquipmentComponent.h"
#include "InvLibrary.h"
#include "PTLibrary.h"
#include "TimerManager.h"

void UEquipLevelComponent::BeginPlay()
{
    Super::BeginPlay();
    UInvEquipmentComponent* Equipment = UInvLibrary::FindEquipment(GetOwner());
    if (Equipment && GetOwner()->HasAuthority())
    {
        Equipment->OnEquipmentChanged.AddDynamic(this, &UEquipLevelComponent::OnEquipmentChanged);
    }
}

void UEquipLevelComponent::OnEquipmentChanged(FGameplayTag SlotTag, const FInvItemStack& Stack, bool bEquipped)
{
    const FPTGate* Gate = bEquipped ? Gates.Find(Stack.Item) : nullptr;
    FText Reason;
    if (!Gate || UPTLibrary::CheckGate(GetOwner(), *Gate, Reason))
    {
        return;
    }
    ClientRefused(Reason);
    // Next tick: the equipment is still telling its change.
    const int32 Slot = Stack.Slot;
    GetWorld()->GetTimerManager().SetTimerForNextTick(FTimerDelegate::CreateWeakLambda(this, [this, Slot]
    {
        if (UInvEquipmentComponent* Equipment = UInvLibrary::FindEquipment(GetOwner()))
        {
            UInvLibrary::GiveStack(GetOwner(), Equipment->RemoveFromSlot(Slot));
        }
    }));
}

void UEquipLevelComponent::ClientRefused_Implementation(const FText& Reason)
{
    // Your game's own message here: a toast, a sound.
    GEngine->AddOnScreenDebugMessage(-1, 3.f, FColor::Orange, Reason.ToString());
}
```

It needs neither plugin to know of the other: without the component, items equip as before.

## Make a node cost gold or pass your own check

- **Cost Stat** and **Cost Stat Amount** on a node take a stat from the player's Stat Component
  with each rank, besides its points: `Gold` and 25. The tree screen lists it with the points, and
  a respec gives the points back but not the gold.
- **Check** runs your own rule. Make a Blueprint whose parent class is **PT Node Check**, override
  **Check** to return whether the player may learn the node now and, if not, a **Reason** ("Only
  at night"), and pick it as the node's **Check**. Its **Label** is the requirement's line in the
  node's checklist. It runs wherever the node's state is asked, on the player's machine for the
  screen and on the server for the learn, so read what both see: replicated state, not the
  server's alone.

## Give a timed buff from a shrine, a potion or a node

1. Make a **Progression Buff** (**Content Browser > Gameplay > Progression Buff**): its name and
   icon, its **Modifiers** (a stat, **Add** or **Multiply** and a value a stack, as a Stat
   reward's), its **Duration** and **Max Stacks**.
2. On the server, call **Add Buff** on **Get Stat Component** with the player and the buff, from
   the shrine or the potion; or give a node or a level a reward of **Type** **Buff**.
3. Your game reads the stats as ever: the buff's modifiers come and go with it.

The HUD shows its icon under the XP bars with its stacks and a ring of its time left. A node can
lengthen it through the buff's **Duration Stat**, or let it stack once more through its **Stacks
Stat**, as the demo's Patience and Devotion do. It saves and replicates with the stats.

## Take XP when the player dies

1. On each track that should cost, set **Death XP Loss**: the share of a level lost, 0.25 for a
   quarter. Tick **Death Delevels** to let it go down levels; it never goes below what the
   player's learned nodes spent.
2. Where your player dies, on the server, call **Apply Death** on **Get Progression Component**.

For a perk that softens it, set the track's **Death Loss Stat** and give a node a Stat reward of
-0.5 on it to halve the loss. **Remove XP** takes an amount of your own, and **On XP Lost** tells
of either; the HUD shows it on the track's bar as −XP.

## Hide a track or a node until it's found

Set its **Reveal Tag**, `Secret.Champion` say. It doesn't show on the screens or the HUD until the
player holds the tag, from **Add Tag**, a reward or their ability system. A hidden track gains XP
meanwhile; a hidden node can't be learned, and once learned it stays shown.

## Let players respec

1. Call **Respec Node** for one node, **Respec Rank** for its last rank, or **Respec Tree** for a
   tree, or for all with none.
2. For a price, set the tree's **Respec Cost Stat** (say `Gold`) and **Respec Cost Per Point**,
   and show **Get Respec Cost** before the player confirms.

When a respec is refused, and why, is in the [reference](reference.md#progression-component).

On the tree screen, a right-click or **X** on a gamepad takes a point back: a pick for free, else
the node's last learned rank for one rank's cost. <kbd>R</kbd> or **Y** respecs every tree.

## Let players spend attribute points

1. Make an **Attribute Set** (**Content Browser > Gameplay > Attribute Set**): name it, add its
   attributes with an Id, a name, an icon, a **Max Points** and a **Stat** reward or more each,
   such as Vigor giving `Health` +10 a point.
2. Pick its **Tracks**, whose levels give the points, and its **Points Per Level**: your character
   level's track, or every skill track for a point at each skill level.
3. Add it to **Default Attribute Sets** in **Project Settings > Plugins > RPG Skill Tree & XP
   System**.
4. Play and press <kbd>C</kbd>, or **Menu** on a gamepad: points chosen show their stats before
   and after, and **Confirm** spends them together.

Your character reads the stats with **Get Stat**, as with a node's ([how](#make-a-stat-drive-movement-damage-or-health)).
A respec gives the points back, priced by the set's **Respec Cost Stat** and **Respec Cost Per
Point**. For your own screen, the component's pending points ([reference](reference.md#progression-component))
do the choosing and confirming, and **Spend Attribute Points** spends a batch at once.

## Use your own XP curve

A track's XP from each level to the next comes from the first of these it has:

1. **Level XP**: a table, the first entry being level 1 to 2.
2. **Level Curve**: a float curve of the XP from level X to the next.
3. **Base XP** and **Growth**: level X to the next takes Base XP × X ^ Growth.

**Points Per Level** and **Starting Points** set the points; **Level Rewards** give extra points or
rewards at chosen levels. **Get XP To Next Level** on the track asset gives any level's
figure, to check a curve from a Blueprint.

## Offer a choice between two paths

Give the two nodes the same **Exclusive Group** name. Once one is learned, the other is locked,
and its tooltip says why. A respec of the learned one opens the choice again.

## Boost XP for a weekend or a perk

- **Source Multipliers** on the track multiply XP from a source tag: `XP.Kill.Boss` at 2. The most
  specific tag counts.
- **Multiplier Stat** names a stat that multiplies every gain: set its base to 2 for the weekend,
  or give it from a node as a perk. Without a base it counts from 1, so a perk's +0.5 **Add** alone
  is 1.5 times the XP.

## Give the tree screen your own look

1. Make a Widget Blueprint and pick **PTTreeWidget** as its parent class (or **PTHudWidget** for
   the bars).
2. Leave its Designer empty, and under **Look** in its Details change the **Title**, **Blur
   Strength**, **Node Size**, **Column Step**, **Row Step** and zoom limits (the HUD's **Bar
   Width** and **Toast Seconds**).
3. Set it in **Project Settings > Plugins > RPG Skill Tree & XP System**.

A tree's **Theme** gives it one of three looks, **Dark**, **Parchment** or **Neon**, and the
settings' **Tree Theme** gives every tree left at Default its look. `Progress.Theme Neon` in the
console shows each tree in one, to compare. The settings' **Level Up Sound** and **Learn Sound**
change the sounds, or silence them.

{% include figure.html src="demo-themes.jpg" size="wide" alt="The demo's tree screen in the Parchment theme: four trees on cream paper cards with brown ink, each node a dark tile, learned ones checked and framed in gold, Critical Strike selected on the right." caption="Parchment, one of the three themes: `Progress.Theme Parchment`." %}

For a screen entirely your own, lay out its Designer: the plugin's isn't built then. Read the
player's progress with the nodes in the [reference](reference.md#progression-component), and
use the widget's own **Select Node**, **Pick Selected**, **Confirm** and **Close**
([all of them](reference.md#your-own-widgets)).

## Show what the player can use

A **PT Glint** is a small sparkle on whatever the player can pick up, use or train on. The demo's
mushrooms, dummies, orb and respec stone each carry one.

1. In the Blueprint of the item or prop, click **Add** and search `PT Glint`.
2. Move it to where it should shine. Set **Range** to the distance it should show from.
3. When the thing can't be used any more, such as an item picked up, call **Set Glint On** with
   it unticked; tick it again when it can.

To turn glints off, untick the component's **Glint On** for one, or **Glints** in **Project
Settings > Plugins > RPG Skill Tree & XP System** for the whole game. In play, **Set Glints Shown**
on **Get Progression UI** turns them all on or off, for an options menu.

## Save progress with your own save game

1. In your SaveGame Blueprint, add a variable of type **PTSave Data**.
2. Before saving: **Get Progression Component** with the player, **Get Save Data**, and set your
   variable from it.
3. After loading, on the server: **Load Save Data** with your variable.

```cpp
// saving
SaveGame->Progress = UPTLibrary::GetProgressionComponent(PlayerController)->GetSaveData();
// loading, on the server
UPTLibrary::GetProgressionComponent(PlayerController)->LoadSaveData(SaveGame->Progress);
```

Rewards come back with their nodes; what the save holds is in the
[reference](reference.md#save). A game without a save game of its own calls **Save Progress To
Slot** and **Load Progress From Slot**.

## Make it work in multiplayer

| Call | Where |
|---|---|
| Add XP, Set Level, Add Points, Add Tree, tags, stats, Load Save Data | the server only; on a client they log a warning and do nothing |
| Learn Node, Confirm Pending Nodes, Respec Node, Respec Tree | either; a client's call asks the server, which checks it |
| Queries, the UI | either; a client sees changes a round trip later |

XP Sources, Level Gates and buffs decide on the server and replicate; a dedicated server needs
nothing more than a listen server does.

To stop clients from learning by themselves, untick **Accept Client Requests** on the
Progression Component. What replicates to whom is in the
[reference](reference.md#multiplayer).
