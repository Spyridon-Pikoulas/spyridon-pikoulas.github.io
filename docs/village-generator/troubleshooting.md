---
layout: guide
title: "Troubleshooting · Procedural Village Generator"
nav: Troubleshooting
order: 9
permalink: /docs/village-generator/troubleshooting/
description: "Fixes for Procedural Village Generator: a village that doesn't appear, floats or sinks, empty plots, missing buildings, no L-shaped houses, doors that don't open, empty or dark rooms, villagers that stay outside, ponds, streams and mills, a drawn outline, walls, a levelled Landscape, windows at night, a different village in the game, your own kit, spawned actors, places and packaging."
---

# Troubleshooting

Each problem as you'd notice it, its usual causes, and the fix. Start with the village's own view
of itself: in Play, open the console (<kbd>&#96;</kbd>) and type `Village.Debug 1` to see its
buildings, places and areas, and `Village.Roles` for what it has.

## The plugin isn't in the Plugins window

Search for `Village`: it's listed as **Procedural Village Generator**. If it isn't there, it isn't
installed to this engine version: it supports 5.6, 5.7 and 5.8 ([Install](install.md)).

## Nothing appears when I place the village

- **Build in Editor is off.** Tick it, or click **Generate** in the village's **Details**.
- **No type or kit.** If you set **Type** or **Kit** to an asset that's since been deleted, the
  village has nothing to build from, and the Output Log says "has no village type or kit to build
  from". Clear the field to use the plugin's.
- **You're inside it.** A village is 200 m across. Press <kbd>F</kbd> with it selected to frame it.

## The village floats, sinks or stands on nothing

The village reads the ground under it as it builds: everything that blocks its **Ground Type**
(World Static).

- **The ground came after the village.** Click **Generate** on the village once your landscape
  or floor is there.
- **No ground under part of it.** Where nothing is under it, it builds at its own height. The
  default village with its woods covers 240 m square; give it ground that size, or lower the
  type's **Extent**.
- **The ground doesn't block World Static.** A landscape or mesh with its collision off, or on
  another object type, isn't seen. Turn its collision on, or set the village's **Ground Type**
  to its type.
- **A roof or bridge of yours above it.** The village reads the highest thing it hits. Move it
  out of the way while building, then [bake](how-to.md#bake-a-village-to-actors) or move it back.

## Some plots are empty, or the village is small on my landscape

A house stands level on a foundation, and the kit's **Foundation Depth** (1.55 m) is as far as a
foundation reaches. Where the ground falls more than that across a plot, the plot stays empty.
On a hillside, place the village on the flatter part, try other seeds, or use a kit with deeper
foundations.

The edge ring builds on under half its plots by design (its **Density**, 0.45), for a village that
thins out into the fields.

## A building I expected isn't there

- **No room for it.** Each role is placed where it belongs (the inn on the square, the smithy by a
  gate). If no free plot there fits it, that seed has none; `Village.Roles` lists what a seed has.
  Try another seed, make the role's **Where** **Anywhere**, or give it fewer **Modules**.
- **In a quarter the village hasn't.** A role whose **Where** is **Quarter** is built only in the
  quarter its **Quarter** names. Check the name against the quarters, drawn or the type's.
- **Removed.** A building you removed stays removed through every rebuild. **Clear Edits** brings
  it back.

## There are no L- or T-shaped houses

They're built only when every wall style of the kit has a **Corner In** and every roof style a
**Roof L** and **Roof T** for every span. The stylized kit has them; check yours ([Your own
kit](kit.md#roofs)).

## A road texture shows up on a character

The village uses decals to mark the ground. If a custom character changes colour
when stepping onto a road, turn off **Receives Decals** on the character mesh
and any separate clothing meshes. The demo characters already have this setting.

## A villager heads for the wrong entrance

- Use **Get Building Entrance** with an ID from the current layout. After a rebuild,
  find the building again and query a fresh entrance.
- Send the pawn to **Approach** in world space. If the error changes when you rotate
  the village, look for a second transform being applied to that point.
- Check the navmesh at the door with <kbd>P</kbd>. [Dynamic navigation](how-to.md#walk-villagers-in-and-out-of-their-houses)
  allows it to follow a village that changes in play.
- If the pawn reaches a wall where a door should be, check whether you have a
  closed shell or prefab. An entrance marker alone cannot open a building.

## A door doesn't open, or a house is shut

- **The kit has no interiors.** A house one goes into needs the kit's **Floor**, **Doors** and
  **Furniture**, and a **Doorway** on its wall style; without them it's built shut.
  Data Validation on the kit names what's missing.
- **The type's Interiors is off.** Tick it.
- **A prefab building.** A role's **Prefab Mesh** or **Prefab Class** is yours, doors and all.
- **Called on a client.** **Open Door**, **Close Door** and **Toggle Door** work on the server only;
  a client's call logs why. Call them through your player controller's Server RPC
  ([how](how-to.md#open-and-shut-doors)).
- **Auto Doors is off**, so a door opens only when you open it.

## A room is empty, or furniture I named isn't in it

- **The kit hasn't the piece.** A role's furnishings name the kit's furniture by **Name**. Data
  Validation on the village names the names its kit hasn't.
- **No room for it.** A piece that fits no free spot of its kind is left out: a small house has room
  for less. A place's own furniture goes first, so a home that's all beds and table has no room
  for a dresser. Give the role more **Modules** or a wider **Span**, or fewer furnishings.
- **Upper on a house of one storey.** A piece for the **Upper** storey goes on the ground floor of
  a house whose stairs reach none.

## A room is dark inside

The village lights the fires and lanterns nearest the view, **Interior Lights** of them (8). In a
street of many houses, raise it, or the **Interior Light Radius** or **Intensity**. A role with no
hearth and no lantern in its wall dressing has nothing to light: add a `Lantern` to its **Wall
Dressing**. Your level's own exposure and Lumen settings count for as much: with Lumen, the open
door and the windows let the day in.

## Villagers stay outside

- **The path stops on the top step.** Press <kbd>P</kbd> in the viewport. If the green
  navigation mesh stops at an open doorway, try a finer **Cell Size** and rebuild.
  Smaller cells can take longer to build. Keep the agent radius large enough for the pawn.
  In the demo, the runtime Recast mesh uses a **Cell Size** of 12 cm, a **Cell Height**
  of 5 cm and **Max Simplification Error** of 0.6. A demo villager’s capsule has a
  31 cm radius and a 96 cm half-height.
- **The whole street is missing.** Cover it with a **Nav Mesh Bounds Volume**.
  Use **Dynamic** runtime generation if the village changes during play.
- **The path ends outside.** **Get Building Entrance** returns a point on the street.
  For a bed, walk to its **Approach**. Its **Transform** is on the mattress.
- **The door stays closed.** Enable **Auto Doors** or have the game open it.
- **The villager catches on the open panel.** Use **Dynamic** navigation with village
  **Collision** on. In 1.2.2 the green path should [pass around the panel](concepts.md#doors).

## There's no pond, stream, bridge or mill

- **No pond.** The type's **Ponds** lays them in the meadow, where the ground under a pond's bank
  rises or falls less than about 35 cm. On a steep meadow a seed has fewer, or none: try another
  seed or flatter ground. A kit needs its **Pond Bank** and **Water** props.
- **No stream.** The plugin's type has **Streams** `0`. Set it to `1` in a type of yours, or click
  **Draw Stream** on the village ([how](how-to.md#lay-a-stream-or-keep-one-out)). A kit without
  **Stream** and **Stream Water** lays none.
- **No bridge.** A crossing goes only where a road or path crosses the stream, and only when the
  kit has a **Ford**, **Plank Bridge** or **Stone Bridge**.
- **No mill.** The mill stands by the stream, so with no stream there's none. With a stream, a
  seed with no free plot by it has none either: try another seed, or draw the stream past a road.

For a river or a lake, make it in your level and keep the village off it: lay the village
[along your own roads](how-to.md#lay-a-village-along-your-own-roads) on the dry side, or
[remove](how-to.md#move-pin-or-remove-a-building) the buildings that stand in it.

## The village doesn't keep to the outline I drew

- **It isn't the village's.** The village's **Outline**, under **Drawn**, must be the spline's
  actor. **Draw Outline** sets it.
- **The village actor is outside it.** The square is always at the actor: move the actor inside
  the outline.
- **It doesn't rebuild as I drag.** It rebuilds a moment after you let go, with **Build in
  Editor** on; otherwise click **Generate**.
- **My shape is gone.** **Draw Outline** with an outline set redraws it from scratch: click it
  only to start over.

## There are no walls

- **The name doesn't match.** The type's **Walls** must be the **Name** of one of the kit's
  **Defences**: `Palisade` or `Stone` in the stylized kit. A kit of yours needs its own entry.
- **No such quarter.** With **Wall Around** **Quarter**, **Wall Quarter** must name one of the
  village's quarters, drawn or the type's.
- **No gate on a road.** A gate goes where a road crosses the wall's line, when the kit's wall has
  **Gates**, and not within a few metres of another gate.

## The Landscape isn't levelled or painted

- **In play.** Levelling happens in the editor only; a game uses the Landscape as you saved it.
- **Not under the village's middle.** It levels the Landscape found under the village actor:
  move the actor over it.
- **Not painted.** Each of **Road Layer**, **Yard Layer** and **Square Layer** must name one of
  the Landscape's paint layers, with its layer info. A Landscape without paint layers is only
  levelled.
- **On another edit layer.** It edits the Landscape's first edit layer; a layer above it can hide
  the change.

## The ground stayed levelled after I deleted the village

Deleting a village puts its Landscape back, unless another levelled village overlapped it, as a
copy made on the spot does, and the one levelled first was deleted first. With overlapping
villages, delete the one levelled last first.

## The windows don't light at night

- **The hour isn't night.** Night is from **Dusk Hour** to **Dawn Hour**. **Get Night** says how
  far into it the village is.
- **Set on the server only.** The **Hour** doesn't replicate: call **Set Hour** on each machine.
- **Your kit.** The windows glow through the kit's **Window Glow** and **Inside Pane** materials
  ([Night](kit.md#night)); without them, only the lamps light.
- **Few lamps lit.** The lamps share the **Interior Lights** (8) with the fires inside, the
  nearest to the view first, and light only in play. Raise **Interior Lights** for more.

## The game shows a different village from the editor

- **The seed changed in play.** `Village.Seed` and **Set Seed** last until play stops. Set the
  seed in the village's **Details** to keep it.
- **The ground differs.** The village reads its ground as it builds, in the editor and again as
  play begins. Something placed or streamed in differently at play, such as a World Partition
  cell not yet loaded, changes what it reads. Make sure the ground under the village is loaded
  when play begins, or [bake](how-to.md#bake-a-village-to-actors) the village.

## My kit's houses come out wrong

- **Walls stand off the outline or face inward.** A wall's pivot must be at the middle of its
  bottom edge, on the building's outline, and its outside must face +X ([walls](kit.md#walls)).
- **Gaps between walls, or roofs that don't meet.** The kit's **Module**, **Storey** and
  **Spans** must match your meshes' sizes.
- **A style is missing.** Data Validation names every missing piece when you save the kit. A
  piece that's missing is left out of the village.

## Spawned actors aren't there, or are under the ground

- **On a client.** Spawn rules run on the server; your actor needs to replicate for clients to see
  it.
- **The area's name.** **Area** takes an area's name or kind as the village has them: `Village`,
  `Meadow`, `Woods`, `Field`, `Field 2`. `Village.Debug 1` draws them.
- **Sunk in.** Actors are lifted by their collision's half height. An actor whose root is not its
  collision (a scene component with a mesh below) needs its pivot at its feet.

## Two NPCs got the same bed, or none

**Get Home** and **Get Work Spot** claim on the machine that calls them. Call them on the server
only, where your NPCs decide. A claim lasts until it's released, or until a rebuild takes its
place away (**On Claim Lost**): **Release All Places** with an NPC that's gone frees its bed.

## The packaged game has no village, or the console says there's none

- **The plugin isn't in the package** of a Blueprint-only project: see the tip in
  [Install](install.md#use-it-from-c).
- **The game opens another map.** Set **Game Default Map** in **Project Settings > Maps & Modes**
  ([how](how-to.md#ship-a-game-with-a-village)).

## It's slow to build

A village of 50 buildings builds in well under a second on a desktop, but that's a hitch in play.
Tick **Async** so the layout runs on a background thread, or build it in the editor and keep it.
A lower type **Grass** and kit **Grass Distance** draws fewer tufts.
