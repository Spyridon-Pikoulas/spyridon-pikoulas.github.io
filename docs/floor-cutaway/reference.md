---
layout: guide
title: "Reference · Floor Cutaway"
nav: Reference
order: 6
permalink: /docs/floor-cutaway/reference/
description: "Look up Floor Cutaway settings, Blueprint nodes, C++ names and the Level Editor selection tools."
---

# Reference

Use one **Floor Cutaway** actor per building. All dimensions below are local centimetres. The actor’s rotation and scale set how the box fits into the world.

## Building settings

{% include figure.html src="settings.png" alt="Details filtered to Cutaway. Size, Roof, Upper Floors, Hide Players Above and Enabled appear together." caption="Select the building and search for **Cutaway** in Details. Expand a floor to see **Show at Height** and **Pieces**." %}

| Setting | Default | Effect |
|---|---|---|
| Size | 1000 × 1000 × 600 | Full X and Y span centred on the origin. Z extends up from ground level. The box also reaches 30 cm below ground. |
| Roof | Empty | Mesh actors to hide at every indoor height. |
| Upper Floors | Empty | Entries in ascending order. The first entry is Upper Floor 1. Ground needs no list. |
| Show at Height | 140 | Feet at this height or higher see this floor. Each value must exceed the preceding one and stay below Size Z. |
| Pieces | Empty | Actors belonging to one upper floor. Include the deck, walls and furniture. |
| Hide Players Above | On | Hide the mesh components of other local pawns on higher floors in this box. |
| Enabled | On | Turn off to suspend this building’s cutaway and its effect on the trace. |

Each actor belongs to one list in a building. All of its mesh components go together. Use separate actors for pieces that need to appear at different times.

## Runtime nodes

| Node | Result |
|---|---|
| Floor At | Supply a world-space feet position. Returns −1 outside, 0 on the ground floor, 1 on the first upper floor and so on. This geometric query works even when **Enabled** is off. |
| Refresh Pieces | Rebuild this actor’s cached mesh lists during play. Call after replacing mesh components or changing the assigned actors in code or Blueprint. |
| Trace Through Cutaways | Return true and fill **Out Hit** for the first blocking Visibility hit from **Start** to **End**. Both points are in world space. **Player** must be a local Player Controller. **Trace Complex** defaults to on. |

The trace skips mesh components hidden by that player’s cutaways. An invalid or nonlocal controller returns false. Ordinary blockers still apply. [Connect the node to a mouse click](how-to.md#click-through-the-roof).

For C++, add `FloorCutaway` to your module dependencies. Include `FloorCutaway.h` for `AFloorCutaway` and `FFCUpperFloor`, and `FloorCutawayLibrary.h` for `UFloorCutawayLibrary::TraceThroughCutaways`.

## Editor only

Right-click the selected actors in the level viewport and choose the submenu named for your cutaway. These tools run outside Play.

| Menu section or command | Result |
|---|---|
| Assign Selected Meshes | Move the selected mesh actors to the chosen list in this building. |
| Assign Including Attached Actors | Include the selected actors’ attached descendants at the time you assign them. This preserves the hierarchy. |
| Remove from Cutaway | Remove the selection from the building’s lists. |
| Use Selection Centre as Stair Transition | Use the centre of the selection’s combined bounds to set an upper floor’s height. This leaves the stairs on their existing list. |
| Select Assigned Actors | Select the members of a list. The number beside the name is the list size. |

Editor Utility Blueprints can call **Assign Pieces** with a building, an actor array and a floor number. Use 0 for the roof, 1 or higher for upper floors and −1 to remove. **Include Attached** defaults to off. The result is the number assigned or removed. These numbers differ from **Floor At**, where 0 means the ground floor.

**Set Transition From Actors** takes a building, an actor array and an upper floor number starting at 1. It returns false for an invalid selection or a height outside the available interval. Both editor nodes belong to `UFCEditorLibrary` in the `FloorCutawayEditor` module.
