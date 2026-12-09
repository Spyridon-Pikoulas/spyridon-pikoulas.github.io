---
layout: guide
title: "Procedural Village Generator"
guide: "Procedural Village Generator"
nav: Overview
order: 1
permalink: /docs/village-generator/
description: "The guide to Procedural Village Generator, an Unreal Engine 5.6 to 5.8 plugin: stylized villages laid out from a seed, with roads, houses from modular walls and roofs that you walk into through doors that open, rooms furnished for each building's role, a market square, a pond, fields and woods, an outline and quarters you can draw, walls, a stream with a watermill, the Landscape levelled under it, lights by the hour, and every home, workplace and area as data your game reads."
---

# Procedural Village Generator

A village from a seed, for Unreal Engine 5.6 to 5.8, as one C++ plugin with all of it usable from
Blueprint. Drop a village into your level and it lays out roads, houses, a market square, yards,
a pond, fields and woods on your ground. Its doors open, and every house inside is furnished for
what it is. Change the seed and you get another village. Draw its outline and quarters with
splines, wall it, and run a stream through it. Every bed, workplace, bench and field is data your
game can read.

**Get it on Fab:** [Procedural Village Generator](https://www.fab.com/listings/2e520b00-f82b-4915-b1cb-89eb4ae1cd2e).

**Try it first:** the [playable Windows demo](https://github.com/heyheythere-games/village-generator-demo/releases/latest) is free, about 330 MB; unzip it and run the exe.

{% include figure.html src="village.jpg" size="wide" alt="A village from above, seed 42: market stalls on a square in the middle, the church's tower beside it, one- and two-storey houses of stone, brick and plaster under tile and slate roofs along sandy roads, thatched cottages with fenced yards further out, fields beyond, and pine woods at the edge." caption="Seed 42, in a Basic level with nothing else in it." %}

## What it does

- **Villages from a seed**: two to four roads out of a square, lanes between them, houses along
  them, fenced yards behind, fields outside and pine woods round the edge. The same seed builds the
  same village every time, in the editor, in a packaged game and on every machine in multiplayer.
- **Houses from modules**: walls, corners, gables, roofs and foundations on one grid, so houses
  come in any length, one to three storeys, as rectangles, L shapes and T shapes. The middle of the
  village stands two storeys high in stone, brick and plaster; the edge is low and thatched.
- **Buildings with a role**: an inn and a shop on the square, a church near it with a nave and a
  spire, a smithy where a road leaves the village, a bakery, farms at the edge, and homes for the
  rest.
- **Doors that open**: every house has a door that opens as someone comes near and shuts after
  they've gone. Your game can open, shut and ask about any door, and the doors replicate in
  multiplayer.
- **Rooms furnished by role**: a home's hearth, table and beds up the stairs; the smithy's forge
  and anvil; the inn's bar, tables and rooms of beds; the shop's counter and shelves; the bakery's
  oven; the church's pews and altar. Nothing stands in a doorway, before a window or at the
  stairs, and the same seed lays the same rooms.
- **Villagers in and out**: each bed, seat and workplace inside has a spot on the floor to walk
  to, and the navmesh runs through every doorway, so an NPC goes home with a plain Move To.
- **A pond**: in the meadow where the ground is flattest, with reeds, lily pads and a dock to fish
  from.
- **Drawn by hand**: **Draw Outline** puts a spline round the village; drag its points and the
  houses and fields keep inside it. **Add Quarter** draws a named quarter with its own ring of
  houses and the roles you put in it, or one kept clear for a green.
- **Walls**: a palisade or a stone town wall round the village, its core or a quarter, with gates
  where the roads cross it and towers at its turns.
- **A stream and a mill**: a stream across the village, from the seed or along your spline, with a
  stone bridge for a road, planks for a lane and a ford for a path. A watermill stands on its bank,
  its wheel turning in a race that leats feed from the stream and empty back into it.
- **Landmarks and roofs**: a manor with a hipped roof, dormers and a porch, and a windmill by the
  fields, its sails turning. Any house can have hips, dormers or a porch where its type says.
- **Lights by the hour**: set the village's **Hour** from your game's clock. At dusk its windows
  glow and the lamps along its roads light; at dawn they go out.
- **Rules as data**: a **village type** data asset sets the size, the roads, the rings of houses,
  the roles and where each goes, its quarters, walls and stream, the fields and the woods.
  Duplicate it to make a hamlet or a market town.
- **Places your game reads**: beds, workplaces, seats, counters, a notice board and the well's
  gathering spots, each with the way to face. Claim one for an NPC with **Get Home** or **Get
  Work Spot**.
- **Named areas**: the village, its core, the square, each field, the meadow, the woods, each
  quarter, the ground inside the walls and the stream. Ask
  whether a point is in one, or find a random free spot in it. Spawn rules put your actors in an
  area as play begins, such as villagers in the village or deer in the meadow.
- **Your ground**: it builds on the landscape or meshes under it, levels each house on a
  foundation and leaves empty any plot that is too steep. On a Landscape, in the editor, it can
  level the ground under its houses and roads and paint its roads, yards and square, and it puts
  the ground back as it was when you turn that off.
- **Edits that last**: move, pin or remove a building from Blueprint. The rest of the village is
  rebuilt round it, and your edits are kept with the seed in your save game.
- **Your own kit**: the stylized kit is only the default look. Point a **kit** data asset at your
  own walls, roofs and props.
- **Bake to actors**: one click turns the village into plain level actors that World Partition
  can stream, for you to finish by hand.
- **At run time**: build a village from a seed during play, on a background thread if you like,
  for a sandbox or a roguelite.
- **PCG nodes**: **Village Points** gives your own PCG graph the buildings, places and roads as
  points. **Village Clearance** keeps scattered points off them, off the water and off the walls.

{% include figure.html src="inside.jpg" size="wide" alt="Inside the inn: its taproom's long table with benches and a round table with chairs on a board floor, the stairs up to the rooms under the beams, a hearth by the far wall, and light through the windows." caption="The inn's taproom, as the village furnishes it." %}

Its water is ponds and one stream: no rivers or lakes. It has no city blocks or castles, and a
storey is one room, without partitions. It doesn't shape terrain of its own: on a Landscape it
levels and paints the ground under it in the editor, and a village built in play takes the ground
as it finds it.

## What's in the zip

| Folder | What it holds |
|---|---|
| `Source/VillageGenerator` | The plugin itself: the layout, the village actor, the kit and village type assets, baking, the console commands and the automation tests. |
| `Source/VillageGeneratorPCG` | The **Village Points** and **Village Clearance** PCG nodes. |
| `Source/VillageGeneratorDemo`, `Content/Demo` | The demo map, `Demo/L_Demo`, and what it plays. |
| `Content/Glint` | The glint's material. |
| `Content/DA_VG_Village` | The default village type: three rings, an inn, a church, a smithy, a bakery, a shop, two farms, a manor, a windmill, a mill for when it has a stream, and a pond. |
| `Content/Kit` | The stylized kit: `DA_VG_StylizedKit` and its meshes, materials and textures. Five wall styles (stone, brick, plaster, ochre, plank), three roofs (tile, slate, thatch) with their hips, dormers and porches, props, trees, grass, crops and the ground decals; doors, floors, stairs and some 40 pieces of furniture; a pond's bank, water, reeds, lily pads and dock; a stream and its spring, a ford, a plank and a stone bridge, a mill race with its wheel, millstones and a windmill; a palisade and a stone town wall with their gates and towers; vines, hedges and flowers for dressing. |

It needs the engine's **PCG** plugin, which it turns on with it. PCG is marked Beta in 5.6 and
is a full release from 5.7. The plugin runs on Windows, Mac and Linux.

## The demo

`Demo/L_Demo` is a village on rolling ground at golden hour, with villagers walking in and out of
their homes and to their work at the anvil, the oven, a counter or a field. Its outline is drawn,
with three quarters (the Market, the Old Town and the Farmsteads), a stone wall round the Old Town
and a stream drawn across it, bridged where the roads cross. Every door opens, and
every house is furnished inside. At its edge, in a clearing the village keeps free, a waystone
stands among flowers.

{% include figure.html src="demo-waystone.jpg" alt="The demo over a meadow at the village's edge: a waystone in the grass, a bench, and the village's houses, fences and roads beyond, with the village's type, seed and size at the top, the prompt E Grow the next village, and the controls' hint at the foot of the screen." caption="The waystone grows the next of its villages round you." %}

1. Show the plugin's content in the Content Browser ([how](install.md#enable-it-in-your-project)).
2. Open **Plugins > Procedural Village Generator > Demo > L_Demo** and press **Play**.

Walk with <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> and the mouse, run with <kbd>Shift</kbd>
held. <kbd>E</kbd> at the waystone builds the next of its six seeds (7, 3, 20, 11, 28 and 33) round
you; at the notice board on the square it lists the village's buildings by role; at a door it opens
or shuts it. <kbd>N</kbd> builds the next seed in the next of four village types, the demo's
own in `Demo/Types`: a copy of the plugin's `DA_VG_Village`, then stone and slate, timber and
thatch, brick and tile, each walled round its Old Town with its farms in the Farmsteads.
<kbd>T</kbd> turns the village to night, and back to day. <kbd>Tab</kbd> (or <kbd>O</kbd>) opens the village's places and areas, drawn over it
with their counts, and closes them; <kbd>H</kbd> shows or hides the glints on the stone and
the board. <kbd>I</kbd> shows the controls, <kbd>G</kbd> a guide to how the village is laid out,
and <kbd>R</kbd> twice starts over. Every key has its gamepad button on the controls. Its World Settings use the demo's own game mode, so it plays the same in any project.
The villagers walk on a navmesh that game mode builds as play starts, within the map's Nav Mesh
Bounds Volume `Walks`, round every seed's village.

The vines on the houses' plain walls and the flowers at their feet are the demo's PCG graph,
`Demo/PCG_VG_Dressing`, on the village's [Village Points](reference.md#village-points); the demo
grows it again each time the village is built. The clearing is kept free with the village's
[Cleared](reference.md#vg-village).

The villagers and your character are the Third Person template's mannequins when your project has them
(`/Game/Characters/Mannequins`), and are unseen otherwise. The plugin doesn't ship Epic's
mannequins.

## Where to go next

- [Install](install.md): from Fab to the plugin enabled in your project.
- [Quickstart](quickstart.md): a village in your own level, in ten minutes.
- [How-tos](how-to.md): build along your own roads, draw an outline and quarters, walls, a
  stream, level a Landscape, light the village by the hour, give NPCs homes and work, doors, rooms
  and your own furniture, spawn by area, edit and save, bake, build at run time, glints, PCG, and
  the other heyheythere plugins.
- [Concepts](concepts.md): seeds, types, rings, roles, quarters, walls, the stream, rooms, places,
  areas, the ground and the hour.
- [Your own kit](kit.md): your walls, roofs, furniture and props in place of the stylized ones.
- [Reference](reference.md): every Blueprint node, setting, asset field and console command.
- [Troubleshooting](troubleshooting.md): when a village doesn't come out as it should.

Questions and bug reports are welcome in the listing's comments on Fab, or by email to
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
