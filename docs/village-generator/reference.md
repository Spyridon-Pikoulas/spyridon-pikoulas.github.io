---
layout: guide
title: "Reference · Procedural Village Generator"
nav: Reference
order: 8
permalink: /docs/village-generator/reference/
description: "Every setting, Blueprint node, event, data asset field, PCG node and Village console command of Procedural Village Generator, its doors, rooms, ponds, quarters, walls, stream and hour among them."
---

# Reference

Every setting, node and command of Procedural Village Generator. The [quickstart](quickstart.md)
walks through a first village, [Concepts](concepts.md) explains the words, and the
[how-tos](how-to.md) answer the common tasks. Distances are in centimetres.

## VG Village

An actor: **Place Actors > VG Village**. It builds a village round its location from its type,
kit and seed. In C++, `AVGVillage` in `VGVillage.h`.

| Field | Default | What it is |
|---|---|---|
| Type | none | The [village type](#village-type). None uses the plugin's `DA_VG_Village`. Replicated when it is an asset. |
| Kit | none | The [kit](kit.md). None uses the plugin's `DA_VG_StylizedKit`. |
| Seed | 7 | Which of the type's villages. Replicated and saved. |
| Roads | none | Road splines to lay the village along: each entry's **Actor** (every Spline component on it), **Width** (450) and **Main**. None grows its own roads. |
| Outline | none | An actor with a closed spline the houses and fields keep inside (**Draw Outline**). None, and the seed draws the outline. |
| Quarters | none | Quarters drawn by hand (**Add Quarter**): each entry's **Actor**, a closed spline, and its [Quarter](#vg-quarter). Any take the place of the type's. |
| Stream | none | An actor with a spline for the stream, its first point the spring (**Draw Stream**). None, and the type's **Streams** lays its own. |
| Async | off | In play, lay out on a background thread; **On Generated** says when it's built. |
| Build in Editor | on | Build in the editor as it's placed and changed. |
| Collision | on | Collision on the buildings and the larger props. |
| Ground Type | World Static | The object type the ground is read off. |
| Ground Step | 200 | How far apart the ground is read. |
| Level Landscape | off | In the editor, level the Landscape under the village under its buildings and across its roads, and paint its roads, yards and square; put back before each build and when turned off ([the ground](concepts.md#a-landscape-under-it)). |
| Level Falloff | 400 | How far out of a building or road the ground eases back to its own. |
| Road Layer, Yard Layer, Square Layer | `Road`, `Yard`, `Square` | The Landscape's paint layers for them; one it hasn't stays unpainted. |
| Yard Depth | 400 | How far out of its walls a building's yard is painted. |
| Pinned | none | The buildings kept as they are ([edits](#edits)). Replicated and saved. |
| Cleared | none | The ground kept clear of buildings, trees, props and grass. Replicated and saved. |
| Spawn Rules | none | Actors spawned as play begins: each entry's **Class**, **Area** (a name or kind, `Village` by default) and **Count**. |
| Glint Places | none | Places of these kinds get a [VG Glint](#vg-glint) in play (`Read`, for the notice board). |
| Glint Offset | 95, 0, 200 | Where a place's glint sits, in the place's frame: X ahead of whoever stands there. |
| Auto Doors | on | On the server, a door opens for any pawn within **Door Reach** and shuts about two seconds after the last has gone ([doors](concepts.md#doors)). |
| Door Reach | 180 | How near a pawn comes for a door to open. |
| Interior Lights | 8 | Lights put on the fires and lanterns inside nearest the local player's view, and at night on the lamps outside, shadowless, fading in and out as it moves. 0 has none. |
| Interior Light Intensity | 50 cd | |
| Interior Light Radius | 800 | |
| Interior Light Color | warm orange | |
| Interior Light Reach | 3000 | Fires, lanterns and lamps farther than this from the view stay unlit. |
| Hour | 12 | The hour its lights keep, 0 to 24 ([lights by the hour](concepts.md#lights-by-the-hour)). Not replicated. |
| Dusk Hour, Dawn Hour | 19, 6 | When night starts and ends. |
| Twilight | 1 | Hours from the windows' first glow to full night, and back at dawn. 0.01 to 6. |
| Lamp Socket | `Light` | At night the **Interior Lights** also go to the lamps outside, at their mesh's socket of this name. |
| Debug | off | Draws the buildings' boxes, the places and the areas over the village, in the editor and in play; their labels in a development build only. A Shipping game draws them only once turned on in play (**Set Debug**, `Village.Debug`). |
| Baked | off | Read only: baked to actors, not drawn. |

**Seed**, **Type**, **Kit** and **Async** are pins on **Spawn Actor from Class**, so a village
spawned in play builds once, from them.

The buttons in its **Details**:

| Button | What it does |
|---|---|
| Generate | Builds the village again. |
| Clear | Removes what it drew. |
| Clear Edits | Forgets every pin, move and removal, and builds again. |
| Bake To Actors | Turns the village into plain actors, an actor a building and one a 64 m cell for the rest, with `<village>_Stream` and `<village>_Turning` when it has them, in the Outliner folder `<village>_Baked`. The village stays for its places and areas, not drawn. |
| Unbake | Deletes the baked actors and draws the village again. |
| Draw Outline | Spawns a closed spline, **Village Outline**, round the village and sets **Outline** to it; with one set, redraws it. Builds again. |
| Add Quarter | Spawns a closed spline, **Village Quarter N**, and adds it to **Quarters**: the first named `Market`, the next `Quarter 2` and on. Builds again. |
| Draw Stream | Spawns a spline, **Village Stream**, across the village and sets **Stream** to it; with one set, redraws it. Builds again. |

What it holds once built, read only:

| Field | What it is |
|---|---|
| Buildings | Every [building](#vg-building), in the village's space. |
| Places | Every [place](#vg-place), in the world's space. |
| Areas | Every [area](#vg-area), in the world's space. |
| Laid Roads | Every road as laid out: its **Points** on the ground, **Width** and **Main**, in the world's space. |
| Open Doors | The Ids of the buildings whose doors are open, as the server has them. Replicated. |

### Building and its events

| Node | What it does |
|---|---|
| Generate | Builds the village now. |
| Generate Async | Builds it with the layout on a background thread; **On Generated** fires when it's done. |
| Set Seed (New Seed) | Sets the seed and builds again, async if **Async** is on. |
| Set Type (New Type, New Seed) | Sets the type, and the seed with it (-1, the default, keeps the seed), and builds again: a hamlet for a market town. |
| Clear | Removes what it drew. |
| Is Generated, Is Generating | Whether it's built, and whether an async build is under way. |
| Get Instance Count | Meshes drawn, every instance. |
| Set Debug (On) | Turns the debug drawing on or off. |
| On Generated (Village) | Fires each time the village is built. |
| Set Hour (New Hour) | Sets **Hour**, wrapped to 0 to 24, and lights the village for it; nothing is built again. |
| Get Night | How far into the night **Hour** is: 0 by day, 1 at night. |
| On Claim Lost (Village, Claimer, Place) | Fires for each claim a rebuild or **Clear** drops, with the place as it was, before **On Generated**: the new places are there to claim. |

### Buildings

| Node | What it does |
|---|---|
| Get Buildings Of Role (Role Name) | Every building of a role. |
| Find Building (Id, Building) | A building by Id. False if there's none. |
| Find Building At (Location, Building) | The building standing at a world location. |
| Get Building Transform (Id) | Its floor's world transform at the body's middle, its front (+X) to the road. |

### Places

| Node | What it does |
|---|---|
| Find Places (Kind, Role Name, Free Only) | Places of a kind; of a role's buildings when given one (`Square` for the square's); only free ones when ticked. |
| Find Nearest Place (Kind, Location, Free Only, Place) | The nearest place of a kind to a location. |
| Claim Place (Index, Claimer) | Holds the place for the claimer, if it's free or already theirs. |
| Release Place (Index) | Frees it. |
| Release All Places (Claimer) | Frees every place the claimer holds. |
| Get Claimer (Index) | Who holds it, or none. |
| Get Claimed Places (Claimer) | The places the claimer holds, at their **Index** now. |
| Get Home (Resident, Place) | The **Sleep** place the resident holds, or the nearest free one, now claimed for it. |
| Get Work Spot (Worker, Role Name, Place) | The same for a **Work** place, at a role's building when given one. |

Claims live on the machine that makes them, and aren't saved: make them on the server. A rebuild
keeps those whose place still stands ([Places](concepts.md#places)).

### Doors

One door a building, its front door, by the building's Id.

| Node | What it does |
|---|---|
| Open Door (Building Id) | Opens it, on the server; it stays open until it's shut by hand. A client's call does nothing and logs why: call it through your player controller's Server RPC ([how](how-to.md#open-and-shut-doors)). False if the building has no door that opens. |
| Close Door (Building Id) | Shuts it, on the server; it stays shut for whoever stands at it until they step away. |
| Toggle Door (Building Id) | Opens it if it's shut, shuts it if it's open, on the server. |
| Is Door Open (Building Id) | Whether it's open, on any machine. |
| Find Door Near (Location, Radius) | The Id of the building whose door is nearest the location within the radius (300), -1 for none. |
| Get Building Entrance (Building Id, Entrance) | Returns a world-space Door place about 1 m outside, facing in. Shells and prefabs can have this marker even without a working door. Check the Boolean result. |
| Get Door Transform (Building Id, Transform) | The doorway's middle on its floor, X out of the house. False for a building without a door that opens. |
| On Door Changed (Village, Building Id, Open) | Fires on every machine as a door's leaf starts to swing. |

### Areas

| Node | What it does |
|---|---|
| Find Area (Name, Area) | An area by name. |
| Is In Area (Name Or Kind, Location) | Whether a location is in an area of that name or kind. |
| Get Areas At (Location) | The names of every area at a location. |
| Random Point In Area (Name Or Kind, Point, Random Seed) | A point on the ground in such an area, off the buildings and roads. A **Random Seed** of -1 gives a new point each time. False if none was found. |
| Distance To Road (Location) | How far a location is from the nearest road's edge; negative on a road. |

### Edits

Each edit builds the village again round it.

| Node | What it does |
|---|---|
| Pin Building (Id) | Keeps the building as and where it is. |
| Unpin Building (Id) | Lets it go back to the layout. |
| Move Building (Id, Transform) | Moves it to a world transform, level on the ground there, and pins it. |
| Remove Building (Id) | Removes it and keeps its ground clear. |
| Refurnish Building (Id) | Lays its rooms again from a new **Interior Seed**, the house as it was, and pins it. |
| Clear Edits | Forgets every edit. |
| Make Save Data | The seed and edits, as [VG Save Data](#vg-save-data). |
| Apply Save Data (Data) | Sets the seed and edits and builds again. |

## Library

| Node | What it does |
|---|---|
| Find Village (Location, At Location) | The world's first village, or with **At Location** ticked the one whose ground holds the location. |
| Get Place Kinds | The kinds the layout makes: Sleep, Work, Sit, Read, Trade, Gather, Door, Fish, Use. |

## VG Glint

A component: the small sparkle on what the player can use, shown while the player's view is within
**Range**. Add it to any actor (**Add > VG Glint**).

| Field | Default | What it is |
|---|---|---|
| Glint On | on | **Set Glint On** turns this one off and on. |
| Range | 1200 | How near the player's view comes before it shows. |
| Size | 24 | |
| Color | warm white | |

**Is Glint Shown** says whether it shows now. The game's **VG Glints** subsystem has **Set Glints
Shown** and **Are Glints Shown**, for every glint at once. **Project Settings > Plugins > Village
Generator** has **Glints** (shown as play starts, on by default) and **Glint Material**.

## Structures

### VG Building

| Field | What it is |
|---|---|
| Id | Unique in its village, and kept by a pinned building. |
| Role | `Home`, `Inn`, `Church`... |
| Transform | Its ground floor at the body's middle, its front (+X) to the road, in the village's space. |
| Shape | **Rect**, **L**, **T** or **Landmark** (a nave with a tower). |
| Span | Its width, between its eave walls' middles. |
| Modules | Its length along the ridge. |
| Wing Modules, Wing At, Wing Side | An L's or T's wing: its length, which end or where, and front or back. |
| Storeys | 1 or more. |
| Wall Styles | The kit's wall styles, the ground storey's first; the last goes on up. |
| Roof | The kit's roof style. |
| Seed | Picks its windows, door, chimney and canopy. |
| Pinned | Kept through rebuilds. |
| Prefab | Its role's prefab mesh or actor in place of modules. |
| Extent, Offset | Half its footprint's box, and the box's middle off **Transform**. |
| Places | Its places' indexes in the village's **Places**. |
| Interior Seed | With **Seed**, lays its rooms; **Refurnish Building** sets a new one. |
| Enterable | Its door opens onto furnished rooms; otherwise it's shut, as a house of a kit without furniture is. |
| Lights | Its fires and lanterns inside, in the village's space: where the **Interior Lights** go. |
| Hipped, Dormers, Porch | Its roof hipped at both ends, its dormers on the front slope, and a porch over its door. |
| Quarter | The quarter it stands in; none outside every quarter. |

### VG Place

| Field | What it is |
|---|---|
| Index | Its index in the village's **Places**, for **Claim Place** and the like. |
| Kind | Sleep, Work, Sit, Read, Trade, Gather, Door, Fish, Use, or a kind of your own. |
| Transform | Where it is in the world, facing the way one stands, sits or lies there. |
| Approach | World-space walk target beside a bed, in front of a seat or at a counter. For an outdoor place, use the same point as its Transform. |
| Storey | Its building's storey, 0 the ground's (and outside). |
| Inside | In its building, on its furniture (or on a free spot of the floor, for a kit without furniture). |
| Building | Its building's Id, or -1 for the square's, a pond's and the stream's. |
| Role | Its building's role, `Square`, or `Stream` for the stream's banks. |

### VG Area

| Field | What it is |
|---|---|
| Name | `Village`, `Core`, `Square`, `Meadow`, `Field 1`, `Woods 1`, `Pond 1`, `Quarter:Market`, `Walled`, `Stream`... |
| Kind | Village, Core, Square, Field, Meadow, Woods, Pond, Quarter, Walled or Stream. |
| Shape | **Circle**, **Ring**, **Box** or **Polygon**. |
| Center | In the world, on the ground. |
| Yaw | A box's turn. |
| Extent | A circle's or ring's radius in X; a box's half sides; a polygon's bounds' half sides round **Center**. |
| Inner | A ring's inner radius. |
| Points | A polygon's corners, round **Center**, turned by **Yaw**. |

### VG Quarter

A [quarter](concepts.md#the-outline-and-quarters), in a type's **Quarters** or a drawn quarter's
entry. A drawn quarter takes its shape from its spline, so only its **Name**, **Ring** and
**Clear** count.

| Field | Default | What it is |
|---|---|---|
| Name | `Market` | Its name: its area's (`Quarter:<Name>`), its buildings' **Quarter**, and what a role's **Quarter** names. |
| Yaw | 0, 90 | Its two sides, in degrees round the square from the main road's way, anticlockwise; so it turns with each seed's roads. |
| Reach | 0, 1 | How far out it lies, from and to, as shares of the outline; 1 reaches a little past it. |
| Ring | -1 | Its houses are this ring's, 0 the core; -1 keeps each house's own. |
| Clear | off | No houses in it. |

Where quarters overlap, the first listed has the ground.

### VG Save Data

**Seed**, **Pinned**, **Cleared** and **Open Doors** describe a layout and its edits.
Rooms regenerate from the seed. [Restore the same type, site and splines](how-to.md#save-a-village-and-its-edits)
before applying this data. Place claims belong to your game’s NPC state.

## Village type

A **VG Village Type** data asset. The plugin's is `DA_VG_Village`; its values are the defaults
below.

| Field | Default | What it is |
|---|---|---|
| Radius | 9500 | Houses stand within this of the square, the most; each seed's outline reaches less far some ways. At least 2000. |
| Extent | 12000 | Fields, meadow and woods reach out to this: half a side of the square the village fills. Not less than Radius. |
| Square Radius | 1250 | The market square's; 0 has none. |
| Main Roads | 2 | With no road splines: the fewest roads out of the square. A seed has this to twice as many, the two most nearly opposite running through as the main road. 1 to 4. |
| Lanes | 3 | Lanes between neighbouring roads, one more or less by seed. 0 to 8. |
| Main Road Width | 480 | |
| Lane Width | 300 | |
| Bend | 0.12 | How far grown roads bend off straight, a share of the radius. 0 to 0.5. |
| Rings | Core, Middle, Edge | The houses, from the square out ([rings](#rings)). |
| Default Role | `Home` | The role of a building no rule takes. |
| Default Places | Sleep 2 inside, Sit 1 front, Work 1 yard | A home's places. |
| Default Furnishings | a home's ([roles](#roles)) | The furniture of a role that names none, besides its places'. |
| Default Wall Dressing | a home's | Hung on the bare walls of a role that names none. |
| Interiors | on | Houses one goes into, furnished, where the kit has the pieces; off builds every house shut. |
| Roles | Inn, Church, Smithy, Bakery, Shop, Farm 2, Manor, Mill, Windmill | The buildings placed before the homes, in this order, a **Fields** role's after them ([roles](#roles)). |
| Quarters | none | Its [quarters](#vg-quarter). |
| Walls | none | The kit's wall it is walled with, by name (`Palisade`, `Stone`); none leaves it open. |
| Wall Around | Village | **Village**, **Core** or **Quarter**: what the wall goes round. |
| Wall Quarter | none | With **Wall Around** **Quarter**, the quarter walled. |
| Wall Gap | 900 | How far out of the village's outline the wall goes; half that out of the core ring; a quarter's wall goes 2 m out of it. At least 200. |
| Tower Turn | 25 | A tower at a turn of the wall of at least this, in degrees. 0 to 90. |
| Tower Spacing | 4000 | Towers at most this far apart along the wall. At least 1000. |
| Streams | 0 | 1 lays a stream from a spring by the woods across the village, bridged where roads cross it, when the kit has the pieces. |
| Stream Bend | 0.18 | How far it bends off straight, a share of the radius. 0 to 0.5. |
| Stalls | 8 | Market stalls round the square, at most. |
| Lamp Spacing | 1700 | A lamp every so far along the main roads; 0 has none. |
| Fields | 6 | Fields, two more or less by seed, together on a side or a few. |
| Field Patch | 800 | A field patch's side. |
| Crops | Wheat, Wheat, Corn, Cabbage, Pumpkin | The kit's crops for fields and beds; a name twice is twice as likely. |
| Trees | 220 | Trees per 100 m square in the groves. |
| Woods | 2400 | The pine woods' depth at the rim; 0 has none. |
| Ponds | 1 | Ponds in the meadow where the ground is flattest, off roads and fields, each with reeds, lily pads and a dock, when the kit has a bank and water. 0 to 2. |
| Grass | 2.4 | Grass tufts per square metre of open ground, at their thickest. 0 to 20. |
| Flowers | 0.08 | The share of tufts in flower. |

### Rings

| Field | Core / Middle / Edge | What it is |
|---|---|---|
| Reach | 0.44 / 0.82 / 1.0 | Out to this share of the radius. |
| Density | 1.0 / 0.8 / 0.45 | How likely a free plot gets a house. |
| Gap | 30-120 / 180-450 / 180-450 | The gap between neighbours along a road, least and most. |
| Modules | 3-5 / 2-4 / 2-3 | Modules along the ridge, least and most. |
| Spans | 600, 600, 800 / 400, 600, 600 / 400, 600 | The kit's spans, picked from. |
| Two Storeys | 0.8 / 0.35 / 0 | How likely a house has two storeys. |
| L Shaped, T Shaped | 0.2, 0.1 / 0.2, 0.1 / 0.25, 0.05 | How likely a house is an L or a T, where the kit has the pieces. |
| Ground Walls | Stone, Brick, Plaster, Stone / Plaster, Ochre, Stone, Brick, Plank / Plank, Stone, Plaster, Plank | The ground storey's wall styles, picked from. |
| Upper Walls | Plaster, Ochre, Plaster, Ochre / Plaster, Ochre / none | The upper storey's; none uses the ground's. |
| Roofs | Tile, Tile, Slate / Tile, Slate, Thatch / Thatch, Thatch, Slate | Roof styles, picked from. |
| Yards | 0.7 each | How likely a house outside the core gets a fenced yard behind it. |
| Hipped | 0 each | How likely a plain rectangle's roof is hipped at both ends, where the roof style has hips. |
| Dormers | 0 each | How likely a house has dormers on its front slope: one, or two on a house of four modules or more. |
| Porches | 0 each | How likely a house with a storey or a gable over its door has a porch. |

### Roles

| Field | Default | What it is |
|---|---|---|
| Role | `Inn` | Its name, read back by **Get Buildings Of Role**, **Find Places** and the rest. |
| Count | 1 | How many. |
| Where | Anywhere | **Anywhere**, **Square**, **Core**, **Middle**, **Edge**, **Gate** (by a main road where it leaves the village; with walls, just inside a gate), **Quarter** (in the quarter **Quarter** names), **Stream** (on a plot by the stream; none without one) or **Fields** (out by the fields, off the roads). |
| Shape | Rect | **Rect**, **L**, **T** or **Landmark**. |
| Modules, Span, Storeys | 0 | 0 takes its ring's. |
| Wall Styles | none | From the ground up, the last going on up; none takes its ring's. |
| Roof | none | None takes its ring's. |
| Prefab Mesh | none | A whole building's mesh in place of modules, its pivot on the ground at its middle and its front +X. |
| Prefab Class | none | An actor spawned in play, even after baking. Clear Prefab Mesh to use it. Replicated classes spawn on the server. |
| Prefab Size | 800 × 800 | A prefab's footprint, kept clear. |
| Places | none | Its places: each a **Kind**, a **Count**, a **Spot** and, inside, the **Furniture** that gives it (none takes the kit's first that gives its kind). |
| Furnishings | none | Its rooms' furniture besides its places': each the kit's **Furniture** by name, a **Count** (least and most, by seed) and a **Storey** (**Ground**, **Upper** or **Any**). None takes the type's **Default Furnishings**. |
| Wall Dressing | none | The kit's furniture hung on its bare walls, till about half of them are dressed. None takes the type's **Default Wall Dressing**. |
| Flag Floor | off | Its ground storey floored with the kit's **Flag Floor**. |
| Door | 0 | The kit's **Doors** leaf its door gets. |
| Quarter | none | With **Where** **Quarter**, the quarter it goes in. A quarter the village hasn't, and it isn't built. |
| Hipped | off | Its roof hipped at both ends: a plain rectangle's, where the roof style has hips. |
| Dormers | 0 | Dormers on its front slope, where they fit. 0 to 4. |
| Porch | off | A porch over its door, where a storey or a gable stands over it. |

The default roles:

| Role | Where | Building | Places |
|---|---|---|---|
| Inn | Square | 5 modules, 800 span, 3 storeys, stone and plaster, slate | Sleep 6, Sit 6, Trade 1 and Work 1 (the bar) inside; Sit 2 at the front |
| Church | Core | Landmark, 5 modules, 800 span, 2 storeys, stone, slate | Sit 8 (pews), Read 1 (the lectern) and Work 1 (the altar) inside; Gather 3 at the front |
| Smithy | Gate | 3 modules, 1 storey, stone | Work 1 inside (the anvil), Work 1 at the front, Trade 1 at the door |
| Bakery | Core | its ring's | Work 2 inside (the oven, the kneading table), Trade 1 at the door, Sleep 2 inside |
| Shop | Square | 3 modules, 2 storeys | Trade 1 inside (the counter), Sleep 2 inside, Sit 1 at the front |
| Farm | Edge, 2 | 3 modules, 600 span | Sleep 2 inside, Work 3 in the nearest field, Work 1 in the yard |
| Manor | Middle | 5 modules, 800 span, 2 storeys, stone and plaster, slate, hipped, 2 dormers, a porch, the studded door | Sleep 3, Sit 2 and Read 1 inside; Gather 2 at the front |
| Mill | Stream | 3 modules, 600 span, 2 storeys, stone and plank; its race and wheel | Work 1 inside (the millstones), Trade 1 at the door, Work 1 in the yard |
| Windmill | Fields | the kit's windmill as a **Prefab Mesh**, 900 × 1400 | Work 1 at the door |

And their rooms, besides the furniture of their places (a few pieces come by seed):

| Role | Furnishings | Wall dressing |
|---|---|---|
| Home (the type's default) | hearth, round table, dresser, rug, a chest, barrel, sacks or baskets; a chest and a rug upstairs | wall shelf, plate rack, cloak pegs, herb pegs, pan rail, picture |
| Inn | hearth, keg rack, bar stock, round table, barrels; chests, washstands and rugs upstairs | wall shelf, plate rack, picture, tapestry, cloak pegs, lantern |
| Church | two candle stands; flagstones | tapestry, lantern |
| Smithy | forge, quench tub, tool rack, coal bin, buckets, a chest; flagstones | cloak pegs, wall shelf, lantern |
| Bakery | bread oven, bread rack, flour sacks, peel rack, baskets; a chest upstairs; flagstones | wall shelf, plate rack, pan rail, lantern |
| Shop | two wares shelves, crates, baskets, barrels, grain sacks; a dresser and a rug upstairs | pan rail, herb pegs, cloak pegs, wall shelf |
| Farm | hearth, long table, tool rack, grain sacks, a basket of eggs, baskets, dresser, buckets; a chest and a washstand by its beds | a home's |
| Manor | hearth, long table, dresser, rugs; chests, a washstand and a rug upstairs | tapestry, picture, wall shelf, lantern |
| Mill | millstones, flour sacks, grain sacks; a chest upstairs; flagstones | cloak pegs, lantern |

A place's **Spot**:

| Spot | Where |
|---|---|
| Inside | On its furniture in the building; on a free spot of the ground floor for a kit without furniture. |
| Door | Before the door, side by side. |
| Front | Along the front, either side of the door. |
| Yard | In its yard, or behind it without one. |
| Field | On the nearest field's patches. |
| Square | On the square. |

Besides its rule's places, every building has a **Door** place before its door. The square has
its own: **Gather** round the well, **Read** at the notice board, **Sit** on the benches and
**Trade** at each stall. The stream has up to four **Fish** places along its banks, Role `Stream`.

## Kit

A **VG Kit** data asset: every field is on [Your own kit](kit.md).

## PCG nodes

### Village Points

**Village Points** outputs buildings, places, roads, walls, furniture and doors.
Each building point includes its footprint bounds. A place faces the direction
the occupant should face.

| Attribute | How to use it |
|---|---|
| `Kind`, `Role` | Select a point type or building role. |
| `Id` | Original ID for this point type. Existing graphs can keep using it. |
| `BuildingId` | Owning building ID, or −1 for points outside a building’s ownership. |
| `PlaceIndex` | Index in **Places**, or −1 when this point isn't a place. Refresh it after rebuilding. |

If **Doors** and **Places** are both enabled, a point with `Kind = Door` can
describe a threshold or an outside approach. Use **PlaceIndex** to distinguish
them in your [PCG graph](how-to.md#dress-the-village-with-pcg).

| Setting | Default | What it is |
|---|---|---|
| Village Tag | none | The village with this actor tag; none takes the nearest. |
| Buildings | on | A point per building. |
| Places | on | A point per place. |
| Roads | off | A point every **Road Step** along each road, its box the road's width. |
| Road Step | 400 | |
| Walls | off | A point on each ground-floor wall module of the buildings' outsides, Kind `Wall`, facing out, with an **Opening** attribute: `Plain`, `Window`, `WindowBox`, `Windows`, `Door`, `Arched` or `Doorway` (a door that opens). |
| Furniture | off | A point on each piece of furniture inside, Kind `Furniture`, its **Name** attribute the kit's name and **Id** its building's, its box the piece's: for what goes on a table, a shelf or a counter. |
| Doors | off | A point on each door's doorway, Kind `Door`, **Id** its building's, on the floor at its middle facing out. |
| Openings | none | Only walls with these openings; none takes them all. |
| Wall Out | 0 | Moves the wall points this far out and down onto the ground, for what grows at a wall's foot; 0 keeps them on the wall, for what climbs it. |
| Role | none | Only buildings and places of this role. |
| Place Kind | none | Only places of this kind. |

### Village Clearance

Drops the input points that are on a village's roads, buildings, square or fields.

| Setting | Default | What it is |
|---|---|---|
| Village Tag | none | As above. |
| Padding | 100 | How far points stay from what they're kept off. |
| Roads, Buildings, Square, Fields | on | What they're kept off. |
| Water | on | Off the stream's banks and the ponds. |
| Walls | on | Off the wall's line, its towers and gates. |

## Console commands

Each works on every village in the world, in the editor's Play and in a packaged development
build.

| Command | What it does |
|---|---|
| `Village.Seed <number>` | Builds the villages again from that seed. |
| `Village.Rebuild` | Builds them again, edits kept, and prints each one's buildings and places. |
| `Village.Roles` | Prints each village's buildings by role and places by kind, with how many are held. |
| `Village.Glints [0/1]` | Hides or shows every [VG Glint](#vg-glint), in play. With no number, it toggles. |
| `Village.Debug [0/1]` | Draws the buildings (cyan, pinned orange, with role and Id), places (green free, red held, with kind) and areas over the villages. With no number, it toggles. |
| `Village.Doors [0/1]` | Opens or shuts every door by hand, on the server. With no number, it says how many are open. |
| `Village.Inside` | Prints each held place, whether it's inside, on which storey, its building and who holds it, and how many held places are inside. |

The commands print on screen and in the Output Log, under **LogVillageGenerator**, as do the plugin's warnings.
