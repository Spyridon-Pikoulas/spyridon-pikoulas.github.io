---
layout: guide
title: "First delivery · Team Lift"
nav: First delivery
order: 3
permalink: /docs/team-lift/quickstart/
description: "Place a case and a target in a Third Person map and print the load name once on the server."
---

# First delivery in Third Person

Move a case five metres and print its name when it lands. [Enable Team Lift](install.md) in a Third Person project and use two independently controlled players.

## Prepare the character

1. Open `BP_ThirdPersonCharacter`. Under **Components → Add**, search for **Team Carrier**. Add one component. Keep **Grip Key** set to <kbd>E</kbd> and **Use Movement Input** enabled. Compile and save.

    {% include figure.html src="carrier.png" alt="BP_ThirdPersonCharacter with TeamCarrier selected in Components. Its Grip Key is E and Use Movement Input is checked." caption="Add **Team Carrier** to the character. Keep **E** and **Use Movement Input** for the first run." %}

2. Select **Mesh** and check **Anim Class**. Open the Animation Blueprint it uses, normally `ABP_Unarmed`.
3. In **AnimGraph**, move **Output Pose** to the right. Right-click the empty space and add **Team Carry Pose**. Connect the previous final pose to **Source** and connect the new output to **Output Pose**. Compile and save.

    {% include figure.html src="pose.png" alt="In ABP_Unarmed, Control Rig feeds Source on Team Carry Pose. Its output feeds the Result pin on Output Pose." caption="**Control Rig → Team Carry Pose → Output Pose**. This optional pose fits the template’s Simple Quinn and Manny meshes." %}

## Mark out the lane

1. In the Third Person map, find a flat stretch of floor that blocks **Pawn**. If the map has one **Player Start**, duplicate it and move the copy a few metres away. Check that both starts are clear.
2. From **Place Actors**, drag in **Team Load**. Put its origin on the top surface of the floor. Keep scale at 1 and rotation at zero for this first run. Allow 2 m of clear floor on each side.
3. Place **Team Lift Target** on the same floor. Copy the load’s location and add `500` to X. Set **Delivery Id** to `Beacon` on both actors. Leave **Acceptance Radius** at 60 cm.
4. Mark the target centre with a decal or a thin, bright plane with **No Collision**. The orange editor outline is hidden during play.

{% include figure.html src="settings.png" alt="Team Load at X 0 and Team Lift Target at X 500. Both use the Delivery Id Beacon. The target accepts a 60 cm radius." caption="Use **Beacon** on both actors. Place the target 500 cm along X and keep the same floor height." %}

## Print the delivery

1. Select the **Team Lift Target** in the level. Open **Blueprints → Open Level Blueprint**.
2. Right-click in the graph and add **On Delivered** for the selected target. Wire its execution pin to **Print String**.
3. Drag from **Load** to **Get Display Name**. Connect **Return Value** to **In String**. Compile, then save the level.

{% include figure.html src="on-delivered.png" alt="In the FirstDelivery Level Blueprint, On Delivered runs Print String. Load feeds Get Display Name and its Return Value feeds In String." caption="Connect **On Delivered** to **Print String**. Use **Get Display Name** to print the name of the delivered load." %}

## Carry and lower

1. Start a listen server and connect a client. Use [separate computers](install.md#connect-two-computers) or independent input devices. The workshop’s arrow keys and second grip key belong to its own controller.
2. Stand beside opposite handles, halfway along each rail. Tap <kbd>E</kbd> once each. The first player waits. The second grip raises the case 34 cm.
3. Face both cameras along +X and hold <kbd>W</kbd> together. Release either player’s movement key to stop. Tap <kbd>E</kbd> on one player to lower the case short of the mark.
4. Take both handles again. Carry the centre of the case over the mark and lower it. The host sees the load name once. Both players can walk away.

{% include figure.html src="delivered.png" alt="Two Third Person characters stand with their hands free beside a lowered orange cylinder on a yellow marker." caption="A completed delivery with custom cargo. The default load is a box. The yellow marker is level art." %}

A successful delivery uses up this load and target. Restart Play to repeat it, or [open a door](how-to.md#open-a-door) from the same event.
