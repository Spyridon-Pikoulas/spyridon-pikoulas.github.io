---
layout: guide
title: "Handle a delay · NPC Queue & Service Counters"
nav: Handle a delay
order: 4
permalink: /docs/npc-queues/payment/
description: "Keep both tills independent during a delayed Blueprint checkout. Close a counter mid-order and reject a late payment."
---

# Handle a delay

Tea takes three seconds to make. While A is brewing, B can start a
second order. A shared Ticket variable could let the first order
finish the second. Instead, spawn a small Actor for each order.

## Build BP_Payment

1. Create an **Actor** Blueprint called `BP_Payment`. Leave it empty
   of meshes and collision. Add `Line` of type **Service Line Object
   Reference** and `Ticket` of type **Guid**.
2. Select each variable and enable **Instance Editable** and
   **Expose on Spawn**. Compile so both pins appear when you spawn it.
3. From **Event BeginPlay** add a three-second **Delay**. After the
   delay, branch on **Is Valid** for Line. If invalid, destroy this
   payment actor.
4. On True call **Complete** on Line with the stored Ticket. Branch
   on its return value. Only True prints `Tea sold`. On False print
   `Expired ticket` for this test. Finish both paths with **Destroy
   Actor** targeting Self.

{% include figure.html src="wait.png" size="wide" alt="BP Payment waits for three seconds, checks the line and calls Complete with its own ticket. An invalid Line destroys the payment actor." %}

{% include figure.html src="payment.png" size="wide" alt="The True branch prints Tea sold and False prints Expired ticket. Both paths destroy the payment actor." caption="Continue from the same **Complete** node. This is the second half of the graph." %}

For a real checkout, replace the delay with your confirmation callback.
Keep the same Line and Ticket for that callback. Apply money and item
changes only after Complete succeeds.

## Start a separate order at each till

In the [Level Blueprint](checkout.md), disconnect **On Ready** from
the immediate Complete. Keep **On Served** connected to the exit move.

1. From On Ready add **Spawn Actor from Class** with **Class** set
   to `BP_Payment`.
2. Connect a placed **Service Line** reference to **Line**. Use **Get
   Actor Transform** on the same reference for **Spawn Transform**.
3. Connect the event’s **Ticket** to the spawn node’s **Ticket**.
   Compile and save both Blueprints.

{% include figure.html src="spawn.png" size="wide" alt="On Ready spawns BP Payment with the issuing actor as Line and the original Ticket. Get Actor Transform fills Spawn Transform." %}

## Cancel by ticket

Add **On Revoked** for the placed line. Print the revoked Ticket
as a string for this test. If your game shows a progress bar or
reserves goods, use that GUID to remove the matching order and
release its reservation immediately. A destroyed customer can arrive
as an invalid reference. You still have the ticket.

{% include figure.html src="revoke.png" size="wide" alt="On Revoked passes its Ticket through a Guid to String conversion to Print String." %}

The test deliberately lets the old delay finish. Its original ticket
must fail even when the customer has already received a new call.
Never look up a replacement ticket by customer or counter to finish a
previous order.

## Close A during checkout

Place a second customer at (−460, 220, 100). On the True branch of the
first **Join**, call **Join** for this second customer on the same line.
Check that both counters start open.

For this test only, connect **On Called** to a two-second **Delay**
and then **Set Counter Open** on Service Line. Set **Name** to `A` and
clear **Open**. This timer simply closes A. It holds no payment data.

{% include figure.html src="close.png" size="wide" alt="On Called waits two seconds then closes A on the placed Service Line." %}

Play on the clear floor. You should see a revoked GUID, one expired
ticket and two successful sales. B serves its customer, then the
customer who lost A. If A closes before anyone reaches it, increase
the test delay so closure happens after **On Ready** and before the
three-second payment ends.

Remove the test timer. Reopen A with **Set Counter Open** and **Open**
checked. See [recovery](recovery.md) for a counter that closes because
a character cannot reach it.
