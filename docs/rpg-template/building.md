---
layout: guide
title: "Building · Brookhollow: Cozy Farming RPG Template"
nav: Building
order: 6
permalink: /docs/rpg-template/building/
description: "The house plot on Brookhollow's farm: building a house there with Building & Housing System, paid for in logs and stone from the bag, and how the game wires it."
---

# Building

East of the farm's lane is a plot of cleared earth, where the player builds a house of their own
with [Building & Housing System](/docs/building-housing/). Every piece is paid for in logs and
stone from the bag, and the house is saved with the game.

{% include figure.html src="build.jpg" size="wide" alt="Over the hero's shoulder at the house plot, building: a timber-framed house on its foundations with its walls, doorway and half its red tiled roof, the other half's blue ghost where the next piece goes, and the building HUD at the bottom naming the Roof Top, its finish Tile and its cost Wood 2, over the keys Click Place, Q E Turn, Wheel Piece, F Mode, Tab Menu, Z Undo, Right click Done." caption="Building on the plot. While building, the HUD at the bottom is building's own." %}

## Build a house

1. Walk to the signpost at the plot's corner, by the cart, and press <kbd>E</kbd>.
2. Choose **Build here.** Building starts with the **Foundation**, its ghost where the camera aims:
   blue where it can go, red with the reason where it can't.
3. Click to place it. A house starts on foundations; walls, doorways and windows go on their
   edges, floors, roofs and stairs above.
4. Right-click when you're done.

| While building | Keyboard and mouse | Gamepad |
|---|---|---|
| Place | Left mouse button | Right trigger |
| Done | Right mouse button | B |
| Turn the piece | <kbd>Q</kbd>, <kbd>E</kbd> | LB, RB |
| Next, previous piece | Mouse wheel | D-pad right, left |
| Build, remove, repaint, move | <kbd>F</kbd> | X |
| The build menu: every piece, its finishes and cost | <kbd>Tab</kbd> | Y |
| Undo, redo | <kbd>Z</kbd>, <kbd>Y</kbd> | D-pad up |
| A storey up, down | <kbd>Page Up</kbd>, <kbd>Page Down</kbd> | |

While building, these keys are building's: the hotbar, the bars and the ability slots step aside
for its HUD, and what's in hand is put away until Done. Pieces go only on the plot. A piece taken
down, or undone, gives its cost back.

## Logs and stone

A piece's cost is in **Wood** and **Stone**: a foundation 4 stone, a wall 1 wood and 2 stone. The
bag pays them, wood as **Logs**; both are sold at Wren's store. Test with
`Inventory.Give Logs 40` and `Inventory.Give Stone 60`.

## How it's wired

| Where | What |
|---|---|
| `Core/BP_Plot` | The signpost: a talk, `Dialogue/Plot`, whose **Build here.** ends in the event `Build`, which calls the hero's `Build`. |
| `BP_Hero` | The **Builder** component, and the **Bld Cost Payer** interface: `Afford` checks a cost against the bag and hotbar, the events `TakeItems` and `RefundItems` take and give it. `BuildCosts` and `BuildItems` say which item pays each of Building's resources. `BuildMode`, on the Builder's mode changing, empties the hand while building (`Stowed`). |
| `L_Brookhollow` | The plot's **Bld Zone** (`PlotZone`, in the outliner's `Farm/Plot` folder), the only place pieces go. |
| **Project Settings > Plugins > Building & Housing System** | The system's catalog of pieces, **Require Zone** on, and no key to start building: the signpost starts it. |
| `Core/BP_RPGSave` | `Buildings`, every building's pieces, saved and loaded with the rest. |

In co-op each player builds from their own bag, and the server places the pieces.

To build anywhere, untick **Require Zone**; to start building with a key, give **Toggle Keys**
one (the system's is <kbd>B</kbd>, which the game uses for an ability). A second plot is a **Bld
Zone** where you want it, with a copy of `BP_Plot`. The pieces, their costs and the menu's tabs
are the catalog's: [Building & Housing's guide](/docs/building-housing/how-to/) adds pieces and makes a
catalog of your own.
