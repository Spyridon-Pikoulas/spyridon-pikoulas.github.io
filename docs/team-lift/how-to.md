---
layout: guide
title: "Adapt a puzzle · Team Lift"
nav: Adapt a puzzle
order: 4
permalink: /docs/team-lift/how-to/
description: "Change the cargo, bind an input action, open a replicated door or animate a different rig."
---

# Adapt a puzzle

Start with a [working delivery](quickstart.md). Change one part at a time so you can test the result with both players.

## Fit a different case

1. In the Content Browser, choose **Blueprint Class → All Classes**. Search for `TeamLoad` and create a child named `BP_LampCase`.
2. Select the inherited **Cargo** component and choose your static mesh. Keep **Collision Presets** at **NoCollision**. **Load Collision** provides the blocking box.
3. Fit the mesh inside that box. Its full dimensions are **90 × 120 × 64 cm** along X, Y and Z. For the engine’s centred Cylinder, use relative location `0, 0, 0` and relative scale `0.9, 1.2, 0.64`. A mesh with its pivot at the base needs a relative Z of `-32` cm to sit on the floor.
4. Compile and replace the old load with the child. Keep the actor at unit scale and the handles at their default positions. Set **Delivery Id** to match your target.

{% include figure.html src="case.png" alt="The pair holds an orange cylinder between the original rails. A yellow target lies to their right." caption="The cylinder still uses the rectangular movement check. Test the corners as well as the visible rim." %}

## Use your own actions

Grip and movement are independent. You can change just one. Make these calls on the locally controlled Character’s **Team Carrier** component.

1. For a grip action, set **Grip Key** to **None**. In the Character Event Graph, connect your action’s **Started** to **Toggle Grip**. Leave **Load** empty to try the nearest reachable handle, or pass the load your interaction trace selected.
2. Keep the usual **Add Movement Input** calls running while held. If your game supplies a direction another way, untick **Use Movement Input** and call **Set Carry Input** with the world direction instead.
3. For an Axis2D action with a fixed lane, use **Get Carry Load** and check **Is Valid**. On **Triggered**, multiply the load’s forward vector by the action’s Y and its right vector by X. Add the results and pass that vector to **Set Carry Input**.
4. On both **Completed** and **Canceled**, send a zero vector. Keep your normal walking controls for when the player is free.

Use **Release Grip** for a separate cancel button. Connecting it to the end of a tap would immediately undo the grip.

## Show a prompt

1. In your HUD, read **Get Status** on the load. For **Waiting**, check **Get Carrier** for Left and Right. Prompt the other player to take the empty side.
2. For **Idle** or **Disagree**, show **Get Direction** for each side so the pair can see which inputs need to change.
3. For **Left Blocked** or **Right Blocked**, mark that side. For **Load Blocked**, point to the case. For **Unsupported**, prompt both players to step back from the edge.

## Open a door

1. In an Actor Blueprint, enable **Replicates** and add a **Movable** door mesh under the default scene root. Add a Boolean named `Open`, default false, with replication set to **RepNotify**.
2. In `OnRep_Open`, set the mesh’s relative location from **Open**. For a shutter starting at relative Z 0, use Z 280 when open and 0 when closed.
3. Add a public door event named `OpenDoor` that sets **Open** to true. Place the door in the level.
4. In the [target’s Level Blueprint event](quickstart.md#print-the-delivery), replace **Print String** with **Open Door** on a reference to that placed door. Test both views.

**On Delivered** runs once on the server. Blueprint’s **Set** node calls the RepNotify function there. Clients receive the new value and move their copy of the door. Use the door’s state if a player can join after delivery.

## Animate a different rig

1. On the game thread, read **Get Carry Load** and **Get Carry Side** from the carrier. With no valid load or side, blend back to the normal pose.
2. On the load, pass that side to **Get Grip Transform**. It returns the rail centre in world space with X along the handle. Convert to the space your IK solver expects. The left carrier grips with the right hand and the right carrier with the left.
3. Blend the reach with **Get Carry Progress**. The transform already follows the lift. Use **Get Lift Alpha** for secondary motion such as straightening the torso.

{% include figure.html src="grip.png" alt="A close view of Quinn’s fingers curling under the rail with the thumb on the other side." caption="For a custom hand, offset the palm from the centreline so the fingers can wrap around the rail." %}
