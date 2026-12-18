---
layout: guide
title: "Procedural Village Generator"
guide: "Procedural Village Generator"
nav: Overview
order: 1
permalink: /docs/village-generator/
description: "Build a village from a seed in Unreal Engine 5.6–5.8, fit it to your level with splines and use its houses, rooms and places from Blueprint or C++."
---

# Procedural Village Generator

Drop a **VG Village** actor into your Unreal level. It builds roads around a square,
places houses along them and furnishes each building for its role. Keep a layout,
adjust the outline by hand or let your game generate a new settlement during play.

[Get it on Fab](https://www.fab.com/listings/2e520b00-f82b-4915-b1cb-89eb4ae1cd2e) · [Try the Windows demo](https://github.com/heyheythere-games/village-generator-demo/releases/latest) · [Build your first village](quickstart.md)

{% include figure.html src="village.jpg" size="wide" alt="The market square, church, roads and surrounding fields of the seed 42 village." caption="Seed 42 in a Basic level. The quickstart recreates this layout." %}

## What it does

| You want to… | Start with |
|---|---|
| Fit a village between existing roads and a river | [Use your roads](how-to.md#lay-a-village-along-your-own-roads), draw a [boundary](how-to.md#draw-the-villages-outline) and mark a [stream](how-to.md#lay-a-stream-or-keep-one-out). |
| Put farms outside a walled town | Give each [quarter](how-to.md#add-a-quarter) its own rules. [Wall the centre](how-to.md#put-walls-round-the-village-or-a-quarter) and check where roads meet the gates. |
| Give villagers a home and a job | [Claim places](how-to.md#give-npcs-a-home-and-a-workplace) in your own game or [connect two residents](residents.md) with NPC Behavior & Daily Life. |
| Change the art | [Carve a wall in Blender](kit.md#carve-a-wall-in-blender) and try it in a copy of the kit. Use [PCG](how-to.md#dress-the-village-with-pcg) to scatter details around the buildings. |
| Keep a favourite layout | [Pin buildings and clear space](how-to.md#move-pin-or-remove-a-building) or [bake the result](how-to.md#bake-a-village-to-actors) to edit individual actors. |
| Build a different village each game | Pass a seed to the [runtime generator](how-to.md#build-a-village-during-play). [Save the layout edits](how-to.md#save-a-village-and-its-edits) with that seed. |

{% include figure.html src="inside.jpg" size="wide" alt="Tables and benches on the ground floor of an inn, with stairs to the next storey." caption="Each storey is one room. Its role determines the furniture and the places your game can use." %}

### Type, kit and seed

A **village type** sets the rules for the layout, including size, building roles,
fields and defences. The **kit** supplies the meshes and their dimensions. The
**seed** picks one layout for those rules and that site. Keep two fixed when
you want to see the effect of changing the third.

## What's in the zip

| Path inside the plugin | Contents |
|---|---|
| `Content/DA_VG_Village` | Default village type. Duplicate it to change the rules. |
| `Content/Kit/DA_VG_StylizedKit` | Modular kit with stone, brick, plaster, ochre and plank walls, tile, slate and thatch roofs, props and foliage. |
| `Content/Demo/L_Demo` | Playable example with its own game mode, drawings and village types. |
| `Content/Glint` | The material used to highlight interactions. |
| `Source/VillageGenerator` | Layout, actor, kit and type definitions, editor baking, Blueprint API, console commands and tests. |
| `Source/VillageGeneratorPCG` | **Village Points** and **Village Clearance** nodes. |
| `Source/VillageGeneratorDemo` | Example game logic and controls. |

The plugin supports Blueprint and C++ projects on Unreal Engine 5.6–5.8 for
Windows, Mac and Linux. It enables the engine’s **PCG** plugin, marked Beta in 5.6.

## The demo

Run the free Windows demo or open **Plugins > Procedural Village Generator >
Demo > L_Demo** and press **Play**. Look for the Market, the walled Old Town and
the Farmsteads. A stream crosses the village, with bridges where it meets the roads.

### Visit a building

1. Open the plan with <kbd>Tab</kbd>, <kbd>O</kbd> or **Y**.
2. Start with the inn. On the first Market Town seed, look for the counts of
   places to sit, sleep, work and trade. The plan lists buildings you can enter.
3. Press <kbd>E</kbd> or **X** to visit the entrance. Walk inside and find the
   taproom. Head upstairs to see where guests can sleep.
4. Open the plan again. Use <kbd>A</kbd> and <kbd>D</kbd> or the shoulder
   buttons to choose a different building. Compare the inn with the smithy.

{% include figure.html src="demo-plan.jpg" size="wide" alt="The village plan highlights the selected building." caption="Select a building to see where it sits in the generated layout." %}

The plan reads the current layout. Your game can use [Get Building Entrance](how-to.md#walk-villagers-in-and-out-of-their-houses)
to find the same kind of destination.

### Change one thing at a time

At the waystone, press <kbd>E</kbd> or **X** to try another seed. You can also
change the seed from elsewhere in the village. Keep it fixed while trying the four
styles to see what the village type controls.

{% include figure.html src="demo-waystone.jpg" size="wide" alt="The waystone in its clearing near the village." caption="The clearing stays free as the surrounding village changes." %}

| Action | Keyboard | Gamepad |
|---|---|---|
| Next of six seeds, same style | F | View |
| Next style, same seed | N | Menu |
| Switch day and night | T | B |
| Interact | E | X |
| Toggle interaction glints | H | D-pad left |
| Show controls | I | D-pad down |
| Open the illustrated guide | G | D-pad right |
| Start over | R twice | D-pad up twice |

The four types in `Demo/Types` are Market Town, Stone and Slate, Timber and
Thatch, and Brick and Tile. Try looking at the same roofs and shop fronts by
day and at night.

### Open the example in the editor

- Select the village to see the outline, three quarters and stream splines.
  Look in **Cleared** for the space reserved around the waystone.
- Open `Demo/PCG_VG_Dressing` to see how **Village Points** supplies surfaces
  for vines and flowers.
- Inspect the `Walks` navigation volume and the demo game mode to see how
  villagers find their way through the houses after a rebuild.

The example uses the Third Person template’s characters when available. In a
Blank project, simple figures stand in for the travellers. The plugin includes
no Epic character meshes or animation clips.

## Where to go next

- [Install](install.md) and follow the [quickstart](quickstart.md) in a Third Person project.
- [How-tos](how-to.md) cover individual tasks. [Concepts](concepts.md) explains how the systems fit together.
- [Your own kit](kit.md) lists dimensions, pivots, sockets and material requirements.
- [Reference](reference.md) covers settings and nodes. [Troubleshooting](troubleshooting.md) covers common problems.
- Check the [changelog](changelog.md) before updating.

Ask in the Fab comments or email [spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
