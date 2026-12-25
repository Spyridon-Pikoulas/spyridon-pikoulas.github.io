---
layout: guide
title: "How it works · Floor Cutaway"
nav: How it works
order: 5
permalink: /docs/floor-cutaway/concepts/
description: "See which parts of a building each local player sees and how the stair transition changes each view."
---

# How it works

Two guests stand in the same inn. One is downstairs in the taproom and the other is in the loft. Their cameras draw different parts of the same building.

## What each guest sees

| Player’s feet | Roof | Loft | Taproom |
|---|---|---|---|
| Outside | Visible | Visible | Visible |
| Inside, below the stair transition | Hidden | Hidden | Visible |
| Inside, at or above the transition | Hidden | Visible | Visible |

Visible means the cutaway leaves the piece alone. The loft floor can still block the view of a table below. Meshes hidden by your own controller stay hidden.

{% include figure.html src="swap.jpg" alt="Juniper in the taproom sees the stone floor. Mara upstairs sees the loft and its beds." caption="After the guests swap, the two views swap floors too." %}

While the loft is cut away, the downstairs guest would see the upstairs guest walking in midair. **Hide Players Above** hides the other local pawn’s meshes in that view. It leaves separate actors alone, including weapons spawned as actors, NPCs and remote players.

## Where the change happens

Set the actor’s origin on the ground floor. Its box reaches 30 cm below that point to allow for uneven ground. For a 280 cm flight, try **Show at Height** at 140 cm. The instant the player’s feet reach that height, the loft appears. Descend below it and the loft disappears.

The plugin uses the possessed pawn’s position minus its collision half-height along world Z. A camera on a spring arm can stay above the roof throughout. A jump across the transition also counts. The plugin measures height without asking which surface supports the player.

## What stays in the level

Each local game view skips its own list of mesh components. The roof and floors remain loaded. Pawns can still walk on them, and ordinary traces can still hit them. Use [Trace Through Cutaways](how-to.md#click-through-the-roof) to pick the floor the player sees.

The level stores the assignments. Play builds the mesh lists from those actors and updates the choice of floor for each view. There is no save slot, replicated visibility flag or change to the player’s materials. Scene captures and reflection captures keep their own views.
