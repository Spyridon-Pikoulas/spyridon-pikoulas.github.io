---
layout: guide
title: "Quickstart · Building & Housing System"
nav: Quickstart
order: 3
permalink: /docs/building-housing/quickstart/
description: "Ten minutes from installing Building & Housing System to a Third Person character who lays foundations, picks a wall from the build menu and builds it, beside a ready-made cottage in the level."
---

# Quickstart: build beside a cottage

Ten minutes from an installed plugin to a character who lays two foundations, picks a wall from
the build menu and puts it on them, beside a furnished cottage the level places. You add one
component to the character and one actor to the level, then play. No Blueprint graph is needed.

The steps use the **Third Person** template's level and character, with the plugin enabled
([Install](install.md)). Any character of yours works the same.

## 1. Give the character a builder

1. Open `BP_ThirdPersonCharacter` (in **Content > ThirdPerson > Blueprints**).
2. In its **Components** panel, click **Add**, search `Bld Builder` and add one.
3. In its **Details**, set **Catalog** to `DA_BldCatalog`: the kit's 53 pieces, the ones the
   player builds from.

    {% include figure.html src="builder.png" alt="The Bld Builder's Details: Catalog DA_BldCatalog, Creative unticked, Aim With Cursor ticked, Free Grid 0, Free Rotation Step 15, Undo Depth 50." caption="The builder and its catalog." %}

4. **Compile** and **Save**.

    {% include figure.html src="components.png" size="small" alt="BP_ThirdPersonCharacter's Components panel: the capsule with its arrow, camera boom and camera, the mesh, then BldBuilder and the character movement." caption="The character's new component." %}

With nothing in the character to pay with, every piece is free. [Make pieces
cost](how-to.md#make-pieces-cost-items) shows how your inventory pays.

## 2. Put a cottage in the level

1. Open **Window > Place Actors**, search `Bld Prefab Spawner`, and drag one onto the floor about
   13 m to the left of the player start.

    {% include figure.html src="place.png" alt="The Place Actors panel searched for Bld Prefab Spawner, listing Bld Prefab Spawner." caption="**Bld Prefab Spawner** in **Place Actors**." %}

2. In its **Details**, set **Prefab** to `PF_Cottage`, and its **Rotation Z** to `180`, for its
   door to face the player start.

    {% include figure.html src="spawner.png" alt="The Bld Prefab Spawner's Details: Location 0, -1350, 0 and Rotation Z 180; under Building, Prefab PF_Cottage, Owner Id empty, Access Owner Only and Skip if Loaded ticked." caption="The spawner places the cottage as play starts." %}

3. Save the level (<kbd>Ctrl</kbd>+<kbd>S</kbd>).

In the editor the spawner is a small icon; the cottage is built as play starts. `PF_Cottage` is a
furnished cottage three cells by two, of 38 pieces.

## 3. Play

Press **Play**. The cottage stands to your left.

The ghost goes where the middle of the screen looks, which the template's camera puts behind the
character. These pictures move it over her shoulder, which is optional: in
`BP_ThirdPersonCharacter`, the **Camera Boom**'s **Socket Offset** `0, 160, 80` and **Target Arm
Length** `340`.

1. Press <kbd>B</kbd>. Building starts with the **Foundation**, and the HUD at the bottom names it,
   its cost and the keys.
2. Walk up to the cottage and look at it. The foundation's ghost turns red and says why: the
   cottage isn't yours. A prefab's house is nobody's unless its spawner names an owner.

    {% include figure.html src="cottage.jpg" size="wide" alt="The game: the character before the cottage, to the left of its door, a white house with a red tile roof, a door between two windows and a loft window in its gable; a red foundation ghost on the ground and the line It isn't yours over the HUD." caption="Not yours to build on." %}

3. Walk back to the start and look at the floor a few steps ahead. The foundation's ghost stands
   there, pale blue: it fits. Click: the foundation goes in.

    {% include figure.html src="ghost.jpg" size="wide" alt="The game: the Third Person character seen from behind on the left, a pale blue foundation ghost on the floor ahead to her right, and the HUD at the bottom naming the Foundation, Planks, Stone 4, and the keys." caption="The ghost shows where the piece goes." %}

4. Look at the floor just right of it. The ghost snaps beside the first: click again.

    {% include figure.html src="two.jpg" size="wide" alt="The game: two plank foundations on stone side by side ahead of the character, to her right, and over the HUD the line Something is built there, as the ghost is still on the second." caption="Two foundations. The ghost, still on the second, says something is built there." %}

5. Press <kbd>Tab</kbd>. The build menu opens: click the **Walls** tab, then **Wall**. The menu
   closes with the Wall chosen.

    {% include figure.html src="menu.jpg" size="wide" alt="The build menu: the tabs Structure, Walls, Roofs, Furniture and Decor, the Walls tab open on the Wall, Window, Doorway, Half Wall and the gables, the Wall's cost Wood 1, Stone 2 under them, the finishes, and the buttons Build, Remove, Repaint, Move, Undo, Redo and Close." caption="The build menu's **Walls** tab." %}

6. Look at the far edge of the first foundation. The wall's ghost stands on the edge: click.
7. Press <kbd>Z</kbd>: the wall goes, undone. Press <kbd>Y</kbd>: it's back.
8. Press <kbd>B</kbd> to stop building.

    {% include figure.html src="wall.jpg" size="wide" alt="The game: a plaster wall standing on the far edge of the two foundations, the character to their left, no ghost and no HUD." caption="Building stopped: two foundations and a wall." %}

While building, the wheel picks the next piece, <kbd>Q</kbd> and <kbd>E</kbd> turn it, and
<kbd>F</kbd> changes the mode: build, remove, repaint, move.

On a gamepad, D-pad down starts and stops building, the right trigger places, **Y** opens the
menu, the bumpers turn a piece and D-pad up undoes.

If something doesn't happen as written, [Troubleshooting](troubleshooting.md) has the usual
causes.

## Next

- [Make pieces cost items](how-to.md#make-pieces-cost-items) from your inventory.
- [Save and load](how-to.md#save-and-load) what players build.
- [Concepts](concepts.md): pieces, buildings, support and the server.
