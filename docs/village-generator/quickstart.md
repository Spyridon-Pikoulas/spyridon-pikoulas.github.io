---
layout: guide
title: "Quickstart · Procedural Village Generator"
nav: Quickstart
order: 3
permalink: /docs/village-generator/quickstart/
description: "Build a village in the Third Person template, compare two seeds, inspect the places available to your game and draw a boundary."
---

# Build your first village

[Enable the plugin](install.md) in a Third Person project. You’ll place one actor,
generate two layouts on the same piece of ground and check what your game can use.
You can do this in the editor without creating a Blueprint graph.

{% include figure.html src="village.jpg" size="wide" alt="The initial layout with a market square, church, houses and fields." caption="Seed 42 on the floor of a Basic level. The actor sits in the middle of the square." %}

## 1. Make a level with room for a village

1. Pick **File > New Level**, choose **Basic** and click **Create**. Save it (<kbd>Ctrl</kbd>+<kbd>S</kbd>)
   as `L_Village` in a `Maps` folder.
2. The default village needs about 240 m across for the buildings, fields and woods.
   Select **Floor** in the Outliner and set **Scale X** and **Scale Y** to `30` in
   Details. Leave Z unchanged. The floor is now 300 m across.

    {% include figure.html src="floor.png" alt="The Floor's Details: Location 0, 0, -0.5; Rotation 0, 0, 0; Scale 30, 30, 8; Mobility Movable." caption="The Basic level's floor, scaled out to 300 m." %}

## 2. Place a village

1. Open **Window > Place Actors** and search for `Village`. Drag **VG Village** into the level.

    {% include figure.html src="place.png" alt="The Place Actors panel searched for Village, listing VG Village." caption="**VG Village** in **Place Actors**." %}

2. In **Details**, set **Location** to `0, 0, 0`. Keep **Type** and **Kit** empty
   to use the included rules and meshes.
3. Set **Seed** to `42`. Look for a church next to the square and fields beyond
   the houses. If you have disabled **Build in Editor**, click **Generate**.

    {% include figure.html src="details.png" alt="The VG Village's Details: its Village section with the Bake To Actors, Clear, Clear Edits, Generate and Unbake buttons, Type and Kit empty, Seed 42, no Roads, Async off, Build in Editor and Collision ticked." caption="The village's own settings. **Type** and **Kit** empty use the plugin's." %}

4. Save the level.


## 3. Walk the streets and inspect the layout

Press **Play**. You stand on the village square, where the player start is. Turn round to find the
church.

{% include figure.html src="square.jpg" size="wide" alt="The game: the third person character by the well on a cobbled square, a bench, a cart and market stalls to its left, half-timbered houses round it and the church's spire above them." caption="The square, seed 42, turned toward the church." %}

1. Open the console (<kbd>&#96;</kbd>) and enter `Village.Debug 1`. Look for
   labelled boxes around buildings and small markers on beds, seats and work
   surfaces. Green places are free. Claimed places turn red.

    {% include figure.html src="debug.jpg" size="wide" alt="The village from above with Village.Debug on: cyan boxes round the buildings labelled with their role and number (Home, Inn, Church, Bakery, Smithy, Farm), small green spheres labelled Sleep, Work, Sit, Door, Read and Gather, and a circle round the square." caption="`Village.Debug 1`: what your game can read of the village." %}

2. Enter `Village.Debug 0` and then `Village.Roles`. The Output Log lists
   building counts by role and the number of places by kind. Check that the
   village has both homes and workplaces.
3. Enter `Village.Seed 7`. Check the roads around the square and run
   `Village.Roles` again to compare the new layout with seed 42.

    {% include figure.html src="seed-7.jpg" size="wide" alt="Another village from above, seed 7: its roads cross differently, more houses round the square, and fields on another side." caption="`Village.Seed 7`: the same rules, another village." %}

**Compare your result.** On a flat Basic level in UE 5.8, seed 42 produced 40
buildings, including 31 homes, two farms and one inn. Seed 7 produced 47 buildings.
The playable demo uses a different site and custom rules, so its counts differ.

The overhead views above show the whole layout for comparison. The console
commands leave your camera under your control. Stop Play to return to seed 42.
To keep seed 7, set it in the village’s **Details** and save.

## 4. Draw its outline (optional)

Stop play. With the village selected:

1. In its **Details**, under **Drawn**, click **Draw Outline**. A closed spline named
   **Village Outline** appears around the village.

    {% include figure.html src="drawn.png" alt="The village's Details under Village | Drawn: the Add Quarter, Draw Outline and Draw Stream buttons, Outline set to None and no Quarters yet." caption="**Drawn**: its outline, quarters and stream, each a spline you drag." %}

2. Select the spline. Drag a point inward to narrow one edge of the village.
   <kbd>Alt</kbd>-drag a point to add another. Let go and watch the layout rebuild.
3. Keep the same seed while you adjust the boundary so you can see which plots
   change. Save the level when the roads and houses fit your site.

If something doesn't come out as written, [Troubleshooting](troubleshooting.md) has the usual
causes.

## Next

- Give it [quarters](how-to.md#add-a-quarter), [walls](how-to.md#put-walls-round-the-village-or-a-quarter)
  and [a stream](how-to.md#lay-a-stream-or-keep-one-out).
- [Lay the village along your own road](how-to.md#lay-a-village-along-your-own-roads).
- [Give your NPCs homes and work](how-to.md#give-npcs-a-home-and-a-workplace).
- [Make a village type of your own](how-to.md#make-a-village-type-of-your-own).
- [Concepts](concepts.md): seeds, types, rings, roles, quarters, places and areas.
