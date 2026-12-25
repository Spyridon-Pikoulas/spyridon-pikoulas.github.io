---
layout: guide
title: "Concepts · Procedural Village Generator"
nav: Concepts
order: 5
permalink: /docs/village-generator/concepts/
description: "How Procedural Village Generator's parts fit together: the village actor, its type, kit and seed, how a village is laid out, rings and roles, the outline and quarters, walls, the stream and the mill, rooms and doors, lights by the hour, places and areas, the ground and the Landscape, edits, baking, multiplayer and save."
---

# Concepts

How the parts fit together, and the words the other pages use. Read it once you have played the
[quickstart](quickstart.md) and want villages of your own.

## A village, its type, its kit and its seed

A **village** is one actor in your level, **VG Village**. It builds itself from three things:

- its **type** (a **VG Village Type** data asset): the rules. How big the village is, how many
  roads, how the houses change from the middle out, which buildings it has and where they go,
  its quarters, its walls and its stream, how many fields, how deep the woods;
- its **kit** (a **VG Kit** data asset): the meshes. Wall and roof styles, foundations, doors,
  floors, stairs, furniture, props, trees, grass, crops, the stream and its bridges, the walls and
  the decals for roads, the square and soil;
- its **seed**, a whole number that picks among everything the rules allow.

The same type, kit and seed build the same village every time, on every machine. A village with
no type or kit uses the plugin's: `DA_VG_Village` and the stylized kit `DA_VG_StylizedKit`. Splines
you draw for it, an outline, quarters and a stream, take the place of what the seed would draw
([below](#the-outline-and-quarters)).

The village rebuilds whenever it would look different: when you place it, move it, change a
setting or move a point of a spline it's drawn by in the editor, when a level opens, as play
begins, and when a seed or an edit changes during play. It is drawn with instanced meshes, a component per mesh, so a village of 50
buildings and their grass is a few hundred draw calls, not thousands of actors.

## How a village is laid out

The layout runs in stages, each with its own random stream from the seed, so changing one of the
type's settings changes that stage and leaves the others' choices alone.

1. **The outline.** The seed draws the village's shape, lopsided and narrower one way than
   another, so the square isn't in the middle of the houses and no two villages have the same
   footprint. The houses reach the type's **Radius** at most, less on some sides. With an
   [outline of your own](#the-outline-and-quarters), the village keeps inside yours instead.
2. **The roads.** Two to four roads leave the square. The two most nearly opposite run through it
   as the main road; the others end at the square or branch off the main road. Lanes loop between
   neighbouring roads. With [road splines of your own](how-to.md#lay-a-village-along-your-own-roads),
   the village follows yours instead.
3. **Quarters, walls and the stream.** The [quarters](#the-outline-and-quarters), the
   [wall's](#walls) line with its gates and towers, and the [stream's](#the-stream-and-the-mill)
   course, when the type or your splines have them.
4. **The houses.** Plots line both sides of every road, each house with its door to the road.
   Each plot falls in a **ring** by its distance out (see below), or its quarter's ring, which sets
   how likely it is to be built on, how big the house is and what it is built of.
5. **The roles.** Before the homes, each role the type names takes the plots where it belongs: the
   inn and the shop on the square, the church in the core, the smithy by a gate, the mill by the
   stream, farms at the edge. The plots no role takes become the type's **Default Role**, `Home`.
6. **Yards and fields.** Fenced yards with a bed of crops, a shed or a cart behind the houses
   outside the core; fields together on one side or a few, and a role that stands by the fields,
   such as the windmill.
7. **The square.** A well, a notice board, benches, a cart, a tree and market stalls with their
   wares, turned to keep the roads clear, and lamps round its edge.
8. **Bridges and nature.** A bridge or a ford where a road or path crosses the stream; a meadow
   with a pond where its ground is flattest; pine woods at the rim, with a hedge of trees between
   the groves; trees, bushes, rocks, grass and flowers on the open ground.
9. **The rooms.** Each house is furnished inside for its role ([rooms](#rooms)).
10. **What a game reads.** Every building's **places**, the **areas**, and the decals for the
    roads, the square and the soil.

## Rings

A type's **Rings** run from the square out, each to its **Reach**, a share of the radius. The
default has three:

| Ring | Reach | Its houses |
|---|---|---|
| Core | 0.44 | Close together, mostly two storeys, stone, brick and plaster below and plaster or ochre above, tile and slate roofs. |
| Middle | 0.82 | Further apart, 8 in 10 plots built on, a third of them two storeys, plaster, ochre, stone, brick and plank, some thatch. |
| Edge | 1.0 | Under half the plots built on, small and single storey, plank, stone and plaster under thatch, more of them L-shaped. |

A ring's lists of walls and roofs are picked from by seed; a name twice in a list is twice as
likely. Its **Hipped**, **Dormers** and **Porches** are how likely a house gets a roof hipped at
both ends, dormers on its front slope and a porch over its door, where the kit's roof style has
them. They are 0 in the default type, where only the manor has them.

## Roles

A **role** is what a building is for: `Inn`, `Church`, `Smithy`, `Bakery`, `Shop`, `Farm`, or any
name of yours. Each role rule says how many, **Where** they go, what **places** they have and what
furniture its rooms get, and may fix their size, storeys, walls and roof, or swap the modules for
a whole mesh or actor of yours (a **prefab**).

| Where | Which plots |
|---|---|
| Anywhere | Any. |
| Square | Facing the square. |
| Core | In the core ring. |
| Middle | In the middle ring. |
| Edge | In the outer ring. |
| Gate | By a main road where it leaves the village; inside a gate when the village is walled. |
| Quarter | In the quarter the rule's **Quarter** names. |
| Stream | On a plot by the stream: the mill. With no stream, none is built. |
| Fields | Out by a field, off the roads, its front to the field: the windmill. |

The church is the **Landmark** shape: a nave with a tower at its end, arched windows down its
sides, and a belfry under a spire when the kit has them. The manor's roof is hipped, with two
dormers and a porch over its door. The windmill is a **prefab**, the kit's whole windmill, its
sails turning.

## The outline and quarters

**Draw Outline**, a button in the village's **Details** under **Drawn**, spawns a closed spline
round the village, **Village Outline**, and sets the village's **Outline** to it. Its points are
read flat. The houses and fields keep inside it, the square stays at the village actor, and the
woods lie round it. The rings become shares of the outline's reach each way, in place of the type's
**Radius**, and the fields lie inside it, in its outer part, laid before the houses fill it. With no outline,
the seed draws one as before.

A **quarter** is a named part of the village: a `Market`, an `Old Town`, the `Farmsteads`. Each has:

- a **Ring**: its houses take that ring's density, sizes, walls and roofs, however far out they
  stand; -1 keeps each house's own ring;
- **Clear**: no houses in it, for a green, a fairground or a building of your own;
- its **Name**: a role whose **Where** is **Quarter** goes in the quarter its **Quarter** names,
  each building in it has it as its **Quarter**, and the quarter is an area, `Quarter:<Name>`.

Quarters come from the type's **Quarters**, each a slice of the outline between two yaws from the
main road's way and two shares of its reach, so they turn with each seed's roads. Splines you draw
with **Add Quarter** take the place of the type's. Where quarters overlap, the first listed wins.
The plugin's type has none.

{% include figure.html src="quarters.jpg" size="wide" alt="The demo's village from high above with Village.Debug on: each building boxed and named by its role and number, its places marked, and the areas' outlines over the ground, the three quarters' among them: the walled Old Town at the left, the market round the square, the farmsteads at the right." caption="`Village.Debug 1` draws the quarters as areas." %}

## Walls

A type's **Walls** names one of the kit's walls, `Palisade` or `Stone` in the stylized kit; none
leaves the village open. **Wall Around** says what it goes round:

| Wall Around | Its line |
|---|---|
| Village | **Wall Gap** (9 m) out from the outline, drawn or seeded. |
| Core | Just outside the core ring. |
| Quarter | Round the quarter **Wall Quarter** names, 2 m out from it. |

A gate stands wherever a road crosses the line, slid clear of the corners, its leaves open inward.
A tower stands at each turn of at least **Tower Turn** (25°), and between them no more than
**Tower Spacing** (40 m) apart, clear of the gates; the seed picks one of the kit's towers for the whole
wall. Runs of wall fill each side between them, with a pier at each corner without a tower. Where the stream
crosses it, the wall stops on a pier either side of its banks.

Houses, yards, fields and trees keep off the wall, and no field lies inside a walled core or
quarter. With walls, a role by the **Gate** stands just inside a gate. The ground inside is an
area, `Walled`.

## The stream and the mill

A type's **Streams** (0 or 1) lays a stream from a spring by the woods across the village and out
at its far side, clear of the square, bending by **Stream Bend**. **Draw Stream** draws your own
instead: a spline, **Village Stream**, from its spring down. Either way its water follows the
ground along it, smoothed. The plugin's type has none, and a kit without **Stream** and **Stream
Water** lays none.

Where a road crosses the stream it gets a bridge: stone for a main road, planks for a lane, and a
ford for a path, or the nearest of them the kit has. Houses, yards, fields and trees keep off its
banks, the kit's **Stream Banks** either side of its middle (3.6 m in the stylized kit). The stream
doesn't cut the navmesh, so villagers walk across it. Its banks are an area, `Stream`, with up to
four `Fish` places along them.

The plugin's type has a `Mill` whose **Where** is **Stream**. Its race goes along the ground-floor
wall nearest the water, that wall's window walled up, with the wheel turning in it. A leat from the
stream a little upstream feeds the race's head, and another takes its tail back down. The mill
takes the first plot where both leats can be laid, then any plot by the stream. With no stream,
there's no mill.

{% include figure.html src="stream.jpg" size="wide" alt="The watermill on the stream's bank, its wheel turning in the race, and the leats running from the stream to the race and back." caption="The stream and the watermill." %}

The mill's wheel and the windmill's sails turn in the editor and in play: the kit's **Turning**
parts ([Your own kit](kit.md#what-turns)).

## Places

A **place** is a spot your game sends someone to, with the way to face there. Each has a **Kind**:

| Kind | What it is | Where the default type puts them |
|---|---|---|
| Sleep | A bed or a floor position if the bed could not fit | Two in each home, upstairs when there is an upper storey. Six in the inn’s rooms and three in the manor. The bakery, shop and farms have their own. |
| Work | A workplace | The smithy's anvil and front, the bakery's oven and kneading table, the inn's bar, the church's altar, the mill's millstones and yard, the windmill's door, a home's yard, a farm's field and yard. |
| Sit | A seat | Before each home's door, the inn's tables, the church's pews, the square's benches. |
| Trade | A counter | The inn's bar, the shop's counter, the bakery's, smithy's and mill's doors, each market stall. |
| Read | A board or a book | The square's notice board, the church's lectern, one in the manor. |
| Gather | Somewhere to stand together | Round the well, before the church and the manor. |
| Door | A building's door, outside it | One per building. |
| Fish | Somewhere to fish | The end of each pond's dock, and up to four along the stream's banks. |
| Use | Furniture with no seat, to stand at | None in the default type; a kit's furniture can give them. |

A place belongs to a building (its **Building** is that building's Id, its **Role** the
building's role) or to the square (Building `-1`, Role `Square`), or to the stream (Building `-1`, Role `Stream`). Kinds are names, so a role rule
of yours can give places any kind you like, such as `Pray` or `Guard`.

A place is **claimed** by an actor with **Claim Place**, **Get Home** or **Get Work Spot**, and
stays theirs until released, so two NPCs don't get the same bed. Claims are not saved and not
replicated: make them on the server, where your NPCs think.

A claim outlasts a rebuild (an edit, a new seed, **Apply Save Data**) while its place still stands:
the same place of the same building, wherever the building now is, or for a place of the square
one of its kind within a metre of where it was. Its **Index** may change, so ask again with **Get
Home**, **Get Work Spot** or **Get Claimed Places**. Otherwise the claim is dropped and **On Claim
Lost** fires for it: a new seed loses the claims on every building but the pinned ones, as does a
building removed or laid out anew, and **Clear** loses them all.

**Inside** and **Storey** tell you where a place is. You might find a Sit on a
chair or pew and a Work at the anvil. For a furnished bed, walk to
**Approach** beside the bed and use **Transform** for the sleeping pose.
If the bed couldn’t fit, both points can coincide on the floor.
[See the two-resident example](residents.md#check-a-different-layout).

## Rooms

Every storey of a house is one room. Its ground floor is boards, or flagstones for a role that asks
for them (the smithy, the bakery, the church); stairs climb along a wall to each storey above. Each
role's rooms are furnished in this order:

1. **What gives its places.** A rule's place inside comes with its furniture: a Sleep with a bed, a
   Sit with a table and its chairs or benches, a smithy's Work with the anvil. The rule's
   **Furniture** names which; none takes the kit's first that gives that kind.
2. **Its furnishings.** The role's **Furnishings** add what gives no place, such as a hearth, a
   dresser, a rug or barrels, each with a count and a storey.
3. **Its wall dressing.** Shelves, racks, pegs and pictures on the bare walls, up to about half of
   them.

Each piece goes into the first free spot of its kind in seed order: a wall, a corner, the middle of
the floor, the hearth under the chimney. A table goes first, so the beds don't take its floor.
Nothing stands in the door's swing, before a window (a tall piece), on the stairs or at their foot,
and a way stays clear from the door to every place. A place that fits nowhere goes on a free spot
of the floor, so a role always has its places.

The rooms come from the building's seed and its **Interior Seed**, so a pinned building keeps its
rooms, and **Refurnish Building** lays them again with the house as it is. A kit without furniture,
or a type with **Interiors** off, builds closed houses with shut doors, their inside places on free
spots of the ground floor.

## Doors

Each house has one door, its front door, known by the building's Id. With **Auto Doors** on (the
default) a door opens on the server as a pawn comes within **Door Reach** and shuts a couple of
seconds after the last has gone. A door opened with **Open Door** or **Toggle Door** stays open
until you shut it. A door shut by hand stays shut for whoever stood at it until they step away.

With **Collision** on, a shut door blocks pawns. Dynamic navigation reserves the space
the panel occupies when fully open, even while the door is shut. That lets a path run
through the doorway and around the open panel without rebuilding as it swings.

A few lights, the village's **Interior Lights**, follow the player's view to the fires and lanterns
inside nearest it, so the room you walk into is lit, for the cost of those few lights.

## Lights by the hour

A village has an **Hour**, 12 by default, that your game sets from its clock with **Set Hour**.
Between **Dusk Hour** (19) and **Dawn Hour** (6) it is night, coming on and going off over
**Twilight** (an hour); **Get Night** says how far, from 0 by day to 1 at night. As it falls:

- the windows glow: the kit's **Window Glow** material is lit up and tinted warm, and its **Inside
  Pane** darkens toward a night blue;
- the lamps along the roads and round the square light: the **Interior Lights** go to the lamps'
  `Light` sockets as well as the fires and lanterns inside, the nearest to the view first.

By day the materials are the kit's own and only the fires and lanterns are lit. The hour changes
nothing else: nothing is rebuilt, and the sky and the sun are your level's.

## Areas

An **area** is a named part of the village and its surroundings, a circle, a ring, a box or a
polygon:

| Name | Kind | Shape |
|---|---|---|
| `Village` | Village | A circle round the houses; with a drawn outline, the outline 8 m out. |
| `Core` | Core | A circle round the core ring. |
| `Square` | Square | The square's circle. |
| `Field 1`, `Field 2`... | Field | Each field's box. |
| `Meadow` | Meadow | A ring from the middle ring's edge out to the woods. |
| `Woods 1`, `Woods 2`... | Woods | Circles along each grove of the woods. |
| `Pond 1`, `Pond 2` | Pond | Each pond's box, its bank included. |
| `Quarter:Market`... | Quarter | Each quarter's polygon, named for the quarter. |
| `Walled` | Walled | The wall's line, round what it encloses. |
| `Stream` | Stream | The stream's banks, along its length. |

Every node that takes an area takes its name or its kind: `Field` means any field, `Field 2` only
that one. Areas overlap: the square is in the core, which is in the village.

## The ground

As it builds, the village reads the ground under it: everything that blocks **World Static**
(its **Ground Type**), every 2 m (its **Ground Step**), out to its type's **Extent**. A landscape,
static meshes and slopes all work. Villages and what they bake are left out, so two villages
don't build on each other.

Each house stands level on a foundation that reaches down to the ground. Where the ground falls
across a plot by more than the kit's **Foundation Depth** allows (1.55 m for the stylized kit),
the plot stays empty. Roads, the square's decals, props and grass follow the ground.

Where nothing is under it, the village builds at its own height. Give it a floor or a landscape
before you place it.

### A Landscape under it

With **Level Landscape** ticked, in the editor, the village shapes the Landscape under it as it
builds, on that Landscape's first edit layer:

- the ground under each building goes to 30 cm below its floor, a metre round it kept level, and
  eases back to the ground round it over **Level Falloff** (4 m);
- the ground across the roads follows the road's line, so a road doesn't tip sideways;
- its yards, its square and its roads are painted with the paint layers **Yard Layer**, **Square
  Layer** and **Road Layer** name, a yard round each building out to **Yard Depth** (4 m). The
  square is painted, not levelled.

Before each build it puts the ground back, and it lays out on the ground as it was, so levelling
doesn't change the village. Untick it, clear the village or delete it, and the ground is as before;
so it is when the village has no buildings or no Landscape under its middle. A layer the Landscape hasn't got isn't painted, and a
Landscape without paint layers is only levelled.

In play the village doesn't level: it reads the ground as it was, to lay out the same village,
and sets its props, crops and walls on the ground as you saved it.

## Spaces

| Value | Coordinate system |
|---|---|
| **Places**, including **Transform** and **Approach** | World |
| **Areas** and **Laid Roads** | World |
| **Buildings** stored on the village | Local to the village actor |
| **Get Building Transform** and **Get Building Entrance** results | World |

For a walking destination use the entrance’s **Approach** directly. Applying the
village actor’s transform again will offset the point on a moved or rotated village.

## Edits

A **pin** keeps a particular building and its location when you change the seed.
Moving a building pins it. Removing a building reserves the empty ground. A rebuild
can change the surrounding plots while honouring those decisions.

The village stores these edits in **Pinned** and **Cleared**. **Clear Edits**
removes them. [Make Save Data and Apply Save Data](how-to.md#save-a-village-and-its-edits)
carry those lists, the seed and the open doors between sessions.

## Baking

**Bake To Actors** turns a village into plain actors in the level: an actor per building and one
per 64 m cell for everything else, each holding instanced meshes, in an Outliner folder named
after the village. World Partition streams them like any actor, and you can move, delete or add
to them by hand. The village stays, not drawn, so its places and areas still answer your game.
**Unbake** deletes the baked actors and draws the village again.

The stream's lengths bake to one actor, `<village>_Stream`, and what turns to another,
`<village>_Turning`. The village keeps them turning, so leave it in the level.

## Multiplayer

The type, the seed, the edits and the open doors replicate. Each machine builds the village itself from them, so a client
gets the same village and the same rooms as the server without any of its meshes being sent. Doors
open on the server; each machine swings its own leaves. Spawn rules run on
the server only, and their actors replicate as your actors do.

The splines a village is drawn by are actors of the level, so every machine has them. Its **Hour**
doesn't replicate: set it on each machine, from the clock your game shares. A dedicated server
draws no night.

## In the editor and in play

In the editor, a village builds as you change it, and a moment after you stop moving a point of a
spline it's drawn by or its roads (untick **Build in Editor** to stop that, and click **Generate**
when you want it). In play, it builds again as play begins. With **Async**
ticked, a village built in play lays out on a background thread and calls **On Generated** when
it's ready; reading the ground stays on the game thread.
