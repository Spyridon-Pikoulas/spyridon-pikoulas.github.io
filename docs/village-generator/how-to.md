---
layout: guide
title: "How-tos · Procedural Village Generator"
nav: How-tos
order: 4
permalink: /docs/village-generator/how-to/
description: "Answers to the common tasks in Procedural Village Generator: your own roads, a drawn outline and quarters, walls, a stream and its mill, levelling a Landscape, lights by the hour, village types and roles, NPC homes and work, doors, rooms and furniture, ponds, spawning by area, glints, editing and saving a village, baking, building at run time, PCG, shipping, multiplayer and the other heyheythere plugins."
---

# How-tos

The tasks buyers come back for, each answered in steps, Blueprint first and C++ after. They build
on the [quickstart](quickstart.md)'s village and the words in [Concepts](concepts.md). Every node
below is on the village: drag off a reference to it, or get one with **Find Village**, which
returns the level's first village, or the one under a location.

## Lay a village along your own roads

A village grows its own roads from the middle. To give it yours:

1. Make an actor with one or more **Spline** components (a Blueprint with a Spline, or any actor
   that has them) and draw your road with its points.
2. Select the village and, in its **Details**, add an entry to **Roads**: set **Actor** to your
   spline actor, **Width** to the road's width in cm (450 by default), and tick **Main** for a
   road through the village or untick it for a lane.

The village rebuilds along every spline of that actor: plots line both sides, doors to the road.
The square is at the village actor's own location, so put the actor where your roads meet. When
you move a spline point, the village rebuilds along the new line a moment after you let go; with
**Build in Editor** unticked, click **Generate**. The type's **Main Roads**,
**Lanes** and **Bend** apply only to grown roads.

## Draw the village's outline

1. Select the village and, in its **Details** under **Drawn**, click **Draw Outline**. A closed
   spline, **Village Outline**, rings the village, and its **Outline** is set to it.
2. Select the spline and drag its points in the viewport; <kbd>Alt</kbd>-drag a point to add one.
   A moment after you let go, the village builds again inside it.

Keep the village actor inside the outline: the square stays at the actor. To start the shape over,
click **Draw Outline** again; it redraws the same spline. To shape the village by an actor of yours,
set **Outline** to any actor with a closed spline. Clear **Outline** for the seed's shape again.

## Add a quarter

1. With the village selected, click **Add Quarter** under **Drawn**. A closed spline, **Village
   Quarter 1**, appears, and an entry under **Quarters**.
2. Drag its points round the part of the village you want.
3. In the entry's **Quarter**, set its **Name** (`Market` for the first), its **Ring**, for the
   look of its houses (`0` for the core's two storeys of stone), or tick **Clear** for a green.
4. To put a building there, give its role **Where** **Quarter** and **Quarter** the same name.

Each **Add Quarter** adds another, turned a quarter round the village from the last. Drawn quarters
take the place of the type's. For quarters that follow every seed, set them in your type's
**Quarters** instead: each **Yaw** is the slice's two sides in degrees from the main road's way,
and its **Reach** how far out it goes, as shares of the outline.

## Put walls round the village or a quarter

1. In your type, under **Walls**, set **Walls** to the kit's wall: `Palisade` or `Stone` in the
   stylized kit.
2. Set **Wall Around** to **Village**, **Core** or **Quarter**; for a quarter, set **Wall Quarter**
   to its name.

{% include figure.html src="type-walls.png" alt="The village type's Walls rows: Walls None, Wall Around Village, Wall Quarter None, Wall Gap 900 cm, Tower Turn 25 and Tower Spacing 4000 cm." caption="The type's **Walls**, open: set **Walls** to wall it." %}

Gates stand where the roads cross, towers at the turns. **Wall Gap** sets how far out of the
outline the wall goes; **Tower Turn** and **Tower Spacing** how many towers it has. The ground
inside is the area `Walled`. Clear **Walls** to leave the village open.

{% include figure.html src="walls.jpg" size="wide" alt="A stone town wall from outside, a gatehouse open where a road passes through it, a round tower further along and the village's roofs inside." caption="A `Stone` wall round a quarter, its gate where the road crosses." %}

## Lay a stream, or keep one out

- **From the seed**: set your type's **Streams** to `1`. Each seed lays its own, from a spring by
  the woods across the village. **Stream Bend** sets how far it winds.
- **Your own**: click **Draw Stream** under **Drawn**. Its spline, **Village Stream**, starts at
  the spring; drag its points as you like. It takes the place of the seed's.
- **None**: **Streams** `0`, the plugin's default, and no **Stream** set on the village.

A `Mill` role whose **Where** is **Stream** stands on its bank with its wheel in a race. With no
stream there is no mill. [The stream and the mill](concepts.md#the-stream-and-the-mill) says what
else follows it.

## Level a Landscape under the village

1. Put the village on a Landscape, its actor over the Landscape.
2. Under **Ground**, tick **Level Landscape**. The village builds again, and the ground under its
   houses and along its roads is levelled.
3. To paint as well, give the Landscape paint layers named `Road`, `Yard` and `Square`, or set
   **Road Layer**, **Yard Layer** and **Square Layer** to yours.

Set **Level Falloff** for how far the levelled ground eases back into the land round it. The
Landscape is changed in the editor and saved with your level; in play the village doesn't level
again. Untick **Level Landscape**, **Clear** the village or delete it, and the ground is as it was.
[A Landscape under it](concepts.md#a-landscape-under-it) has the details.

## Light the village by the hour

1. Where your game's clock ticks, **Set Hour** on the village with the hour, 0 to 24.
2. To react to the dark yourself, **Get Night** gives 0 by day and 1 at night.

From **Dusk Hour** to **Dawn Hour** the windows glow and the lamps are lit, the change spread over
**Twilight**. Set **Hour** in the **Details** to see the windows in the editor; the lamps light
only in play, where the village's **Interior Lights** are. The hour doesn't replicate:
set it on every machine, the server's and each client's.

{% include figure.html src="night.jpg" size="wide" alt="The village from above at night, its windows lit orange and lamps lit along its roads." caption="`Set Hour` 22." %}

```cpp
void AMyGameState::OnHourChanged(float NewHour)
{
    if (AVGVillage* Village = UVGLibrary::FindVillage(this))
    {
        Village->SetHour(NewHour);
    }
}
```

## Make a village type of your own

1. In the Content Browser, find `DA_VG_Village` under **Plugins > Procedural Village Generator**,
   right-click it and pick **Duplicate**. Move the copy into your own folder, say
   `/Game/Village/DA_MyHamlet`.
2. Open it and change what you like. For a hamlet: **Radius** `4500`, **Extent** `7000`,
   **Square Radius** `0` (no square), **Main Roads** `1`, **Lanes** `0`, **Fields** `3`.
3. Select the village and set its **Type** to your asset, or call **Set Type** on it in play.

    {% include figure.html src="type.png" alt="The village type DA_VG_Village open: Size with Radius 9500, Extent 12000 and Square Radius 1250; Roads with Main Roads 2, Lanes 3, Main Road Width 480, Lane Width 300 and Bend 0.12; Houses with three Rings, Default Role Home, Default Places and five Roles; Square with Stalls 8 and Lamp Spacing 1700; Fields with Fields 6, Field Patch 800 and Crops; Nature with Trees 220, Woods 2400, Grass 2.4 and Flowers 0.08." caption="The default village type, `DA_VG_Village`." %}

Every field is in the [reference](reference.md#village-type). Data Validation checks a type as you
save it: it says if **Extent** is less than **Radius**, a ring lacks spans, walls, roofs or a
module range, or a role goes in a quarter the type hasn't.

Don't change the plugin's own `DA_VG_Village`: an update replaces it.

## Add a kind of building

Each **Roles** entry of a type is a kind of building and how many the village has. To add a
granary at the edge:

1. In your type, add an entry to **Roles** and set **Role** to `Granary`, **Count** to `1`,
   **Where** to **Edge**. **Where** can also be a **Quarter** (name it in **Quarter**), by the
   **Stream**, or out among the **Fields**.
2. Give it places: add to its **Places** a `Work` place, **Count** `2`, **Spot** **Inside**, and a
   `Trade` place at the **Door**.
3. Leave **Modules**, **Span**, **Storeys**, **Wall Styles** and **Roof** at 0 or empty to take
   its ring's, or set them: a granary of 4 modules, 2 storeys, `Stone`. Tick **Hipped** for a
   hipped roof, set **Dormers** (up to 4) and tick **Porch** for a porch over its door, where the
   kit has them ([Roofs](kit.md#roofs)).

    {% include figure.html src="role.png" alt="A role entry in the village type: Role Church, Count 1, Where Core, Shape Landmark, Modules 5, Span 800, Storeys 2, one Wall Style, Roof Slate, no Prefab Mesh or Prefab Class, and four Places." caption="The church's role: where it goes, its shape and size, and its places." %}

The roles are placed in their order, before the homes. A role that finds no free plot where it
belongs isn't built for that seed: `Village.Roles` lists what a seed has.

**Your own building.** To use a whole mesh of yours in place of modules, set the role's **Prefab
Mesh** (its pivot on the ground at its middle, its front facing +X) and **Prefab Size**, its
footprint. For a Blueprint, with lights, doors or a loot spawner, set **Prefab Class** instead:
in play, the village spawns one per building and destroys them as it rebuilds. In the editor its
footprint shows empty.

## Give NPCs a home and a workplace

**Get Home** gives an actor a bed: the one it already holds, or the nearest free **Sleep** place,
now claimed for it. **Get Work Spot** does the same for a **Work** place, at a building of the
role you name, or at any.

1. In your NPC's Blueprint, on **Begin Play**, check **Has Authority**, then **Find Village**.
2. Call **Get Home** with **Self**. If it returns true, keep its **Place**'s **Approach**, the spot
   beside the bed to walk to, and its **Transform**: where to lie, facing the way to lie.
3. Call **Get Work Spot** with **Self** and a **Role Name**, such as `Farm`, or none for any work.

A rebuild can renumber a held place: call **Get Home** or **Get Work Spot** again after **On
Generated** rather than keeping its Index. To claim again when a rebuild drops a claim
([Places](concepts.md#places)), bind **On Claim Lost**: the new places are already there.

When the NPC is gone, **Release All Places** with it frees its bed and work. **Find Places** lists
places of a kind, of a role, and only the free ones if you ask; **Find Nearest Place** finds the
nearest of a kind, for a bench to sit on or a counter to trade at.

```cpp
#include "VGLibrary.h"
#include "VGVillage.h"

void AMyVillager::BeginPlay()
{
    Super::BeginPlay();
    if (!HasAuthority())
    {
        return;
    }
    if (AVGVillage* Village = UVGLibrary::FindVillage(this, GetActorLocation(), true))
    {
        FVGPlace Bed, Work;
        if (Village->GetHome(this, Bed) && Village->GetWorkSpot(this, TEXT("Smithy"), Work))
        {
            HomeAt = Bed.Approach;  // beside the bed, on the floor
            WorkAt = Work.Approach;
        }
    }
}
```

## Walk villagers in and out of their houses

The navmesh runs through every doorway and the doors open for whoever comes near, so a villager
goes home with a plain **AI Move To**:

1. Put a **Nav Mesh Bounds Volume** over the village. In **Project Settings > Navigation Mesh**,
   set **Runtime Generation** to **Dynamic** if the village is built in play, so the navmesh follows
   it.
2. **AI Move To** the place's **Approach**: beside a bed, before a chair, at a counter's front. For a
   place outside, Approach is its Transform's location.
3. At the Approach, turn the NPC to the place's **Transform** and play your sit, sleep or work
   animation there.

The stairs are walkable, so an upper storey's beds are reached the same way. **Village.Inside**
in the console lists the held places that are inside, whose they are and how many doors are open.

## Open and shut doors

Doors open and shut by themselves with **Auto Doors** on. For a door the player opens:

1. **Find Door Near** with the player pawn's location gives the Id of the building whose door is
   nearest, or -1.
2. **Toggle Door**, **Open Door** or **Close Door** with that Id, on the server. A door opened by
   hand stays open until it's shut by hand; one shut by hand stays shut for whoever stood at it
   until they step away, and opens again for the next to come.

A client can't call the village: the village is the server's. In your **Player Controller**, add a
custom event set to **Run on Server**, call it from your input, and call **Toggle Door** in it.
**Is Door Open** says how a door stands, on any machine, and **On Door Changed** fires on every
machine as a leaf starts to swing, for a creak. **Get Door Transform** gives a doorway's middle on
its floor, facing out, for a prompt or a glint. To glint every door that opens, add `Door` to the
village's **Glint Places**.

Untick **Auto Doors** to leave every door to you, for houses that stay locked.

```cpp
// In your player controller: UFUNCTION(Server, Reliable) void ServerToggleDoor(int32 BuildingId);
void AMyPlayerController::ServerToggleDoor_Implementation(int32 BuildingId)
{
    if (AVGVillage* Village = UVGLibrary::FindVillage(this))
    {
        Village->ToggleDoor(BuildingId);
    }
}
```

## Furnish a role's rooms

A role's rooms get the furniture its places need, and then its **Furnishings**. To give your
granary a workbench and sacks:

1. In your type's role, set a place's **Furniture** to the kit's piece that gives it: a `Work`
   place with **Spot** **Inside** and **Furniture** `KneadingTable`.
2. Add to its **Furnishings**: **Furniture** `GrainSacks`, **Count** `2` to `3`, **Storey**
   **Ground**; `Chest`, **Count** `1` to `1`, **Storey** **Upper**.
3. Add to its **Wall Dressing** the pieces hung on its bare walls: `WallShelf`, `HerbPegs`.
4. Tick **Flag Floor** for a stone floor, and set **Door** to the kit's leaf it gets (0 plank, 1
   studded in the stylized kit).

A role with no furnishings takes the type's **Default Furnishings** and **Default Wall Dressing**,
a home's. [Your own kit](kit.md#furniture) lists the stylized kit's furniture by name. If a seed's
room doesn't suit you, **Refurnish Building** lays it again and pins the building.

## Use your own furniture

Add your pieces to your kit's **Furniture**, each with a **Name**, its meshes, where it stands and
its sockets, then name them in your roles' rules. [Your own kit](kit.md#furniture) has the steps.

## Have a pond, or none

The type's **Ponds** (1 by default, up to 2) lays ponds in the meadow where the ground is flattest,
off the roads and fields, each with reeds, lily pads and a dock. A pond is an area, `Pond 1`, and
the dock's end is a `Fish` place. Set **Ponds** to `0` for none. Where the meadow is all slope, a
seed has fewer ponds than asked for.

## Spawn actors in an area as play begins

Villagers in the village, deer in the meadow, a wolf in the woods:

1. Select the village and, in its **Details** under **Spawning**, add an entry to **Spawn Rules**.
2. Set **Class** to your actor, **Area** to an area's name or kind (`Village`, `Meadow`,
   `Woods`, `Field 2`...) and **Count** to how many.

As play begins, on the server, each rule spawns its actors at random points in the area, off the
buildings and the roads, on the ground and turned at random. They're spawned again from the same
seed each time, so they start where they started last time. The village destroys them when it
leaves play.

For more control, **Random Point In Area** gives one such point; pass a **Random Seed** for the
same point each time, or `-1` for a new one.

## Show what the player can use

A glint, a small sparkle, marks what the player can use once their view comes within its range.

- On a village's places: add their kinds to the village's **Glint Places** (`Read` for the notice
  board). **Glint Offset** sets where the glint sits before each.
- On an actor of yours: **Add > VG Glint** in its components, and set its **Range**.

**Set Glint On** turns one off, for a chest once it's opened. **Village.Glints 0**, or **Set Glints
Shown** on the **VG Glints** subsystem, hides them all, for a setting of your game's. To start
with none, untick **Glints** in **Project Settings > Plugins > Village Generator**.

## Know where the player is

**Is In Area** says whether a location is in an area of that name or kind; **Get Areas At** lists
the names of every area at a location. For "Entering the village" or a market's music:

1. On a timer every half second, **Get Areas At** with the player pawn's location.
2. When it holds `Village` and didn't last time, show your toast.

The same works for `Walled` (inside the walls), a quarter by its name, such as `Quarter:Market`,
or any quarter by its kind, `Quarter`.

**Distance To Road** says how far a location is from the nearest road's edge, negative on a road:
for a horse that keeps to the road or a cart's speed.

## Move, pin or remove a building

Each of these rebuilds the village round the edit:

| Node | What it does |
|---|---|
| **Pin Building** (Id) | Keeps the building as it is, where it is, through every rebuild and seed. |
| **Unpin Building** (Id) | Lets it go back to the layout. |
| **Move Building** (Id, Transform) | Moves it, standing level on the ground there, and pins it. |
| **Remove Building** (Id) | Takes it away and keeps its ground clear. |
| **Clear Edits** | Forgets every edit. Also a button in the village's **Details**. |

A building's **Id** comes from **Find Building At** (a location, such as under a line trace from
the camera), **Get Buildings Of Role** or the village's **Buildings**. `Village.Debug 1` shows
each building's role and Id.

Pin after you've picked the seed. A new seed lays new roads, and they don't swerve round a pinned
building. Along [your own roads](#lay-a-village-along-your-own-roads), which stay put, you can pin
the inn (**Get Buildings Of Role** `Inn`, then **Pin Building** with its **Id**) and try seeds
round it: a pinned building counts towards its role, so no second inn is built.

## Save a village and its edits

A village is its seed and its edits. Keep them in your save game:

1. In your **SaveGame** Blueprint, add a variable of type **VG Save Data**.
2. When saving: **Make Save Data** on the village into it.
3. When loading: **Apply Save Data** on the village with it. The village rebuilds as it was saved.

Claims (who sleeps where) aren't saved: make them again as your NPCs load.

## Build a village during play

For a sandbox or a roguelite, a new village each run:

1. **Spawn Actor from Class** with **VG Village**, at the spot you like, and set its **Seed** pin
   (and **Type** and **Kit** if you like). It builds once, as it begins play: by the time the node
   returns, its buildings and places are there to read.
2. To keep the frame rate as it builds, tick the **Async** pin too: the layout runs on a
   background thread. Off the Spawn node's **Return Value**, **Bind Event to On Generated**, and
   read its buildings and places in that event.

**Set Seed** on a village in play builds it again from another seed; **Is Generating** says an
async build is under way.

Give it ground before it builds: the village reads the ground under it once, as it builds.

```cpp
FActorSpawnParameters Params;
Params.bDeferConstruction = true;
AVGVillage* Village = GetWorld()->SpawnActor<AVGVillage>(AVGVillage::StaticClass(), Where, Params);
Village->Seed = FMath::Rand();
Village->bAsync = true;
Village->OnGenerated.AddDynamic(this, &AMyGameMode::OnVillageReady);
Village->FinishSpawning(Where);
```

## Bake a village to actors

When a village is as you want it and you'd rather finish it by hand:

1. Select the village and click **Bake To Actors** in its **Details**.

The village's meshes become plain actors in a folder named `<village>_Baked` in the Outliner: one
per building, named by role and Id (`VGVillage_Inn_3`), and one per 64 m cell for the roads,
props, trees and grass. Move, delete or add to them as you like. World Partition streams them by
cell. The village stays, not drawn, so your game can still ask it for places and areas, though
these don't follow what you move by hand.

A stream bakes to one actor, `<village>_Stream`, and the mill's wheel and the windmill's sails to
another, `<village>_Turning`, which the village keeps turning.

**Unbake** deletes the baked actors and draws the village again. Your hand changes to them are
lost.

## Dress the village with PCG

Two nodes for a PCG graph of yours; search for `Village` in the graph's node list:

- **Village Points** gives the nearest village's buildings, places and, if you tick **Roads**, a
  point every **Road Step** along each road, as points with **Kind**, **Role** and **Id**
  attributes. Filter to one **Role** or **Place Kind**. A building's point has its footprint's
  box, a place's faces the way one stands there.
- **Village Clearance** drops the points on a village's roads, buildings, square and fields,
  with a **Padding**, so your scattered flowers, barrels or ruins keep off them. Its **Water**
  keeps them off the stream's banks and the ponds, and its **Walls** off the wall's line.

For ivy on the houses: **Village Points** with **Walls** on, **Buildings** and **Places** off and
**Openings** `Plain`, then a **Static Mesh Spawner**. For flowers along their feet, the same with
**Wall Out** 40.

For barrels by every smithy: **Village Points** with **Role** `Smithy` and **Places** off, then a
**Transform Points** offset and a **Static Mesh Spawner**. For more trees in the meadow: **Surface
Sampler** on your landscape, **Village Clearance**, a **Static Mesh Spawner**.

With two villages in a level, give each an actor tag (**Details > Actor > Tags**) and set it as
**Village Tag** on the nodes.

## Ship a game with a village

A village builds in the packaged game as it does in the editor. The plugin adds its own village
type and kit to the cook, and yours are cooked as the levels that use them reference them.

1. In **Project Settings > Maps & Modes**, set **Game Default Map** to your level, and **Editor
   Startup Map** if you like.
2. Package as usual (**Platforms > Windows > Package Project**).

In the packaged game, `Village.Roles` in the console lists the village, as in the editor.

## Play it in multiplayer

Nothing to set up: place the village in the level, or spawn it on the server. Its type, seed and
edits replicate, and each client builds the same village from them. Call **Set Seed**, **Set
Type** and the edit nodes on the server; a type replicates when it is an asset, not one made in
play. Places are claimed on the server, where your NPCs decide. The **Hour** doesn't replicate:
call **Set Hour** on every machine.

## Use it with heyheythere's other plugins

Each takes a node or two; neither plugin needs the other.

- **[NPC Behavior & Daily Life System](/docs/npc-daily-life/)**: villagers who live in the
  village. On **Begin Play** of a level Blueprint or game mode, on the server, for each of the
  village's **Find Places** with **Kind** `Sleep`, `Work` and `Sit`, **Spawn Actor NL Spot** at its
  **Transform** and set its **Kind** to `NPC.Spot.Sleep`, `NPC.Spot.Work` or `NPC.Spot.Sit`. `Gather` places
  make good `NPC.Spot.Talk` spots. Then give the village a **Spawn Rule** of your NL Character
  Blueprint in the `Village`. For a place inside, spawn the spot at its **Approach** and turn it
  as its **Transform**: the doors open for the villagers as they come.
- **[Farming & Fishing System](/docs/farming-fishing/)**: farm the village's fields. For each area
  of **Kind** `Field` in the village's **Areas**, **Spawn Actor Farm Area** at its **Center**,
  turned by its **Yaw**, with its scale set so its box covers the field's **Extent**, and its
  **Area Id** set to the field's **Name**.
- **[Quest & Dialogue System](/docs/quest-dialogue/)**: quests on the notice board. **Find
  Places** with **Kind** `Read` and **Role** `Square` gives the board's front: spawn there an actor
  of yours with a **Speaker Component** whose dialogue offers the village's quests.
- **[World Map, Minimap & Compass System](/docs/map-minimap-compass/)**: the village discovered on
  the map. Place a **Map Area** over the village (`Village.Debug 1` shows its circle) and set its
  **Display Name**. For a village spawned in play, spawn the Map Area at the `Village` area's
  **Center** and scale it to its radius.
- **[RPG Skill Tree & XP System](/docs/progression-skill-tree/)**: XP for finding the village.
  The first time **Is In Area** `Village` holds for the player's pawn, on the server, **Get
  Progression Component** and **Add XP**.
- **[GAS Ability & Status Effect System](/docs/ability-status/)**: rest in the village. While **Is In Area**
  `Square` holds for the player, **Apply Status** a regeneration effect of yours on them.
