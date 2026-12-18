---
layout: guide
title: "Set up a line · NPC Queue & Service Counters"
nav: Set up a line
order: 2
permalink: /docs/npc-queues/quickstart/
description: "Place a line in an Unreal level, admit an AI customer and send them to the first open counter."
---

# Set up a line

[Enable the plugin](index.md#install-the-plugin) and start with one
AI customer. The first test ends with that customer waiting at a
counter. You can build this in your own project using the Level
Blueprint.

## Place a line on a walkable floor

1. Choose **File → New Level → Basic** and save the level. Give the
   floor a clear area at least 20 metres square. Move the Player Start
   off the route, for example to (0, 800, 110).
2. In **Place Actors**, search for **Nav Mesh Bounds Volume** and drag
   one into the level. Size it so it crosses the floor and covers the
   entire route, including both counters and the exit. Build navigation
   and press **P**. The walking surfaces should be connected and green.
3. Drag **Service Line** from Place Actors onto the floor at (0, 0, 0).
   Keep the default rotation and scale. Name it `Service Line` in the
   Outliner. Select it with Game View off to see the route.

{% include figure.html src="places.png" size="wide" alt="Six turquoise waiting positions lead from Tail to Front. Two yellow paths fork towards counters A and B." caption="The arrows show which way the customers face. The capsule shows where to place your first customer." %}

{% include figure.html src="line.png" size="small" alt="The Service Line details show its waiting places and the first named counter." %}

**Waiting** lists floor positions from front to back. Each position
reserves room for one character, including a customer already called
to a counter. The default six positions admit six people in total.
Leave space between their capsules.

Each entry in **Counters** needs a unique **Name**. **Position** is
where the customer stands. Place a physical desk just beyond that point.
The defaults are A at (405, -245, 0) and B at (405, 245, 0). All points
use centimetres relative to Service Line. Turn or move the actor to
move the whole layout.

**Face Forward** turns waiting customers towards the front. With
**Face Counter** on, **Facing Yaw** of 0 faces the actor’s local +X
direction. Set it to 180 for a counter facing the other way.

## Give the customer a controller

Create a **Character** Blueprint called `BP_Customer`. Give it a visible
mesh, or use an existing AI character. In **Class Defaults** set
**AI Controller Class** to **AIController** and **Auto Possess AI** to
**Placed in World or Spawned**. Keep **Auto Possess Player** disabled.

Place one instance at (−200, −240, 100). Name it `Customer`. Check that
its capsule rests on the floor when you play. Pause any patrol or
[competing movement](recovery.md#hand-movement-to-the-line).

## Join the queue

Open **Blueprints → Open Level Blueprint**. Drag **Service Line** and
**Customer** from the Outliner into the graph. Pull a wire from the
Service Line reference and choose **Join**. Connect **Event BeginPlay**
to Join and the character to **Customer**. Branch on **Return Value**.
Print `Join failed` on False.

{% include figure.html src="join.png" size="wide" alt="BeginPlay calls Join on the placed Service Line with Customer. A false result prints Join failed." %}

Compile, save and play. The customer should walk to the first waiting
point, then to A and wait there. [Connect your checkout](checkout.md)
to finish their order. If Join failed, [check the controller and layout](recovery.md#when-join-fails).
