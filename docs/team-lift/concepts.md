---
layout: guide
title: "How it works · Team Lift"
nav: How it works
order: 5
permalink: /docs/team-lift/concepts/
description: "Understand the two grip positions, server movement checks and the conditions for delivery."
---

# How it works

The load keeps both players together. It takes over their positions while they hold the rails and hands movement back when they let go.

## Two sides and four directions

Look along the load’s local +X axis. Left is −Y and right is +Y. The standing points lie 112 cm either side of the centre. Either player can take either free side.

Approach within 90 cm of a free standing point. On grip, the Character snaps to that point and faces along the load. The workshop smooths the couriers’ visible movement into position.

For a smaller snap, [bind your own grip action](how-to.md#use-your-own-actions). Check the horizontal distance from your Character to **Get Stand Location** for the chosen side, then pass that load to **Toggle Grip**. Ignore Z for this check because the standing point is on the floor.

The first player waits. After the second grip, both players reach down and raise the case 34 cm in 1.1 seconds. The actor origin stays at floor height.

Each player supplies a world direction. The load uses the stronger horizontal axis in its own frame. If just one player stops, the group stops. If the players choose different directions, they must agree before it moves again. The case never pivots.

## Leave room to lower

The server checks space for the case throughout its lift, the occupied handles and the character capsules. Even a low block under a raised case can prevent a step. Both players must be able to set the case down along the route.

{% include figure.html src="blocked.png" alt="A red post stands in front of the left carrier. The case and the right carrier have a clear path." caption="Left Blocked. Back up, then move sideways together until the whole group clears the post." %}

Use a static, level floor that blocks **Pawn**. Floor checks sample the centre and corners of the case, plus the centre and four points around each carrier’s feet. Keep the path within 2 cm of the starting floor height. Narrow holes can fall between samples. Use solid barriers at dangerous edges. Avoid ramps, stairs and moving platforms.

## When a delivery counts

Either player can lower the load. Releasing during the lift cancels the attempt. After a full lift, the server checks clearance when the case reaches the ground and picks the nearest unused target with a matching **Delivery Id** within tolerance.

A miss frees both players and leaves the load available. A match also frees them, then fires **On Delivered**. The target and load stay delivered for their lifetime. Save the outcome separately if it should survive travel or a reload.

## What the guest sees

The server sends both carriers, their directions, the load position and the lift phase together. A guest may see the last accepted step arrive after the host stops. The target’s **Delivered** flag replicates. The event itself runs on the server.

If a guest disconnects, the other player can walk away while the server keeps running. A replacement can take the free handle. Closing the listen host ends the session. Call **Interrupt Carry** on the server before a teleport or reset to free both players without awarding a delivery.
