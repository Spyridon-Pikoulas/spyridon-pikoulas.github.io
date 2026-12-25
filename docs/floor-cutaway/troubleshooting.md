---
layout: guide
title: "Troubleshooting · Floor Cutaway"
nav: Troubleshooting
order: 7
permalink: /docs/floor-cutaway/troubleshooting/
description: "Fix missing menu entries, floating furniture, early floor switches and clicks that hit the roof."
---

# Troubleshooting

Start with the player whose view looks wrong. Select the building in the editor and check its box, then inspect the list for the piece you expected to disappear.

## The cutaway menu is missing

Stop Play. Place a **Floor Cutaway** in this level. Select a mesh actor and right-click in the level viewport. Look for **Cutaway** followed by the building’s actor label. Give the cutaways different names in the Outliner if several buildings share a map.

## Only one guest has a view

For the inn, choose **Play Standalone** with one player. In **Project Settings → Maps & Modes**, check **Use Splitscreen**. The inn adds the second local player at startup. In your own map, the cutaway uses the local player views your game creates.

## The roof stays on

Check **Enabled** and use **Select Assigned Actors** to inspect **Roof**. Make sure the cutaway origin sits on the floor and **Size** covers the interior. Use **Floor At** with the pawn’s feet position. A result of −1 means the feet are outside. Enter with a possessed pawn. Moving a detached camera inside does not move the pawn.

## A bed floats above the taproom

Use **Select Assigned Actors** to inspect **Upper Floor 1**. A prop’s origin can be a little above the landing. Select the missing props and assign them to that floor. If an attached item joined the group after assignment, repeat the assignment or add that item directly.

## I lose sight of the player on the stairs

Keep the stairs on the lower storey. [Adjust the transition](how-to.md#set-the-changeover-on-the-stairs) so the deck appears where the player clears the stair opening. A red outline means a height is out of order or outside the valid range. A wall on the player’s own floor remains visible. Check the camera angle and any spring-arm collision separately.

## Both floors disappear together

Check whether the two floors are part of the same actor. Separate the floors into different actors before assigning them. A single merged mesh, instanced mesh component or Blueprint actor containing both floors cannot be split by this tool.

## A click still hits the roof

Use [Trace Through Cutaways](how-to.md#click-through-the-roof) on the controller that owns the view. Print **Hit Actor** and **Hit Component** from the result. A separate blocking volume stays solid. Normal traces and the default Top Down movement query still use normal collision.

## The other player’s equipment hangs in the air

**Hide Players Above** covers the mesh components on another local pawn. A separate weapon actor, even when attached to a socket, owns its own components. Put the equipment mesh on the pawn if it should disappear with the wearer.
