---
layout: guide
title: "Your own kit · Procedural Village Generator"
nav: Your own kit
order: 7
permalink: /docs/village-generator/kit/
description: "Using your own modular walls, roofs, doors, furniture, props and foliage in Procedural Village Generator: the kit data asset, its grid, each piece's pivot, floors, stairs and doors, furniture and its sockets, hips, dormers and porches, the stream and its bridges, town walls, what turns, the night's materials, the props and crops, the ground decals, and how Data Validation checks it."
---

# Your own kit

The village's look comes from a **kit**, a **VG Kit** data asset listing its meshes. The stylized
kit is the default; point a village at a kit of yours to build the same layouts from your art.

## Start from the stylized kit

1. In the Content Browser, under **Plugins > Procedural Village Generator > Kit**, right-click
   `DA_VG_StylizedKit` and pick **Duplicate**. Move the copy into your own folder.
2. Try a single replacement first. In the copy, open **Wall Styles** and find
   **Stone**. Change **Plain** to a 200 cm wide, 280 cm high wall. Its pivot
   should be at the bottom centre, with local +X facing outside.
3. Set **Kit** on your village to the copy and click **Generate**. Find a stone
   house. Check how the new wall meets a window piece and a corner. If the
   seams line up, replace the other pieces in that style.
4. Save the kit and [validate the assets](#checking-a-kit). Keep the original kit
   assigned to a second test village with the same seed for a direct comparison.

{% include figure.html src="kit.png" alt="The stylized kit open: Grid with Module 200, Storey 280, Wall Thickness 20, Roof Pitch 40, three Spans, Foundation Depth 155, Door Height 215, Belfry Height 320 and Chimney Height 354; Walls with five Wall Styles, the first, Stone, open: its Plain, Window, Window Box, Windows, Arched, Door, Corner and Corner In meshes, Gables for each span, Chimney and Belfry." caption="The stylized kit, its Stone wall style open." %}

The village type names wall and roof styles by **Name** (`Stone`, `Plaster`, `Thatch`...). Keep
the names the type uses, or change the type's rings and roles to your styles' names.

## Carve a wall in Blender

[Download the editable stone wall](/docs/village-generator/VillageStone.zip) (ZIP, 106 KB).
The file includes the wall, a raised flower and a collision box. The two
meshes already have the scale, names and pivot the kit needs. The enclosed
README lists the FBX settings for Blender 5.3 and Unreal Engine 5.6.1.

1. Open `VillageStone.blend`. With the pointer over the wall, press <kbd>Tab</kbd>.
   The petals and centre are selected. Press <kbd>S</kbd>, <kbd>Y</kbd>, type
   `0.8` and press <kbd>Enter</kbd> to narrow the flower. To turn the petals diagonally as shown below,
   press <kbd>R</kbd>, <kbd>X</kbd>, type `45` and press <kbd>Enter</kbd>.
   Press <kbd>Tab</kbd> again.
2. Export `SM_Stone_Rose.fbx` following the README. Leave **Selected Objects**
   off so the collision box goes with it.
3. Import the FBX into your project with **Build Nanite**, **Import Materials**
   and **Import Textures** off. Set the first material slot to `MI_Town_Static` from the plugin’s
   **Kit** → **Materials** folder. Save the mesh.
4. In [your copy of the kit](#start-from-the-stylized-kit), set **Wall Styles** → **Stone** → **Plain** to
   `SM_Stone_Rose` and save. This changes every plain stone panel using that kit.
5. On the [quickstart village](quickstart.md), set **Type** to
   `DA_VG_StoneAndSlate`, **Seed** to `42` and **Kit** to your copy. Click
   **Generate**. Look for the flower beside a shuttered window. Click
   **Generate** again to check that the pattern stays in place.

{% include figure.html src="stone-rose.png" alt="Two stone panels with raised four-petal flowers flank a red-shuttered window. The left panel meets the corner of the house." caption="The window and corner still use the original meshes. In Play, walk into the wall to check collision." %}

The example has 680 triangles and one level of detail. The original panel
has 320 triangles at full detail. For a large village, add simpler versions
for distant views.

## The grid

Every piece sits on one grid, which the kit's **Grid** fields describe:

| Field | Stylized kit | What it is |
|---|---|---|
| Module | 200 cm | A wall module's width. |
| Storey | 280 cm | A storey's height, floor to floor. |
| Wall Thickness | 20 cm | |
| Roof Pitch | 40° | |
| Spans | 400, 600, 800 cm | The building widths the gables and roofs come in, each a whole number of modules. |
| Foundation Depth | 155 cm | How far a foundation reaches below the floor: the most the ground may fall under a building. |
| Door Height | 215 cm | For the canopy over a door. |
| Belfry Height | 320 cm | The church tower's top storey, the belfry. |
| Chimney Height | 354 cm | How high a chimney stands from its pivot, to clear the ridge. |

If your modules are 300 cm wide, set **Module** to 300 and **Spans** to multiples of 300.

## Walls

A **wall style** is a set of modules of one material: stone, plaster, timber. Each is one module
wide, stands on its storey's floor with its pivot at the middle of its bottom edge on the
building's outline, and faces out along +X.

| Piece | Needed | What it is |
|---|---|---|
| Plain | yes | A wall with no opening. |
| Window | yes | A wall with a window. |
| Window Box | | A window with a flower box. Window when empty. |
| Windows | | Two narrow windows. Window when empty. |
| Arched | | A tall round-headed window, the church's. Window when empty. |
| Door | yes | A wall with a shut door, for a house one doesn't go into. |
| Doorway | | The door's frame, open, for a house one goes into: the kit's **Doors** hang in it. Without it, the style's houses stay shut. |
| Corner | yes | An outer corner, its pivot at the outlines' corner, filling the (+X, +Y) quarter. |
| Corner In | | An inner corner for L and T houses, standing where the walls meet round the open (+X, −Y) quarter. Without it on every style, no L or T houses are built. |
| Gables | yes, one per span | The end wall's triangle under the roof, on the top storey, facing +X as a wall does. |
| Chimney | | On most houses, up through the roof by a gable. |
| Belfry | | The church tower's top storey, its pivot at its middle on its floor. With a roof style's Spire, the tower ends in a belfry and spire; without, it's roofed as a house. |

Foundations go under every wall: **Foundation** under a wall module and **Foundation Corner**
under a corner, both needed, reaching **Foundation Depth** down. **Floor** is a module-square
floor, its top at the storey's floor; without it, the ground shows inside.

## Doors, floors and stairs

A house one goes into needs, besides a style's **Doorway**, the kit's **Interiors** fields:

| Field | Needed | What it is |
|---|---|---|
| Doors | yes | Door leaves, each pivoted on its hinge on the floor, running along +Y shut and turning +90° into the house. A role's **Door** picks one. |
| Leaf Hinge | | Where a leaf's hinge is in a Doorway's frame: -19.5, -57, 0 in the stylized kit. |
| Stoops | | Before a door, on its wall's pivot: a landing and steps down, the first with one step, the next two, and so on, each **Stoop Rise** (18 cm) lower. Where the ground falls further, flights of the last run on down, each from the foot of the one above. |
| Flag Floor | | **Floor**'s flagstone twin, for a role with **Flag Floor** ticked. None takes Floor. |
| Upper Floor | | An upper storey's floor, boards on joists seen from below. None takes Floor. |
| Upper Floor Half | | Upper Floor's half, from X 0 to half a module, beside a stairwell. |
| Stairs | | A flight up one storey, two modules along a wall at -X, its pivot their middle, rising toward +Y onto the module beyond, with its rail round the well above. Without it, only the ground storey is furnished. |
| Furniture | yes | What rooms are laid with ([below](#furniture)). |
| Interior Distance | | How far furniture is drawn: 4000 cm. |

Without **Floor**, **Doors** or **Furniture**, every house is built shut, its door the style's
**Door** wall.

## Furniture

Each entry of the kit's **Furniture** is a piece that rooms are laid with:

| Field | What it is |
|---|---|
| Name | What a role's rules call it: `Bed`, `Hearth`, `Anvil`... |
| Parts | Its meshes, each with a **Mesh** and a **Transform** in the piece's frame: a table and its benches are one piece. |
| Stand | Where it may stand (below). |
| Size | Its floor with the room to use it, in cm: X out from the wall (or across), Y along it, round its pivot along Y and from its back (a wall piece's pivot) or middle (a middle piece's) along X. |
| Tall | Reaches up a wall: never before or beside a window. |
| Storey | Which storey it goes on when a rule doesn't say: **Ground**, **Upper** or **Any**. |
| Blocks | With village **Collision** on, solid furniture blocks pawns and navigation. Characters can’t automatically step up onto it. Leave off for rugs. **Hung** pieces ignore this setting. |
| Needs Chimney | An open fire: only under a chimney. |

A piece's back is to -X. Its **Stand**:

| Stand | Where |
|---|---|
| Wall | Its back to a wall, its pivot on the wall's inside face. |
| Corner | Its back to a wall, its side to the next. |
| Middle | Free on the floor, a walkway from the walls; its pivot at its middle. |
| Hearth | On a gable wall under the chimney; on a gable wall's middle when the house has none. |
| Hung | On a wall above the floor (a shelf, a rack, a picture), keeping only its own span of wall. |
| Rows | In two rows across the room, facing its -Y end: pews. |
| End | On the middle of the room's -Y end wall: an altar. |

Its places are its meshes' sockets, each turned the way one faces there: `Sleep` on a bed, `Seat`
or `Seat_1`, `Seat_2`... (Sit), `Work`, `Trade`, `Read`, and `Use` where one stands at what has
no seat. A `Light` socket is where the village's interior lights may go: by a fire or a lantern.

The stylized kit's furniture, by name:

| Stand | Pieces |
|---|---|
| Wall | `Bed`, `ToolRack`, `Bar`, `KegRack`, `Shelf`, `Dresser`, `Chest`, `ShopCounter`, `WaresShelf`, `BarStock`, `BreadRack`, `PeelRack`, `Washstand` |
| Corner | `Crates`, `QuenchTub`, `Barrel`, `CandleStand`, `CoalBin`, `Buckets`, `Baskets`, `GrainSacks`, `FlourSacks`, `EggBasket` |
| Middle | `Table` (a long table and two benches), `RoundTable` (a round table and two chairs), `Anvil`, `Rug`, `KneadingTable`, `Lectern`, `Millstones` |
| Hearth | `Hearth`, `Forge`, `Oven` |
| Hung | `WallShelf`, `PlateRack`, `CloakPegs`, `HerbPegs`, `PanRail`, `Picture`, `Tapestry`, `Lantern` |
| Rows | `Pew` |
| End | `Altar` |

To add a piece of yours, add an entry with its **Name**, **Parts**, **Stand** and **Size**, give its
mesh the sockets of the places it gives and simple collision, and name it in a role's
**Furnishings** or a place's **Furniture**.

## Roofs

Match the span and pitch across straight runs and junctions. For example, with
a 200 cm module and 600 cm span, a junction covers a three-by-three module
square. Test the joins from above, then check the eaves from the street.
The L piece turns the ridge. The T piece keeps it running through the junction
and connects a wing on one side.

{% include figure.html src="roof-l.jpg" alt="Tile roof at the corner of an L-shaped house." caption="The tile courses turn with the L. The valley runs from the inner corner to the ridge." %}

{% include figure.html src="roof-t.jpg" alt="Slate roof at the junction between a main roof and its side wing." caption="The side wing of the T meets a continuous ridge. Check the two valleys against the adjoining modules." %}


A **roof style** has its pieces once per span, in the order of **Spans**, each with its pivot on
the ridge's line at the eaves' top:

| Piece | Needed | What it is |
|---|---|---|
| Roof | yes, per span | One module of roof along Y. |
| Roof End | yes, per span | The overhang past a gable, out toward +Y. |
| Roof L | for L houses | The span-square where the ridge turns, its ridges leaving toward −Y and +X. |
| Roof T | for T houses | The square where a wing's ridge (+X) meets the body's (along Y). |
| Canopy | | Over a door, its pivot at the wall's face. |
| Spire | | Over a wall style's Belfry, its pivot at the middle of the belfry's top. |
| Hip Roof | for hips, per span | Ends a ridge in a hip, pivoted as Roof End: the ridge stops half a span back toward −Y, where the Roof lengths butt on. |
| Dormer | | On a Roof length's +X slope, its pivot **Dormer In** (50 cm) back from the eave wall's outer face and up on the slope there. |
| Dormer Span | | The least span a dormer goes on: 600 cm. |
| Porch | | Before a door with a storey or a gable over it, in place of the canopy, its pivot the door wall's, its posts clear of the stoop. |

**Thickness** is the roof slab's, for where a chimney meets it.

A house is hipped only as a plain rectangle, when its roof style has a Hip Roof for its span; its
dormers keep clear of the chimney and the hips. Without these pieces a house gets gables, no
dormers and perhaps a canopy, as before.

L and T houses are built only when every wall style has a Corner In and every roof style a Roof L
and a Roof T for every span. Leave them out and every house is a plain rectangle.

## Props, trees and grass

**Props** maps each kind of thing to a list of meshes, picked from by seed. A kind with no meshes
isn't placed.

| Kind | Where it goes |
|---|---|
| Well, Notice Board, Bench, Planter, Cart, Sack | On the square. Bench, Planter, Cart and Sack in yards and along fronts too. |
| Stall, Ware | Market stalls round the square, and wares beside them. |
| Lamp | Along the main roads and round the square. A `Light` socket (the village's **Lamp Socket**) is where it's lit at night. |
| Signpost | Where roads meet. |
| Fence, Shed | Round and in the yards. |
| Bush, Rock, Tree | On open ground and by houses. |
| Pine | The woods at the rim. |
| Grass, Flower | Tufts on open ground, drawn out to **Grass Distance** (6000 cm), without shadows or collision. |
| Pond Bank, Water | A pond's bank and its water's surface, both pivoted on the water's middle. Without both, no ponds. |
| Reeds, Lily Pads | Round a pond's edge and on its water. |
| Dock | Out over a pond along +X from its pivot on the bank, its end a `Fish` place. |

Each prop's pivot is at its foot, on the ground.

**Crops** are named (`Wheat`, `Corn`, `Cabbage`, `Pumpkin`): each has a **Patch**, a field's
square, and a **Bed**, a yard's bed, both pivoted on the ground at their middle. The type's
**Crops** list picks among them by name.

## Water: the stream, its bridges and the mill

A stream is drawn as spline meshes, bent along its line. Without **Stream** and **Stream Water**,
the village lays no stream.

| Field | What it is |
|---|---|
| Stream | A length of bed and banks along +X from 0, both ends alike. It collides; it doesn't change the navigation. |
| Stream Water | Its water, apart so it takes the water's material. No collision. |
| Stream Spring, Stream Spring Water | The length that ends the stream at +X where it rises. None, and it just runs out. |
| Stream Length | How long a length is: 400 cm. |
| Stream Banks | How far its banks reach either side of its middle, kept clear of houses, fields and trees: 360 cm. |
| Ford, Plank Bridge, Stone Bridge | Across the stream where a path, a lane or a main road crosses it, +X the way over, the pivot on the ground at the stream's middle. A missing one takes the nearest the kit has. |
| Mill Race | Along a mill's wall facing the stream, pivoted as a wall module, its wheel a [turning part](#what-turns) on its socket. Without it, a mill stands by the stream with no race or leats. |

## Town walls

A kit's **Defences** are the walls a type's **Walls** names. Each piece is laid as a wall module:
along Y round its pivot, its middle on the wall's line, its outside +X.

| Field | What it is |
|---|---|
| Name | What a type's **Walls** calls it: `Palisade`, `Stone`. |
| Run | A run of wall, stretched a little to fit its side. Needed. |
| Pier | Where the runs turn, and either side of the stream. |
| Towers | Picked from by seed, one for the whole village. |
| Gates | Across a road, the road along X under it; its width is the gap left in the wall. The same index as the tower when there are as many. |
| Gate Leaf | Hung at a gate's `Hinge_1` socket shut across the road, and turned at `Hinge_2`; the village sets them open, inward. |

The stylized kit's `Palisade` has a timber watchtower and gate; its `Stone` has towers and gates
roofed in tile or in slate.

## What turns

Each entry of the kit's **Turning** puts a **Part** on every **Host** mesh the village draws, at
the host's **Socket**, turning about the socket's X at **Rate** degrees a second, in the editor and
in play. The stylized kit's mill race turns its wheel (20) at `Wheel`, and its windmill its sails
(12) at `Sails`.

## Night

**Window Glow** is the material on the windows' panes and the lanterns: at night the village gives
it its **Glow Parameter** from **Glow Day Night** (0 by day to 1.6), its **Tint Parameter**
**Night Tint**, and its **Tint Amount Parameter** how far into the night it is. **Inside Pane**,
the day seen from a room, is turned down by **Pane Day Night** (2 to 0.15) and tinted toward **Night
Pane Tint**. A kit without them doesn't light its windows; the lamps light all the same.

## The ground's decals

**Road Decal**, **Square Decal** and **Soil Decal** are deferred decal materials laid on the
ground for the roads, the square and the fields' and beds' soil. The village's own meshes don't
receive them, only your ground.

## Collision

Buildings and the larger props get collision from their meshes, so give your meshes simple
collision. Crops, grass, flowers, bushes, wares, sacks and planters get none.

## Checking a kit

Save the kit or right-click it and choose **Asset Actions > Validate Assets**.
Check the style and span named in each message.

- Use a unique name for each wall style and for each roof style. Remove duplicate
  spans and keep the remaining widths in whole multiples of **Module**.
- A missing piece may affect only one width. For example, check the 800 cm
  entry if the message names a Slate roof end at that span.
- Check **Doorway** and the stoops for entrances, the name and run for each
  defence, and the host, part and socket for each **Turning** entry.

Validate the village too. Its type can request furniture the kit does not contain.
Those pieces will be absent when the room is built.
