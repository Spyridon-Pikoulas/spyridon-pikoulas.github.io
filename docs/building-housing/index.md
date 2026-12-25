---
layout: guide
title: "Building & Housing System"
guide: "Building & Housing System"
nav: Overview
order: 1
permalink: /docs/building-housing/
description: "Build and furnish a cottage in the demo, then add construction, material costs, co-op and persistent houses to your own Unreal project."
---

# Building & Housing System

Start with a cottage in the meadow or take the building tools straight into
your game. The plugin works with **Unreal Engine 5.6, 5.7 and 5.8** in Blueprint
and C++ projects.

[Get it on Fab](https://www.fab.com/listings/81c502c8-36ff-4cce-a447-512dcdb33fa7) ·
[Download the Windows demo](https://github.com/heyheythere-games/building-housing-demo/releases/latest) ·
[Install the plugin](install.md) · [Build in the Third Person template](quickstart.md)

{% include figure.html src="demo-village.jpg" size="wide" alt="A tile-roofed cottage between two neighbouring houses in the meadow." caption="The cottages use the same pieces available in the build menu." %}

## Try the cottage plan

Unzip the demo and run **BuildingDemo.exe**. In the editor, [show plugin content](install.md#enable-it-in-your-project)
and open **Plugins > Building & Housing System > Demo > L_Demo**. Press Play.

1. At the starting plot, press <kbd>H</kbd> or the left trigger.
   The plan lines up the first foundation. Click or press the right trigger
   to place each piece.
2. Follow the preview through **28 pieces**. A complete shell costs **25 wood
   and 49 stone**. You start with 40 wood and 60 stone. Try the wheel or
   D-pad left and right to change a finish. Undo a wall and watch the plan
   offer it again.
3. To take a break, right-click or press gamepad **B**. Press <kbd>H</kbd> or
   the left trigger to resume. To build a different house, use free placement
   on a clear plot.

{% include figure.html src="demo-plan.jpg" size="wide" alt="A blue doorway preview on step 13 of the cottage plan. A window is already in place beside it." caption="The plan chooses the location. You choose the finish and confirm each step." %}

{% include figure.html src="demo-shell.jpg" size="wide" alt="The finished cottage with its gable, windows and door." caption="With a fresh supply of materials, completing the shell leaves 15 wood and 11 stone." %}

## Furnish the room

Open the build menu, choose **Furniture** and pick a table. Switch to the
overhead view. The walls nearest the camera lower so you can see the floor.
Try a chair beside the table and place a decoration on top.

<div class="gallery">
{% include figure.html src="demo-menu.jpg" alt="The Furniture tab of the build menu with a chair selected for one wood." caption="The menu shows the selected piece and its cost." %}
{% include figure.html src="demo-above.jpg" alt="A furnished cottage seen from above with the near walls cut away." caption="Check the space between the chair and the wall." %}
</div>

A red preview explains why the piece can’t go there. If you run out of
materials, stop building and walk to the chest by the barrels. Press
<kbd>E</kbd> or gamepad **X** to refill wood and stone.

{% include figure.html src="demo-why.jpg" alt="A wall preview in red over an unsupported edge." caption="For a wall, try the edge of a foundation. For a roof, start over a wall." %}

## Demo controls

| Action | Keyboard and mouse | Gamepad |
|---|---|---|
| Start or resume the cottage | H | Left trigger |
| Start or stop free building | B | D-pad down |
| Build menu | Tab | Y |
| Confirm placement | Left click | Right trigger |
| Cancel | Right click | B |
| Turn a piece | Q / E | Bumpers |
| Cycle pieces, or finishes in the plan and Repaint | Wheel | D-pad left / right |
| Build, remove, repaint or move | F | X |
| Undo | Z | D-pad up |
| Redo | Y | Redo in the menu |
| Third person, overhead or first person | V | Right stick click |
| Controls | I | View |
| In-game guide outside build mode | G | D-pad right |

**Save before experimenting.** Use <kbd>F5</kbd> to save and <kbd>F9</kbd>
to restore buildings and materials. Save and load work in solo play or on
a host with no connected guests. **Pressing R twice or Menu twice deletes
the demo save and restarts.**

For local co-op, <kbd>F1</kbd> starts a fresh listen server.
Use <kbd>F2</kbd> in a second copy on the same PC. Both players can help
on the same cottage. Guests start with fresh supplies each time they join.
The demo gives new builds **Build** access. In your own
project, new houses start as **Owner Only** by default.

## Bring it into your project

| Goal | Start here |
|---|---|
| Add a builder to an existing character | [Quickstart](quickstart.md) |
| Use your own meshes and menus | [Piece definitions](how-to.md#make-a-piece-of-your-own) · [Widgets](how-to.md#use-your-own-ui) |
| Show the next piece in a plan | [Preview Placement](how-to.md#guide-the-next-placement) |
| Set prices and building permissions | [Inventory](how-to.md#make-pieces-cost-items) · [Access](how-to.md#let-others-use-or-build-on-a-house) · [Plots](how-to.md#let-players-build-only-in-zones) |
| Restore a house after quitting | [Save and load](how-to.md#save-and-load) |
| Understand support and replication | [Concepts](concepts.md) · [Blueprint reference](reference.md) |

## What ships in the plugin

- **BuildingHousing** contains the builder, placement rules, building actors,
  doors, zones, prefabs, saves and UMG widgets. **BuildingHousingDemo** contains
  the playable example. Enhanced Input supplies the default bindings.
- **Content/Pieces** holds the 53 definitions and `DA_BldCatalog`.
  **Content/Prefabs** holds `PF_Cottage`, a furnished three-by-two cottage.
  Meshes, icons, materials and textures each have their own folder.
- **Content/Demo** holds the meadow level and the in-game guide pictures.
  In Blank projects you build as the included adventurer. If your project
  has Quinn and her Third Person animation, the demo uses them instead.

[Troubleshooting](troubleshooting.md) · [Version history](changelog.md) ·
[Email support](mailto:spyridwn.pd@gmail.com)
