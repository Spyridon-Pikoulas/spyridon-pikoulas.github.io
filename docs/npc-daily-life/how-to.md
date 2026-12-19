---
layout: guide
title: "How-tos · NPC Behavior & Daily Life System"
nav: How-tos
order: 4
permalink: /docs/npc-daily-life/how-to/
description: "Answers to the common tasks in NPC Behavior & Daily Life System: your own character and animations, your own behaviours, steps and considerations, guards, enemies and companions, your game's clock and combat, saving, State Trees, Smart Objects, multiplayer and the other heyheythere plugins."
---

# How-tos

Start from [Ada in the Third Person template](quickstart.md) or go straight to the
part of your game you want to connect.

| Goal | Where to start |
|---|---|
| Give one villager a job or a bed | [Custom behaviour](#make-a-behaviour-of-your-own) · [Reserved spots](#keep-a-spot-for-one-role) |
| Remember who took an item | [Who saw the theft?](witness.md) |
| React to the player | [Brain events](#react-in-blueprint-to-what-an-npc-does) · [Dialogue](#hand-the-npc-to-your-dialogue-system) |
| Control a town | [World clock](#run-the-npcs-on-your-games-clock) · [Crowds](#fill-an-area-with-a-crowd) · [Saves](#save-and-load-the-npcs) |
| Bring a villager back after a level unloads | [Named residents](#keep-one-resident-across-streamed-levels) |
| Work with existing AI | [StateTree](#run-a-behaviour-from-a-state-tree-or-a-state-tree-from-a-behaviour) · [Smart Objects](#use-smart-objects-as-spots) |

## Use your own character and animations

**An NPC of your own Blueprint.** Make a Blueprint class from **NL Character** (`BP_Villager`),
then in it:

1. Select **Mesh**: set your **Skeletal Mesh Asset** and **Anim Class**. It already stands in the
   capsule as the UE5 mannequin does (90 down, turned -90); move it if your character differs.
2. Select **Brain**: set its **Role**.

Every NPC placed from it shares them; set **Display Name** per NPC in the level.

**Or your own pawn.** In any Character or Pawn Blueprint, click **Add** and search `NL Brain` for the
brain component (**NL Brain**). It walks the navmesh when an AI Controller possesses it: set **AI Controller Class**
to **NL AI Controller** for its senses and factions, and **Auto Possess AI** to **Placed in World
or Spawned**. An actor with no AI Controller is put at its spots instead of walking there.

**Your animations.** Make an **NL Anim Set** (**Add > Miscellaneous > Data Asset**, then **NL Anim Set**) and add an entry for each tag you have an animation for:

| Field | Value |
|---|---|
| Tag | `NPC.Anim.Sit` |
| Montage | `AM_SitDown`, or leave it empty and set **Sequence** to a looping sit |
| Loop | ticked: played until the tag changes |

Set it as the role's **Anim Set** (or one brain's). A **Sequence** plays in the anim set's
**Slot** (`DefaultSlot`), so your Anim Blueprint needs that slot node in its graph; a **Montage**
plays in its own. A tag with no entry falls back to the plugin's pose for it, on a skeleton with
the UE5 mannequin's bone names. The tags the plugin's behaviours set are in the
[reference](reference.md#animation-tags).

```cpp
// In a subclass of ANLCharacter, assign a role. Set Mesh in the derived Blueprint.
#include "NLCharacter.h"
#include "NLBrainComponent.h"
#include "NLRole.h"
#include "UObject/ConstructorHelpers.h"

AMyVillager::AMyVillager(const FObjectInitializer& ObjectInitializer) : Super(ObjectInitializer)
{
    static ConstructorHelpers::FObjectFinder<UNLRole> Villager(TEXT("/NPCLife/Roles/R_Villager.R_Villager"));
    Brain->Role = Villager.Object;
}
```

## Make a behaviour of your own

Say your villagers should fish at the river from 6 to 8.

1. Add tags in **Project Settings > Gameplay Tags**: `NPC.Spot.Fish` for the spot and `NPC.Anim.Fish`
   for its animation.
2. Drag `BH_Work` (in **Plugins > NPC Behavior & Daily Life System > Behaviors**) to your own folder, choose **Copy Here**, name
   the copy `BH_Fish`, and set:

    | Field | Value |
    |---|---|
    | Label | `Fish` |
    | Activity | `NPC.Activity.Leisure` |
    | Spot | `NPC.Spot.Fish` |
    | Anim Tag | `NPC.Anim.Fish`, played by your anim set |
    | Held Prop | your fishing rod mesh |

3. In **Considerations**, keep **Spot Distance** and remove the other entries, including
   **Day Plan**. Add **Hours** with **From** `6` and **To** `8`. Leaving the Work plan
   check in place would give Fish a score of zero during these two hours.
4. Add `BH_Fish` to the role's **Behaviors** (a copy of `R_Villager` in your folder), or to one
   NPC's brain.
5. Place **NL Spot**s of kind `NPC.Spot.Fish` on the river bank, each facing the water.

In Play, enter `Npc.Time 6.5`, then `Npc.Debug Ada` if Ada has this role. Look for Fish
among the scores. It can win when a spot is available and its score beats the alternatives.
With the default **Ramp** of one hour, the Hours factor is still 1 at 08:00.
It falls to 0.5 at 08:30. Enter `Npc.Time 9` to see it reach zero, then use
`Npc.Why Ada` to inspect the factors.

A behaviour without steps walks to its spot and uses it. If you add custom steps, include
**Go To Spot** before the steps that need the NPC at the river.

## Keep a spot for one role

**One role.** Copy `R_Villager` into your game as `R_Baker`. Assign the role to
the baker's Brain and select it under **Only For** on the stall. Any baker using that
role can take a free place.

**One person.** Give Ada's Brain a stable **Save Id** such as `AdaMill` and set
**Reserved For** on her bed to the same value. Another villager with the same role
will need a different bed. Leave **Only For** empty unless you want both restrictions.

With the separately sold **Procedural Village Generator**, [give Ada and Ben
their own beds and jobs](/docs/village-generator/residents/) and reassign their spots
when the village changes.

A spot's own **Anim Tag** plays over the behaviour's, so one work behaviour can water at a spot by
the field and sell at one at the stall. The demo's farmer, farmhand and baker go the other way: a
work behaviour each and their spots **Only For** them (**Plugins > NPC Behavior & Daily Life System > Demo**).

## Write a step or a consideration in Blueprint

**A step.** Make a Blueprint class from **NL Step** (`STEP_RingBell`). Override:

- **Start**: runs once as the step begins; return **Running** to go on to **Update**, **Succeeded**
  to move to the next step, **Failed** to end the behaviour.
- **Update**: about ten times a second while it runs, with the same results.
- **Stop**: after it ends, or when the NPC is pulled away mid-step.
- **Describe**: the words the debugger shows (`Ringing the bell`).

The step appears in every behaviour's **Steps** list. Each NPC doing the behaviour gets its own
copy, so keep its state in its own variables. Each event's **Brain** input is the NPC; call **Move
To**, **Has Reached**, **Face Toward**, **Set Anim Tag** and **Bark** on it.

**A consideration.** Make a Blueprint class from **NL Consideration** and override **Get Input**:
return 0 to 1 from anything in reach of **Context**'s **Brain** (the player's distance, a
quest's state, the weather). Its **Label** names it on the panel.

```cpp
#include "NLConsiderations.h"
#include "NLBrainComponent.h"

UCLASS(meta = (DisplayName = "Raining"))
class URainingConsideration : public UNLConsideration
{
    GENERATED_BODY()
public:
    virtual float GetInput_Implementation(const FNLContext& Context) const override
    {
        return UMyWeather::IsRaining(Context.Brain) ? 1.f : 0.f;
    }
};
```

## React in Blueprint to what an NPC does

Bind the brain's events (select the **Brain** in the NPC's Blueprint, then **+** beside the event
in its Details):

| Event | When |
|---|---|
| On Behavior Changed | it switches behaviour: from **Old** to **New** |
| On Step Event | an **Event** step fired its **Event** name: put one in a behaviour where your game should act |
| On Anim Tag Changed | its animation tag changed, on the server and every client |
| On Alert Changed | it turned calm, suspicious or alarmed |
| On Barked | it said something over its head |

For a smithy that rings while the smith works, give his work behaviour the steps **Go To Spot**,
an **Event** `Hammer` and a **Wait** with **Anim Tag** `NPC.Anim.Work`, with **Loop** on, and have
**On Step Event** play the sound when **Event** is `Hammer`.

## Have NPCs talk to each other

1. In the Content Browser, **Add > Miscellaneous > Data Asset > NL Conversation**.
2. Add its **Lines**: for each, the **Speaker** (**Opener** or **Replier**) and the **Text**.
   `{Name}` in a line is the one spoken to. **Seconds** 0 keeps a line up by its length.
3. Add it to the **Conversations** of a role (`R_Villager` holds three) or of one brain.
4. Give the role a behaviour with a **Converse** step at a talk spot, as **Chat** (`BH_Socialise`)
   has, and put an **NL Spot** of kind `NPC.Spot.Talk` with **Capacity** 2 where they meet:
   **Spread** 70 stands them 1.4 m apart, face to face, along the spot's arrow.

Two NPCs at Converse steps at the same spot hold one of their conversations; a talker goes to the
spot someone already waits at before an empty one. Add
**Considerations** to one to say when it fits: **Hours** for a good morning, **Need** for a
complaint about hunger. **Replier Role** keeps it for one role, as a word with the guard. Set
**Tells** to a fact (`NPC.Fact.Seen`) and the conversation passes it on: `{Subject}` in its lines
is whom it's about.

## Hand the NPC to your dialogue system

The brain turns the NPC towards the player. Your game opens the dialogue.
For a worked example with the separately sold Quest & Dialogue plugin,
[let two players take turns with Ada](dialogue.md).

1. Send the request through the player’s character or controller. On the
   server, use that player’s pawn and check its distance to the NPC.
2. Read **Get Talker** on the NPC’s brain. If it’s valid, stop. Calling
   **Begin Talk** again can replace the current talker.
3. Call **Begin Talk** with the pawn. Only on success, open the dialogue
   for that player. An alarmed, fighting or defeated NPC can refuse.
4. If the dialogue closes or fails to open, tell the server. Call **End Talk**
   only if **Get Talker** still equals the requesting pawn.

For C++, add `NPCLife` to your module dependencies in `Build.cs`. Call
these helpers on the server from the requesting player’s two events.
The starting distance is 360 cm.

```cpp
#include "GameFramework/Pawn.h"
#include "NLBrainComponent.h"
#include "NLLibrary.h"

static bool TryBeginTalk(AActor* Npc, APawn* Pawn)
{
    if (!IsValid(Pawn) || !Pawn->HasAuthority() ||
        !IsValid(Npc) || !Npc->HasAuthority() ||
        Pawn->GetDistanceTo(Npc) > 360.f)
    {
        return false;
    }
    auto* Brain = UNLLibrary::GetBrain(Npc);
    return IsValid(Brain) && !Brain->GetTalker()
        && Brain->BeginTalk(Pawn);
}

static void FinishTalk(AActor* Npc, APawn* Pawn)
{
    if (!IsValid(Pawn) || !Pawn->HasAuthority() ||
        !IsValid(Npc) || !Npc->HasAuthority())
    {
        return;
    }
    auto* Brain = UNLLibrary::GetBrain(Npc);
    if (IsValid(Brain) && Brain->GetTalker() == Pawn)
    {
        Brain->EndTalk();
    }
}
```

The brain can also end a talk if the player leaves **Talk Range** (8 m by
default), the pawn disappears or the NPC has to flee or fight. Use **On Talk
Ended** to close the matching player’s dialogue on an interruption. Clear
your session when the pawn is destroyed too. A disconnect can free the NPC
without an immediate end event. If the same pawn can start again before an
earlier close arrives, check a session ID on the server as well.

To change the listening animation, copy `BH_Talk` and set **Talk Behavior**
under **Project Settings > Plugins > NPC Life**.

## Walk a lane, a street or a wall

1. **Place Actors > NL Path**, and draw its spline along the way: alt-drag a point to add the
   next. Tick **Closed Loop** on the spline for a way round, a wall walk.
2. Give a role **Stroll** (`BH_Stroll`): an NPC with nothing planned walks it end to end now and
   then. For a crier or a watchman who walks it as work, copy `BH_Stroll`, set its **Activity**
   to the one their day plan names, and its **Walk Path** step's **Lengths** to how many times
   over.

Walkers keep **Lane** (60 cm) right of the line, so two pass each other. A path's **Capacity**
(6) is how many walk it at once.

## Fill an area with a crowd

1. **Place Actors > NL Spawner**, and scale its box over the market, the square, the street.
2. Under **Kinds**, add a pawn class with an NL Brain (`NL Character`, or yours) and a role:
   `R_Visitor` browses at `NPC.Spot.Shop` spots and looks round the box between.
3. Set **Count**, or **Hours**: 12 from 08:00 to 17:00, 4 till 20:00, none at night.
4. Add **Entries** (a Target Point on the road in) for them to arrive at and leave from; with
   none, they appear in the box where no player is looking.

To give each its own look, make a Blueprint child of NL Spawner and override **Prepare**: it gets
each pawn before it begins play, its brain's role and save id already set. **Set Count** changes
the crowd in play; **On Spawned** fires for each arrival.

## Set up guards and a patrol

1. Place an **NL Character** with **Role** `R_Guard`.
2. Place **NL Spot**s of kind `NPC.Spot.Patrol` along the route, each with the same **Route**
   (`Walls`) and an **Order** of `0`, `1`, `2`… The guard walks them in order and back to the
   first, looking round at each.
3. Give a second guard another **Route** to keep them apart.

A guard hears noises: give footsteps, a dropped crate or a gunshot a **Make NPC Noise** (a
footstep `0.3` loud, a shout `1`; **Range** in cm). Noises make him suspicious, and he goes to look
(**Investigate**). A hostile he sees alarms him: he calls the friends within 30 m for help, then
chases. Badly hurt, he flees.

```cpp
#include "NLLibrary.h"

UNLLibrary::MakeNPCNoise(this, GetActorLocation(), 0.3f, this, 1200.f);  // a footstep, up to 3.6 m away
```

## Route a guard around a moving gate

Give [a patrol](#set-up-guards-and-a-patrol) two ways between its stops. Close the gate
while the guard is walking towards it. The guard should take the long way around the
wall. Open it before the return trip and the guard should use the shortcut.

1. Cover both routes with a **Nav Mesh Bounds Volume**. Press <kbd>P</kbd> in the level
   viewport to check that the green area continues around the wall.
2. On the sliding panel, set **Mobility** to **Movable**, enable **Can Ever Affect Navigation**
   and use collision that blocks **Pawn**. The example uses **BlockAllDynamic**.
3. In **Project Settings > Navigation Mesh**, set **Runtime Generation** to **Dynamic**.
   Check the level’s **RecastNavMesh** actor uses that setting too. Play the patrol with
   the same two spots and your existing gate switch.

{% include figure.html src="gate-patrol.png" alt="The guard walks east around the top of the wall, then returns west through the open gate." caption="One recorded round trip. The guard took the detour and the shortcut on all three trips in NPC Life 1.0.0 on UE 5.6.1." %}

With **Dynamic Modifiers Only**, moving the panel alone left the original route through
the shut gate. **Dynamic** can rebuild nearby navigation tiles as the panel moves, which
costs processing time. Test the cost in your level. This example used one guard and
opened the gate fully before the return trip.

## Distract a guard

[Download the decoy Blueprints](/docs/npc-daily-life/Decoy.zip) (ZIP, 272 KB).
Throw a pebble over cover. The guard investigates the landing, then
returns to patrol. Start with [a guard already on patrol](#set-up-guards-and-a-patrol).
Tested in single-player with NPC Life 1.0.0 on UE 5.6.1.

{% include figure.html src="decoy-guard.png" alt="The player in red stands behind crates. A guard in blue runs towards the marked impact on the right." caption="The guard can hear the landing while the player stays out of sight. The marker and labels are shown here to explain the test." %}

1. Close the editor. Copy `BP_Decoy.uasset` and `BP_DecoyThrower.uasset`
   from the ZIP’s **Content** folder directly into your project’s **Content** folder.
   Keep the names. If either file already exists, use the manual steps in
   `wiring.md` instead.
2. Open the player character Blueprint. Drag `BP_DecoyThrower` from the
   Content Browser into **Components**, then drag that component into
   the **Event Graph**.
3. Pull from the component pin and search for `ThrowDecoy`. Connect
   **Pressed** on the <kbd>F</kbd> key event to **Throw Decoy**.
   If you use an Enhanced Input action instead, connect **Started** for
   one throw per press. Compile and save.

    {% include figure.html src="decoy-key.png" alt="F Pressed connects to Throw Decoy. The Decoy Thrower component feeds Target." caption="The player character calls Throw Decoy on the component. Leave Released disconnected." %}

4. In Play, stand behind cover and leave 70 cm clear in front of the
   character’s eyes. The pebble starts there, skipping that gap.
   Aim up about 40° and tap <kbd>F</kbd>. On level ground
   the pebble travels about 17 m. Aim for a walkable spot within 20 m of
   the guard. If the pebble hits a wall first, the noise comes from the wall.

If cover hides the reaction, use **Eject** in Play In Editor after the
throw and fly the camera above the wall. Watch the guard leave the route,
look around and walk back.

### How the guard finds the landing

Open `BP_Decoy`. **On Projectile Stop** sends the first hit’s **Impact Point**
to **Make NPC Noise**. Leaving **Instigator** empty lets nearby NPCs hear
the impact without identifying the thrower. Allies can hear it too.
The node signals the AI without playing an audio clip.

{% include figure.html src="decoy-impact.png" alt="On Projectile Stop sends Impact Result to Break Hit Result. Impact Point feeds Location on Make NPC Noise. Instigator is empty, Loudness is 1 and Range is 2000." caption="The pebble makes one noise, then destroys itself. A guard who sees an enemy can still chase." %}

## Add enemies and set who fights whom

`R_Bandit` patrols, investigates, chases and flees, and is hostile to villagers, guards, players
and companions by the settings' **Town Attitudes**. For factions of your own:

1. Add tags under `NPC.Faction` in **Project Settings > Gameplay Tags** (`NPC.Faction.Wolves`).
2. In **Project Settings > Plugins > NPC Life > Attitudes**, add a rule for each pair: **A**
   `NPC.Faction.Wolves`, **B** `NPC.Faction.Villager`, **Attitude** Hostile. A rule works both
   ways; pairs with no rule are neutral, and a faction is friendly to itself.
3. Set the faction on a role, on one brain, or as a tag in any actor's **Tags**.

Untick **Town Attitudes** to start from no rules at all.

## Plug in your own combat

The fight behaviours shove by default. To use your game's health and attacks, implement the **NL
Combatant** interface's functions in the NPC's Blueprint. An NL Character has it already (under
**My Blueprint > Interfaces**); another pawn adds it in **Class Settings > Implemented Interfaces**.
The functions:

- **Get NL Health**: 0 (down) to 1 (unhurt), from your health component. Flee and the Health
  consideration read it.
- **NL Attack**: play your attack on **Target** and return true; false leaves it to the shove.
- **Is NL Defeated**: true once it's out of the fight.

Give the player's pawn the interface too, so NPCs see when the player is down.

## Give the player a companion

1. Place an **NL Character** with **Role** `R_Companion`.
2. In its Blueprint (or the level's), on **Begin Play**: **Get Brain** on it, then set **Leader**
   to **Get Player Pawn**.

It follows a few metres behind, runs to catch up, helps against what attacks you and stands in a
foe's way when hurt. To make it wait, set the brain's **Command** to `NPC.Command.Wait`; set it
to `NPC.Command.Follow`, or clear it, to have it follow again. Waiting or following, it steps in
when a foe comes within a few metres.

## Show a shopkeeper's hours

On the shopkeeper's Brain, use **Get Plan Block** to read the current schedule.
If the block is **Work**, use **To** for the planned closing time. Otherwise call
**Get Next Plan Block**. Use **From** as an opening time only when the returned
block is **Work**. The next block could be lunch, or there might be no later
block today.

A plan describes intent. Use **Get Current Behavior** on the Brain to check what the NPC is
actually doing. Use **Get Current Label** for display only.

## Run the NPCs on your game's clock

1. Make a Blueprint (an Actor or an object your game already has) that holds your time of day, and
   add the **NL Clock** interface. Implement **Get NL Hour** (0 to 24), **Get NL Day** (from 1) and,
   if you have them, **Get NL Day Tags** (`NPC.Day.Monday`, `NPC.Season.Winter`, or your own).
2. On **Begin Play**, call **Set Clock** on the **NL Subsystem** node (search the graph for
   `NL Subsystem`) with it.

The NPCs now keep your hours, and their needs fall as your hours pass. **Set Clock** with nothing
goes back to the plugin's own.

The other way round, to light your level by the plugin's clock, read **Get Hour** on the **NL Subsystem** node. The demo's sky does (`ANLDemoSky` in `Source/NPCLifeDemo`).

```cpp
#include "NLSubsystem.h"

UNLSubsystem::Get(this)->SetClock(MyTimeOfDay);  // a UObject implementing INLClock
```

## Drive the clock from Ultra Dynamic Sky

Ultra Dynamic Sky (sold on Fab, not part of this plugin) keeps its time as **Time of Day**, 0 to
2400. To have the NPCs keep UDS's hours:

1. Make a Blueprint Actor, `BP_SkyClock`, and in **Class Settings** add the **NL Clock** interface.
2. Add a variable **Sky** of the type `Ultra Dynamic Sky` (object reference), Instance Editable.
3. Implement **Get NL Hour**: return **Sky > Time of Day** divided by 100.
4. Implement **Get NL Day**: keep a **Day** integer from 1 and add one in **Tick** each time the
   hour goes from over 23 to under 1. If you use UDS's date, return its day instead.
5. On **Begin Play**, call **Set Clock** on the **NL Subsystem** node with **Self**.
6. Place `BP_SkyClock`, and set its **Sky** to the Ultra_Dynamic_Sky in your level.

UDS now runs the day, its **Animate Time of Day** included, and the NPCs keep
to it. To jump the time, set UDS's Time of Day; `Npc.Time` has no effect while your clock runs.

## Drive the clock from the engine's sun

The engine's **SunSky** actor (the **Sun Position Calculator** plugin) has **Solar Time** in hours.

- **The sky follows the NPCs**: in the level Blueprint's **Tick**, set the SunSky's **Solar Time**
  to **Get Hour** from the **NL Subsystem** node and call its **Update Sun**. The plugin's clock
  runs the day; `Npc.Time` and `Npc.Speed` move the sun with it.
- **The NPCs follow the sky**: make `BP_SkyClock` as for Ultra Dynamic Sky, with a **Sky** of
  the type `SunSky`, and return its **Solar Time** from **Get NL Hour** and its **Day** from **Get
  NL Day**.

With a plain Directional Light instead, turn it by the hour: its pitch from sunrise to sunset is
what the demo's `ANLDemoSky` does (`Source/NPCLifeDemo`).

## Save and load the NPCs

Give each persistent NPC a unique **Save Id** on its Brain. The default uses the actor's
name. For spawned characters, assign a stable identifier when spawning them. Two characters
with the same display name can have different IDs.

1. Add an **NL World Save** variable named `NPCs` to your SaveGame Blueprint.
2. On the server, call **Save World** on the **NL Subsystem**, store its result in
   `NPCs` and call **Save Game to Slot**.
3. On load, create ordinary NPCs first. [Named residents](#keep-one-resident-across-streamed-levels) return after loading.
   **Load World** looks up existing brains by ID.
   Pass it the saved `NPCs` value after the brains register. Enable **Place** to
   restore their positions or leave it off to use their current positions.

The built-in clock restores its day and hour. If you supply an external clock, restore
that separately. **Save State** and **Load State** cover a single NPC.

**Crowds.** The snapshot includes every registered Brain, including shoppers in
the level at save time. Loading updates matching NPCs already in the world. The
spawner's roster and its cache of despawned shoppers are separate. If the same
people need to return, keep the roster in your save and recreate them with the
same IDs before calling **Load World**.

**Returning players.** Give each player a persistent ID in your own save. Pass that
name as **Subject** to **Remember** and **Recall**. The actor helpers **Remember About**
and **Recall About** use the current session’s player number, which can change
after a reconnect.

```cpp
#include "NLSubsystem.h"

// On the server, with an FNLWorldSave field named NPCs in your save object.
if (auto* Town = UNLSubsystem::Get(this))
{
    if (bRestoring)
    {
        Town->LoadWorld(SaveGame->NPCs, true);
    }
    else
    {
        SaveGame->NPCs = Town->SaveWorld();
    }
}
```

## Keep one resident across streamed levels

Open `L_Lunch` and select **Lunch Run** to see Tom’s role and class.
To recreate [the delivery](index.md#lunch-run) in Blueprint, use **NL Subsystem**
on the server from an actor in the persistent level.

1. Add two Blueprint streaming sublevels. Put one **NL Spot** in each, with
   **Reserved For** set to `Tom`. Use **Kind** `NPC.Spot.Work` in `L_Field` and
   `NPC.Spot.Eat` in `L_Inn`. Leave Tom himself out of both levels and the town.
2. On **Begin Play**, call **Register Resident** with **Save Id** `Tom`.
   Registration fails if another Brain uses that ID. For the demo clock,
   call **Set Speed** with 0 and **Set Time** with hour 11.
3. Call **Get Role Plan** with `R_Farmer`. On success, read **Activity** from
   **Block**. Load `L_Field` for work or `L_Inn` for `NPC.Activity.Eat`.
   Unload the previous level first.
4. Once the level is visible, find Tom’s reserved Spot in **Get Spots**. Call
   **Place Resident** with `Tom`, the Spot and `R_Farmer`. Expand the advanced
   pins and set **Character Class** to `BP_Tom`. If placement fails, check
   capacity and spawn space, then retry.
5. On delivery, call **Find Resident** with `Tom`. On his Brain, **Remember**
   `NPC.Fact.Helped` with the player’s [persistent subject](#save-and-load-the-npcs).
6. **Advance Hours** by one and repeat steps 3–4. At the inn, find Tom again.
   If **Recall** for the same fact and subject exceeds zero, offer to share the bread.

**Unloading** the placement spot removes the pawn. Tom keeps his needs, facts
and command. His Brain pauses until he returns. If both levels are loaded,
**Place Resident** returns the existing pawn. Enable **Transfer** with the same
role and class to move him and release his old claim. If a pawn or prop blocks
the destination, placement returns **None**. The original pawn keeps its claim.
Retry when the destination is clear.

**Health.** Residents keep built-in **NL Character** health and defeated state.
Recovery pauses while absent. Restored health is capped at **Max Health**.
A defeated resident gets back up at half health. A 1.1.1 save starts with
normal spawn health. Save any custom combat state separately.

**Saving and upgrading.** [Save World](#save-and-load-the-npcs) keeps Tom while
he’s away. For a 1.1.1 save, register his exact old **Save Id** before **Load World**.
Later saves restore resident IDs automatically. **Load World** withdraws live residents.
After it succeeds, call **Place Resident** again even if his level is already visible.

**Removal.** Destroying Tom or calling **Remove Resident** discards his state and
keeps him gone across saves. To start him fresh, enable **Revive** on **Register Resident**.

**Co-op.** Guests see Tom’s actions and speech. His facts and debug scores stay
on the server.

See `NLDemoLunch.cpp` for the level change and `NLDemoBread.cpp` for the memory
check in `Source/NPCLifeDemo/Private`.

## Run a behaviour from a State Tree, or a State Tree from a behaviour

**From a State Tree.** On your AI Controller, add a **State Tree AI Component**.
Use the matching schema for your tree. The supplied NL AI Controller doesn't
include this component.

1. Add **Run NPC Behavior** to a state on the server. Select a behaviour such as
   `BH_Patrol` and provide the patrol points it needs.
2. While the state is active, the Brain runs the selected behaviour even if another
   option scores higher. A missing Brain, behaviour or required spot can fail the task.
3. Enable **End With Behavior** if the state should finish with the behaviour.
   Use the **NPC Alert** condition to branch on suspicion or alarm.

For the same control in Blueprint, use **Pin Behavior** and **Unpin** on the Brain.
If a conversation interrupts a pinned job, the NPC must claim a suitable spot again
when it resumes. If all the places are taken, the pin fails.

**From a behaviour.** Add a **Run State Tree** step. Choose a tree with the
**State Tree Component** schema. The step waits for the tree and returns its result.

## Use Smart Objects as spots

To let a villager use a bench, add `NPC.Spot.Sit` to a slot’s **Activity Tags**
in its Smart Object Definition. Assign the definition to a **Smart Object**
component on the bench and put the slot on navigable ground.

The Brain checks available NL Spots first. If none match, it searches for Smart
Objects in a box extending 100 m in each direction. It picks the nearest claimable
matching slot by horizontal distance. **Any Spot** lets it choose randomly instead.
The slot is released when the NPC gives it up.

## Play it in multiplayer

The brains run on the server. Each client sees the NPCs move, pose, speak and signal
suspicion or alarm. To change needs, memories or time from a client, send the request
through a **Run on Server** event on the player’s controller. On the server, validate
the request before changing the Brain or clock.

1. In the **Play** options set **Number of Players** to 2 and **Net Mode** to
   **Play As Listen Server**. Play the demo town.
2. On the guest, go near the guard and press **F** or **B**. Watch the guard
   investigate on both screens.
3. In `L_Town`, enter `Npc.Debug Tom` on the server to share the scores.
   Enter it on the client to open the panel there. In `L_Lunch`, Tom is a resident
   and his scores stay on the server. The demo’s Tab shortcut is host-only.

The bakery errand belongs to the host. The demo uses a single **Player** subject
for that host’s deliveries so Tom and Edda remember them after restarting the game.

## Give the bubble and the panel your own look

Make a Widget Blueprint from **NL Bubble** or **NL Score Panel**, and set it as the brain's
**Bubble Class** or **Panel Class** (on the role's NPCs' Blueprint, or each brain).

- Left with an empty designer, it draws the plugin's own, and its **Refresh** event runs after
  each update: change a colour or add a line.
- With a designer tree of your own, yours is shown; fill it in **Refresh**, a few times a second,
  from **Brain** (**Get Current Label**, **Get Current Icon**, **Get Bark**, **Get Scores**).

Untick the brain's **Show Bubble** for none.

## Show what the player can use

An **NL Glint** is a small sparkle on whatever the player can talk to or use. It fades in as the
player walks up to it and has it in view, and out as they leave. The demo's villagers each carry one,
over the right shoulder.

1. In the Blueprint of the NPC or prop, click **Add** and search `NL Glint`.
2. Move it to where it should shine. Set **Range** to the distance your game lets the player use
   it from. **Is In Reach** says the same for your use key: the player near and looking its way.

To turn glints off, untick the component's **Glint On** for one, or **Glints** in **Project
Settings > Plugins > NPC Life** for the whole game. In play, **Set Glints Shown** on the **NL
Subsystem** node turns them all on or off, for an options menu.

## Use it with heyheythere's other plugins

These plugins work independently. To connect two in Blueprint, try
[taking turns with Ada](dialogue.md).

- **[NPC Queue & Service Counters](/docs/npc-queues/tea-break/)** lets a worker take a tea break.
  Give the queue one step in their behaviour. The same controller walks them back to work
  after checkout or an interruption.
- **[Quest & Dialogue System](/docs/quest-dialogue/)**: a villager remembers you helped. In **On
  Quest State Changed** (on **Get Quest Component**), when **New State** is **Completed**, call
  **Remember About** with the quest giver, `NPC.Fact.Helped` and the player's pawn. A **Memory**
  consideration on `NPC.Fact.Helped` then raises what they'll do for you, and **Recall About** gives
  your dialogue a line for it. A quest giver keeping hours: before **Start Quest**, check their
  brain's **Get Planned Activity** is `NPC.Activity.Work`, or have them **Bark** "Come back in the
  morning".
- **[Farming & Fishing System](/docs/farming-fishing/)**: the town keeps the farm's hours. Make
  the farm the NPCs' clock: an object with the **NL Clock** interface whose **Get NL Hour** returns
  **Get Farm** then **Get Hour**, and **Get NL Day** its **Get Day** plus 1, passed to **Set Clock**.
  For a farmhand who waters a plot, give their work behaviour the steps **Go To Spot**, an
  **Event** `Water` and a **Wait**, as the [smithy](#react-in-blueprint-to-what-an-npc-does)'s, and
  in **On Step Event** call **Get Farm** then **Water** on the tile in front of them.
- **[Ability & Status System](/docs/ability-status/)**: enemies cast by score. Give the enemy the
  **NL Combatant** interface; in **NL Attack**, **Set Aim Target** with **Target** and **Try
  Activate** an ability, returning what it returns. **Get NL Health** returns **Get Attribute**
  Health over MaxHealth.
- **[Progression & Skill Tree](/docs/progression-skill-tree/)**: XP for a defeated bandit. Where
  your NPC goes down (**Is NL Defeated** turning true, or your health's death event), on the server,
  **Get Progression Component** with the player and **Add XP**.
- **[World Map, Minimap & Compass System](/docs/map-minimap-compass/)**: each NPC on the map. Add a
  **Marker** component to your NPC Blueprint with its icon and label; it follows them through their
  day.
