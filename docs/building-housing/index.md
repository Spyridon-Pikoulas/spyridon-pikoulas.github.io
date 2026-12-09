---
layout: guide
title: "Building & Housing System"
guide: "Building & Housing System"
nav: Overview
order: 1
permalink: /docs/building-housing/
description: "The guide to Building & Housing System, an Unreal Engine 5.6 to 5.8 plugin: foundations, walls, doors, windows, roofs and stairs that snap to a grid, furniture and decor, costs, support, owners and build zones, undo, prefabs, replicated and saved, with a build menu for mouse or gamepad."
---

# Building & Housing System

Players build homes in your Unreal Engine 5.6 to 5.8 game: foundations, walls, doors, windows,
roofs and stairs that snap to a grid and to each other, and furniture inside and out. It is one
C++ plugin with all of it usable from Blueprint, added to your own character as a component. It
works in multiplayer, saves in one call, and its HUD and build menu play with a mouse or a
gamepad.

**Try it first:** the [playable Windows demo](https://github.com/heyheythere-games/building-housing-demo/releases/latest) is free; unzip it and run the exe.

{% include figure.html src="demo-village.jpg" size="wide" alt="The demo's meadow village: a white half-timbered cottage with a red tile roof in the middle, a thatched cottage to its left and a slate-roofed one to its right, a dirt path winding between them, barrels, a chest and a crate of apples by the path, and the player on it." caption="The demo's village: every house in it is built of the plugin's pieces." %}

## What it does

- **Pieces as data**: a piece is a data asset with its meshes, kind, cost, icon and finishes. A
  catalog lists the pieces a player builds from, in the build menu's tabs. A building's pieces are
  instances in one actor, so a house costs a few draw calls.
- **Snapping**: foundations, floors, walls, roofs, stairs and fences go on a 2 m grid with 2.8 m
  storeys; a wall takes a cell's edge and a roof the walls under it. Furniture goes anywhere on a
  floor, decor on a table or a shelf, and wall decor on a wall. Pieces turn in quarter turns, free
  pieces in steps of 15°.
- **A ghost that says why**: the piece shows where it will go, blue, or red with the reason under
  it: nothing holds it up, something is in the way, not enough materials, it isn't yours.
- **Support**: a piece stands if it links to the ground. Removing one that holds others up is
  refused, naming how many it holds, or, as a setting for survival games, they fall with it.
- **Modes**: build, remove (with a refund), repaint (plaster, ochre, stone, plank or brick on
  walls; tile, slate or thatch on roofs) and move. Undo and redo per player.
- **Costs**: pieces cost items, paid through one interface on the player, which your inventory
  implements. Creative mode builds for free.
- **Owners and zones**: a house is its builder's; its owner lets others use it (open its doors)
  or build on it too. Build zones say where building is allowed.
- **Health**, off unless a piece has some: damage, repair and a destroyed event in Blueprint.
- **Multiplayer**: the server checks every change and replicates the pieces. The player who
  places a piece sees it at once.
- **Save**: one node saves every building to a slot or to bytes for your own save game. Pieces
  are saved by name, so a save survives moving the assets.
- **Prefabs**: a building kept as an asset, which a level places or a player builds whole.
- **Views**: first person, third person and from above, where the walls between the camera and
  the player lower and the storeys over them lift away.
- **The kit**: 53 pieces in a stylized look, walls in five finishes and roofs in three, and 34
  pieces of furniture and decor.

## What's in the zip

| Folder | What it holds |
|---|---|
| `Source/BuildingHousing` | The plugin itself: the builder component, buildings, pieces, catalogs, prefabs, zones, doors, save, the HUD and build menu. |
| `Source/BuildingHousingDemo` | The demo's character, materials chest and keys, and its `Demo*` console commands; the plugin itself adds none. Nothing of yours depends on it: to ship without it, give it `"TargetConfigurationDenyList": ["Shipping"]` in `BuildingHousing.uplugin` and add `/BuildingHousing/Demo` to **Directories to never cook** in Project Settings > Packaging. |
| `Content/Pieces` | The kit's 53 piece definitions (`PD_Foundation`, `PD_Wall`, `PD_Roof`, `PD_Bed`...) and their catalog, `DA_BldCatalog`. |
| `Content/Prefabs` | `PF_Cottage`, a furnished cottage three cells by two. |
| `Content/Meshes` | The pieces' meshes: `Structure`, `Furniture`, and `Demo`, the meadow's trees, rocks and props. |
| `Content/Icons` | The build menu's icons, one per piece. |
| `Content/Materials`, `Content/Textures` | The kit's one atlas material and texture, the ghost's material, glass and glow. |
| `Content/Demo` | The demo's level, `L_Demo`, and its guide's pictures. |

It needs the engine's **Enhanced Input** plugin, which it turns on with it. It runs on Windows,
Mac and Linux.

## The demo

`Demo/L_Demo` is a meadow with three cottages, a path and a plot by a materials chest. The
player starts with wood and stone to build a house of their own, from foundation to roof, then
furnish it, repaint it, and save it. A second player can join to build with them.

{% include figure.html src="demo-why.jpg" alt="The demo from behind the player: a wall's ghost in red over the path, the line Nothing holds it up under it, a wall with a window built on a foundation beside it, and the HUD at the bottom with the Wall, its cost and the keys." caption="A wall with nothing under it: the ghost turns red and says why." %}

1. In the Content Browser, [show the plugin's content](install.md#enable-it-in-your-project).
2. Open **Plugins > Building & Housing System > Demo > L_Demo** and press **Play**.

Walk with <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> and the mouse, run with
<kbd>Shift</kbd>. <kbd>B</kbd> starts building and stops; a click builds, the wheel picks the next
piece, <kbd>Q</kbd> and <kbd>E</kbd> turn it, <kbd>F</kbd> changes the mode, <kbd>Z</kbd> undoes
and <kbd>Tab</kbd> opens the build menu. <kbd>V</kbd> changes the view: behind, from above, first
person. At the chest, <kbd>E</kbd> takes more wood and stone. <kbd>F5</kbd> saves, <kbd>F9</kbd>
loads and <kbd>R</kbd> twice starts over; <kbd>F1</kbd> hosts and <kbd>F2</kbd> joins on the same
PC. A card at the left lists the controls (<kbd>I</kbd> hides it), and <kbd>G</kbd> opens a guide
to what to try. On a gamepad, D-pad down builds, the right trigger places, **Y** opens the menu
and the bumpers turn a piece.

<div class="gallery">
{% include figure.html src="demo-above.jpg" alt="The view from above into a cottage with its near walls lowered: a bed, a table, a chair, a hearth, a rug, a barrel and a potted tree, the player by the table and a chair's pale blue ghost beside them." caption="From above, the near walls lower." %}
{% include figure.html src="demo-menu.jpg" alt="The build menu over the village: the tabs Structure, Walls, Roofs, Furniture and Decor, the Furniture tab's pieces with their icons, the chair chosen with its cost, the finishes, and the buttons Build, Remove, Repaint, Move, Undo, Redo and Close." caption="The build menu, for a mouse or a gamepad." %}
</div>

The demo's player wears the Third Person template's mannequin when your project has it
(`/Game/Characters/Mannequins`), and is a plain figure otherwise. The plugin doesn't ship Epic's
mannequin.

## Where to go next

- [Install](install.md): from Fab to the plugin enabled in your project.
- [Quickstart](quickstart.md): building on the Third Person character, and a cottage in its level,
  in ten minutes.
- [How-tos](how-to.md): your own pieces, costs from your inventory, saving, prefabs, owners and
  zones, health, your own input and UI, the view from above.
- [Concepts](concepts.md): how pieces, catalogs, buildings, the builder and the server fit
  together.
- [Reference](reference.md): every Blueprint node, asset field and setting.
- [Troubleshooting](troubleshooting.md): when something doesn't do what it should.

Questions and bug reports are welcome in the listing's comments on Fab, or by email to
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
