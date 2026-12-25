---
layout: guide
title: "Troubleshooting · Team Lift"
nav: Troubleshooting
order: 7
permalink: /docs/team-lift/troubleshooting/
description: "Find why an input, step, pose or delivery failed and how to get moving again."
---

# Troubleshooting

In your own map, read **Get Status** on the load. For a movement problem, also check **Get Direction** for Left and Right.

## Only one player can move

Two Play windows on one PC usually share keyboard focus. Try [the workshop](index.md#play-both-couriers) in **Play Standalone** with one player, or connect [two computers](install.md#connect-two-computers). In the network workshop each player uses <kbd>E</kbd> and WASD. Close any open Controls or Guide panel.

## E does nothing

Approach the middle of a free rail on foot. Bring the character’s feet within 90 cm of **Get Stand Location** for that side. The path into position must be clear. Check that the load origin sits on the floor and the floor blocks **Pawn**.

If **Waiting** appears, the first grip worked. Have the other player take the opposite rail. If a custom action immediately drops the case, clear **Grip Key** and call **Toggle Grip** only once on **Started**.

## The case lifts but will not move

- **Idle** means at least one side has stopped. With custom input, check **Use Movement Input** is off and the horizontal vector length reaches 0.2.
- **Disagree** means the two inputs resolve to different directions. Point both cameras along the lane and try forward together.
- **Left Blocked** or **Right Blocked** means the rail or character would hit something. Back up and sidestep together.
- **Load Blocked** can come from a low obstacle or ceiling. Check the [whole lift path](concepts.md#leave-room-to-lower).
- **Unsupported** means a floor sample failed. Move away from the edge and check floor collision and height.

{% include figure.html src="ledge.png" alt="The left character is at the edge of a grey platform while the orange case still has floor beneath it." caption="The case stops before the carrier steps off the edge. Both players can move back towards the middle." %}

## Hands miss the rails

Check the character’s active **Anim Class**. Place **Team Carry Pose** after the last Control Rig in that Animation Blueprint. Use the Simple Quinn or Manny proportions and the original handles. A missing finger or leg bone at the active level of detail can bypass the pose. [Use the grip transform](how-to.md#animate-a-different-rig) for another rig.

## The case is on the plate and nothing happens

Wait for the full lift before lowering. Compare the actor origins, including Z. Check the matching **Delivery Id**, the target’s **Acceptance Radius** and the plate’s collision. A visual marker should have **No Collision**. A previously delivered pair needs a fresh run.

If the host gets the event but the guest sees a closed door, [replicate the door state](how-to.md#open-a-door). A client never gets a local **On Delivered** callback.

[Email support](mailto:spyridwn.pd@gmail.com) with the Unreal version, which player saw the problem and the load status on both screens.
