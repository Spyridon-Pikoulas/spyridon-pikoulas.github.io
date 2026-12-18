---
layout: guide
title: "Building · Brookhollow: Cozy Farming RPG Template"
nav: Building
order: 6
permalink: /docs/rpg-template/building/
description: "Build a house on the farm, set material costs, connect the inventory and save the house with the game."
---

# Building

The house plot is east of the farm lane. Bring logs and stone from Wren's
store. The game saves the house with the rest of the farm.

{% include figure.html src="build.jpg" size="wide" alt="A timber house on the plot with the next roof piece shown in blue." caption="The building controls show the selected piece, its finish and the materials you need." %}

## Build a house

1. Walk to the signpost at the plot's corner, by the cart, and press <kbd>E</kbd>.
2. Choose **Build here.** Aim at the ground to preview a **Foundation**.
   Blue means you can place it. A red preview explains what's in the way.
3. Click to place it. Add walls, doorways and windows along the edges.
   Snap floors, stairs and roofs above them.
4. Right-click when you're done.

| While building | Keyboard and mouse | Gamepad |
|---|---|---|
| Place | Left mouse button | Right trigger |
| Done | Right mouse button | B |
| Turn the piece | <kbd>Q</kbd>, <kbd>E</kbd> | LB, RB |
| Next, previous piece | Mouse wheel | D-pad right, left |
| Build, remove, repaint, move | <kbd>F</kbd> | X |
| Open the build menu | <kbd>Tab</kbd> | Y |
| Undo, redo | <kbd>Z</kbd>, <kbd>Y</kbd> | D-pad up |
| A storey up, down | <kbd>Page Up</kbd>, <kbd>Page Down</kbd> | |

The hero puts away the held item until you finish building. Pieces must
stay inside the plot. Removing a piece or undoing its placement refunds
the materials.

## Logs and stone

A foundation costs four stone. A wall costs one log and two stone.
The menu calls logs **Wood**. In the editor, try
`Inventory.Give Logs 40` and `Inventory.Give Stone 60`.

## How it's wired

| Where | What |
|---|---|
| `Core/BP_Plot` | The signpost: a talk, `Dialogue/Plot`, whose **Build here.** ends in the event `Build`, which calls the hero's `Build`. |
| `BP_Hero` | The **Builder** component calls the **Bld Cost Payer** interface. `Afford` checks the bag. `TakeItems` and `RefundItems` spend or return the materials. `BuildCosts` and `BuildItems` pair each resource with an item. `BuildMode` stows what you are holding. |
| `L_Brookhollow` | The plot's **Bld Zone** (`PlotZone`, in the outliner's `Farm/Plot` folder), the only place pieces go. |
| **Project Settings > Brookhollow > Building & Housing System** | The system's catalog of pieces, **Require Zone** on, and no key to start building: the signpost starts it. |
| `Core/BP_RPGSave` | `Buildings`, every building's pieces, saved and loaded with the rest. |

In co-op each player builds from their own bag, and the server places the pieces.

For a second plot, add a **Bld Zone** and duplicate `BP_Plot` beside it.
To allow building anywhere, turn off **Require Zone**. Assign a key under
**Toggle Keys** if you want to open the menu away from a signpost.
Brookhollow already uses <kbd>B</kbd> for an ability.

See [Building & Housing](/docs/building-housing/how-to/) to add pieces,
change their costs or create your own catalog.
