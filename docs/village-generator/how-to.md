---
layout: guide
title: "How-tos · Procedural Village Generator"
nav: How-tos
order: 4
permalink: /docs/village-generator/how-to/
description: "Answers to the common tasks in Procedural Village Generator: your own roads, a drawn outline and quarters, walls, a stream and its mill, levelling a Landscape, lights by the hour, village types and roles, NPC homes and work, doors, rooms and furniture, ponds, spawning by area, glints, editing and saving a village, baking, building at run time, PCG, shipping, multiplayer and the other heyheythere plugins."
---

# How-tos

Start from the [quickstart](quickstart.md) or an existing **VG Village**. In Blueprint,
drag from a reference to the village. **Find Village** can locate the first village
or the one at a given position.

| Goal | Start here |
|---|---|
| Fit an existing level | [Roads](#lay-a-village-along-your-own-roads) · [Outline](#draw-the-villages-outline) · [Landscape](#level-a-landscape-under-the-village) |
| Define neighbourhoods | [Quarters](#add-a-quarter) · [Walls](#put-walls-round-the-village-or-a-quarter) · [Stream](#lay-a-stream-or-keep-one-out) |
| Set the look | [Village type](#make-a-village-type-of-your-own) · [Your kit](kit.md) · [PCG dressing](#dress-the-village-with-pcg) |
| Populate the village | [Homes and jobs](#give-npcs-a-home-and-a-workplace) · [Doors](#open-and-shut-doors) · [Spawn rules](#spawn-actors-in-an-area-as-play-begins) |
| Keep a layout | [Edits](#move-pin-or-remove-a-building) · [Save data](#save-a-village-and-its-edits) · [Bake](#bake-a-village-to-actors) |
| Generate during play | [Runtime](#build-a-village-during-play) · [Multiplayer](#play-it-in-multiplayer) · [Packaging](#ship-a-game-with-a-village) |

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
footprint. For a Blueprint building, clear **Prefab Mesh** and set **Prefab Class**.
Its footprint stays empty in the editor. Press Play to see the actor. Rebuilding
replaces these actors, so keep persistent state such as collected loot in your game.

In multiplayer, enable **Replicates** on a Blueprint that owns shared state.
The server spawns it and Unreal replicates it to clients. A nonreplicated
class spawns locally on each machine, which suits decorative lights.

## Give NPCs a home and a workplace

**Get Home** returns the actor’s existing **Sleep** place or claims the nearest free one.
If a bed couldn’t fit, that place can be on the floor. **Get Work Spot** does the same
for a **Work** place, optionally filtered by building role.

Using NPC Behavior & Daily Life? [Give Ada and Ben their own beds and jobs](residents.md)
and replace all four spots when the village changes.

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

First, cover the village with a **Nav Mesh Bounds Volume**. For layouts that
change during play, set **Project Settings > Navigation Mesh > Runtime Generation**
to **Dynamic**. Wait for navigation to cover the new layout before sending a pawn.

| Destination | Query | Result |
|---|---|---|
| Outside a named building | **Get Building Entrance** | A Door place facing the building, just outside the threshold |
| The door itself | **Get Door Transform** | The threshold facing out, suitable for an interaction prompt |
| A bed, seat or workstation | **Get Home**, **Get Work Spot** or **Find Nearest Place** | A place with an **Approach** and a **Transform** |

To send a visitor to the inn, use **Get Buildings Of Role** with `Inn`.
Check that the result has an entry, then pass that building’s **Id** to
**Get Building Entrance**. On success, use **AI Move To** with the returned
place’s **Approach** as the destination. If the query fails, pick a different
building or cancel the trip. The entrance is about a metre outside the front wall.
A closed shell or prefab can have an entrance marker too. To check for an operable
door, call **Get Door Transform**.

The same lookup in C++ can feed a quest marker. Call it when the village has
finished generating. Query again after each rebuild.

```cpp
#include "VGVillage.h"

static bool FindInnEntrance(const AVGVillage& Village, FVGPlace& Entrance)
{
    for (const FVGBuilding& Inn : Village.GetBuildingsOfRole(TEXT("Inn")))
    {
        if (Village.GetBuildingEntrance(Inn.Id, Entrance))
        {
            return true;
        }
    }
    Entrance = FVGPlace();
    return false;
}
```

For an indoor destination, send the NPC to the place’s **Approach** beside the
furniture. Use its **Transform** for the final sit, sleep or work pose. Both are in
world space. The approach already accounts for the village actor’s transform.
With **Auto Doors** enabled the doors open as the pawn approaches.

Press <kbd>P</kbd> and look for a continuous strip of green from the steps to
the floor inside. A door can swing open even when the path ends on the top
step. If the strip breaks, check the [doorway settings](troubleshooting.md#villagers-stay-outside).

Enter `Village.Inside` to check occupied indoor places and open doors.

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

Set **Ponds** on your village type to 0, 1 or 2. The default is 1. The generator
looks for level meadow away from fields and roads. If it cannot find enough room,
you may get fewer ponds than requested.

In the demo, choose **Timber and Thatch** and **seed 3**. Look for the wooden dock.
Your game can query the `Pond 1` area or find a `Fish` place at the end of the dock.

{% include figure.html src="pond.jpg" alt="A wooden jetty surrounded by reeds and lily pads." caption="The end of the dock is a fishing destination. Your game supplies the fishing logic." %}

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

1. Add a **VG Save Data** variable to your **SaveGame** Blueprint. For multiple
   villages, keep one record per village under an ID that your game controls.
2. On the server, call **Make Save Data** and store the result. It contains the
   seed, pinned buildings, cleared spaces and IDs of buildings with open doors.
3. When loading, use the same site, type, kit and splines. If your game changes
   the type or drawings at runtime, keep those choices separately.
4. Call **Apply Save Data**. After the rebuild, have your NPCs reclaim their places.
   Save their assignments in your game if a particular worker needs the same bed.

To try it, pin the inn, remove a nearby house and save. Change the seed and clear
the edits. Load the saved data and check the inn and the empty plot.

## Build a village during play

Load the ground before you spawn the village. It samples the terrain as it builds.

- **Immediate build.** Use **Spawn Actor from Class** with **VG Village**. Set
  **Seed** and, if needed, **Type** and **Kit**. From the returned actor, read
  the buildings and places.
- **Background layout.** Enable **Async** on the spawn node. Bind a custom event to
  **On Generated** on the returned actor. Read the places and spawn your NPCs
  inside that event. Terrain sampling and adding the meshes still need game-thread time.

Call **Set Seed** to rebuild an existing village. **Is Generating** tells you
whether an asynchronous build is in progress.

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

Use **Bake To Actors** in the village's Details panel when you want to move or
decorate the generated pieces individually. The Outliner groups the result under
`<village>_Baked`.

| Actor | Contents |
|---|---|
| One per building, such as `VGVillage_Inn_3` | A building identified by role and ID |
| One per 64 m cell | Roads, props, trees and grass |
| `<village>_Stream` | The stream, when present |
| `<village>_Turning` | Moving parts such as the waterwheel and windmill sails |

**Prefab Class** buildings still spawn at play time. Use **Prefab Mesh** if you
need to move a building as part of the baked scenery.

The original village still supplies places and areas. Moving baked actors by hand
leaves those coordinates unchanged. If NPCs need to find a moved building,
use **Move Building** before baking so their destinations stay aligned.

**Unbake deletes the baked actors and any changes you made to them.** Save a copy
of the level first if you need to keep those changes.

## Dress the village with PCG

Search for `Village` in the PCG graph's node list.

- **Village Points** gives the nearest village's buildings, places and, if you tick **Roads**, a
  point every **Road Step** along each road, as points with **Kind**, **Role** and **Id**
  attributes. Filter to one **Role** or **Place Kind**. A building's point has its footprint's
  box, a place's faces the way one stands there.
- **Village Clearance** drops the points on a village's roads, buildings, square and fields,
  with a **Padding**, so your scattered flowers, barrels or ruins keep off them. Its **Water**
  keeps them off the stream's banks and the ponds, and its **Walls** off the wall's line.

**Place ivy on blank walls.** Add **Village Points**, turn on **Walls**, turn
off **Buildings** and **Places** and set **Openings** to `Plain`. Connect the
output to a **Static Mesh Spawner**. To place flowers along the foot of the wall,
repeat with **Wall Out** set to 40 cm.

**Place markers at entrances.** On **Village Points**, enable **Doors** and
**Places**. Filter to `Kind = Door`. Keep `PlaceIndex >= 0` for outside approach
points or `PlaceIndex = -1` for the doorway itself. Use **BuildingId** to look
up the owner of the point. This lets you mark one inn without also marking its
beds and chairs.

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

In a Development build with the console enabled, enter `Village.Roles` to compare
the building and place counts with the editor. For a Shipping build, check the
layout through your game’s own UI or Blueprint queries.

## Play it in multiplayer

Place the village in the level or spawn it on the server. Each machine builds
locally, so give everyone the same ground, roads, kit and spline inputs.

| Operation | Where to run it |
|---|---|
| **Set Seed**, **Set Type**, pin, move or remove a building | Server. Use a saved type asset so clients can resolve it. |
| Claim a bed or workplace | Server, alongside the NPC logic. |
| Open or close a door | Server. Open door IDs replicate to clients. |
| **Set Hour** | Each machine. Feed it your replicated clock. |

To compare two players’ views, start a listen server and one client. Change the
seed on the server, then open a door. Check the same building on the client
after the new layout appears.

## Use it with heyheythere's other plugins

These optional integrations use separately sold plugins.

- **[NPC Behavior & Daily Life System](/docs/npc-daily-life/)**.
  [Connect two residents in Blueprint](residents.md). Reserve each spot for its owner,
  walk to the bedside and align the sleeping pose with the mattress.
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
