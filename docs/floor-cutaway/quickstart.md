---
layout: guide
title: "Quickstart · Floor Cutaway"
nav: Quickstart
order: 3
permalink: /docs/floor-cutaway/quickstart/
description: "Hide a roof in your own top-down level using one actor and a viewport selection."
---

# Hide your first roof

Start with a single-storey building you can walk into in a top-down game. The roof needs its own mesh actors. Keep your camera, pawn and materials. The pictures use a single-storey version of the inn. The bundled `L_Inn` has the loft already set up.

## Fit the interior

Keep the cutaway and its pieces in the **same level**. If your map uses streaming sublevels, make the building’s level current before placing the cutaway. The assignment menu skips pieces from other levels, including attached children.

1. Open **Window → Place Actors**, search for `Floor Cutaway` and drag it into your level. Name it `Tavern` in the Outliner.

    {% include figure.html src="place.png" alt="Floor Cutaway appears in the Place Actors search results." %}

2. Set its location to the centre of the room at floor level. Rotate it around Z to match the building.
3. In **Details**, set **Size** to the full width, depth and indoor height in centimetres. For a room 12 m wide, 8 m deep and 6 m high, enter `1200`, `800`, `600`. Check the outline against the doorway. Leave **Upper Floors** empty.

    {% include figure.html src="size.png" alt="Transform and Cutaway settings in Details. Size is 1200, 800 and 600, and Upper Floors is empty." caption="Set **Size** with the actor at unit scale. Your location and rotation depend on the building." %}

    {% include figure.html src="outline.png" alt="The selected cutaway outlines the walls and the top of the tavern." caption="The outline marks the area the player’s feet must enter. The eaves can overhang it." %}

## Assign the roof

1. Select the roof pieces, including any gables or chimney sections you want to hide. Keep the walls and floor out of the selection.

    {% include figure.html src="selected.png" alt="Individual roof tiles and gables selected together in the level viewport." caption="Select the roof actors together. Keep the Floor Cutaway actor out of this selection." %}

2. Right-click a selected piece in the level viewport. Open **Cutaway: Tavern** near the bottom of the menu.

    {% include figure.html src="context.png" alt="Cutaway: Tavern highlighted at the bottom of the viewport menu." caption="The submenu uses the cutaway’s Outliner name." %}

3. Under **Assign Selected Meshes**, choose **Roof**.

    {% include figure.html src="roof-menu.png" alt="The first Roof command is under Assign Selected Meshes." caption="Choose the first **Roof**. The last section selects pieces that have already been assigned." %}

4. Select **Tavern** again. Expand **Roof** to check the list, then save the map.

    {% include figure.html src="list.png" alt="The expanded Roof array lists individual tiles in Details." caption="This example has 32 roof pieces. Your count depends on your building." %}

## Walk inside

Press **Play** and walk through the doorway. The roof disappears when the player’s feet enter the box. Walk back outside and the roof returns. If the camera still swings in, [check the spring arm](troubleshooting.md#i-lose-sight-of-the-player-on-the-stairs).

{% include figure.html src="roof-inside.jpg" alt="Juniper sees the tables and the open floor. Mara still sees the red roof outside." caption="Only the player inside gets the cutaway. You can also try this with one local player." %}

{% include figure.html src="roof-return.jpg" alt="Both guests are outside again and both see the red roof." caption="Walking out restores the roof." %}

If the building also has an upper floor, [assign the loft and its furniture](how-to.md#add-a-loft). If you use click-to-move, [pick a destination through the hidden roof](how-to.md#click-through-the-roof).
