---
layout: guide
title: "Take a payment · NPC Queue & Service Counters"
nav: Take a payment
order: 3
permalink: /docs/npc-queues/checkout/
description: "Connect a placed Service Line to a Blueprint checkout. Count each sale once and return the customer to their AI controller."
---

# Take a payment

Start with [one customer waiting at A](quickstart.md). In this example the
shop serves tea as soon as the customer reaches the counter. A line in
the Output Log represents one sale.

## Connect the placed actor

1. Select **Service Line** in the Outliner. Open the **Level Blueprint**.
   Right-click empty graph space and search for **On Ready** under the
   events for that actor. Choose the event for your placed line.
2. Drag **Service Line** from the Outliner into the graph again. This
   blue reference points to the exact instance that issued the ticket.
   Drag from its output and add **Complete**. Leave it connected to
   **Target**.
3. Connect the white execution wire from **On Ready** to **Complete**.
   Wire the event’s **Ticket** straight into **Ticket** on Complete.
4. Add a **Branch** after Complete. Connect **Return Value** to
   **Condition**. On True add **Print String** with `Tea sold`. Keep
   **Print to Log** enabled.

{% include figure.html src="checkout.png" size="wide" alt="The Service Line reference feeds Target on Complete. On Ready supplies Ticket. Only the True branch prints Tea sold." %}

Compile, save and press Play. Look for one `Tea sold` in
**Window → Output Log**. Replace Print String with your inventory
or sales update. Only charge on True. A second call with the same
ticket returns False.

## Send the customer away

**Complete** releases the customer. Without an exit instruction they
can stay at the counter and block the next order.

Select the same line and add **On Served**. Drag from **Customer** to
**Get AIController**, then from its result to **Move To Location**.
Connect the event’s white wire to the move. Connect **Make Vector** to **Dest**.
Use (640, 0, 0) on the clear floor. In your map use a reachable point beyond the
counter, clear of the incoming path.

{% include figure.html src="handoff.png" size="wide" alt="On Served passes Customer to Get AIController. Move To Location sends that controller to an exit on the floor." %}

If you prefer to record the sale from **On Served**, remove the
payment update from the True branch. Both signal the same sale.

## Know which event starts checkout

| Event | What to do |
|---|---|
| **On Called** | Light up the assigned **Counter**. The customer is walking. |
| **On Ready** | Start service. Keep the **Ticket** GUID with this order. |
| **On Served** | Send the customer away and resume your own AI. |
| **On Revoked** | Cancel the pending order for that GUID. A later call can have a new ticket. |

Each event supplies **Customer**, **Counter** and **Ticket**. If your
checkout plays an animation or waits for input,
[give each order its own ticket](payment.md).
