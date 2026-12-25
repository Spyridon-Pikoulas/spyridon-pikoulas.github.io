---
layout: guide
title: "A tea break with NPC Life · NPC Queue & Service Counters"
nav: A tea break with NPC Life
order: 6
permalink: /docs/npc-queues/tea-break/
description: "Use a Blueprint step to send a worker for tea, switch counters or cancel the order, then walk back to work with the same AI controller."
---

# A tea break with NPC Life

Send a worker for tea. Close the first counter and they’ll try the
second. Call them back to work and they’ll leave without paying.

<div class="gallery">
{% include figure.html src="tea-counter-b.jpg" alt="The mannequin stands at the green counter on the right, past the closed red counter." caption="After A closes, B serves the worker at the green stall." %}
{% include figure.html src="tea-returned.jpg" alt="The same mannequin is back at the work spot next to the orange tree on the left." caption="On the second visit the worker returns to the tree without a sale." %}
</div>

Use a Third Person project with [NPC Life](/docs/npc-daily-life/install/)
and [Service Queue](index.md#install-the-plugin) enabled. Play with
one local player. On each visit, the worker keeps the same AI controller
from departure to return. The stalls are optional scenery from Tea Market.

## Set up the worker

1. [Place a Service Line](quickstart.md#place-a-line-on-a-walkable-floor)
    at the origin. In **Counters**, clear **Open** for A and B.
2. Place an **NL Spot** at (−475, 220, 0). Set **Kind** to `NPC.Spot.Work`.
3. Make an **NL Behavior** data asset called `Work`. Set **Spot** to
    `NPC.Spot.Work` and leave **Steps** empty.
4. Create `BP_Shopper` from **NL Character**. Keep **NL AI Controller**.
    [Give the shopper a mesh](/docs/npc-daily-life/how-to/#use-your-own-character-and-animations)
    so you can see them walk. On **Brain**, leave **Role** empty and
    add only `Work` to **Behaviors**.
5. Add **Checkout** (Service Line object reference, **Instance Editable**)
    and **Outcome** (NL Step Result, default **Running**). Compile.
    Place the shopper at (−475, 220, 94) and pick your line for **Checkout**.

## Give the line control for one step

Create `STEP_Checkout` from [NL Step](/docs/npc-daily-life/how-to/#write-a-step-or-a-consideration-in-blueprint).
In each override use **Brain → Get Owner → Cast To BP_Shopper**.
On **Cast Failed**, return **Failed** from Start or Update. Use the
shopper as **Customer** and its **Checkout** as **Target**.

1. **Start** calls **Join**. Return **Running** on True and **Failed** on False.
2. **Update** returns the shopper’s **Outcome**. Leave movement to the
    line. An extra **Move To** can interrupt the trip.
3. **Event Stop** calls **Leave** only when **Interrupted** is true.
    This frees the place before the walk back.

{% include figure.html src="tea-stop.png" size="wide" alt="Event Stop passes Interrupted to the Branch. True calls Leave with Checkout as the Service Line and the shopper as Customer." caption="Leave the False pin empty. Service has already released the shopper on a successful order." %}

Make a second **NL Behavior** called `Tea`. Leave **Spot** empty,
turn **Loop** off and add `STEP_Checkout` as its only step.

## Connect the Level Blueprint

Drag the placed shopper and line into the **Level Blueprint**.
Add these events for the line. Check **Customer** is your shopper
before saving a ticket or changing **Outcome**.

| Event | Action |
|---|---|
| **On Ready** | If **Counter** equals `A`, save **Ticket** in `Ticket A`. Otherwise use `Ticket B`. Both variables are Guid. |
| **On Revoked** | Log the cancelled ticket. Keep **Outcome** at **Running** so the worker can try B. |
| **On Served** | Set **Outcome** to **Succeeded**. The next **Update** ends Tea and Work takes over. |
| **On Stranded** | Set **Outcome** to **Failed**. [Check the route](recovery.md#when-a-route-is-blocked). |

> [!NOTE]
> One ticket per counter works here because there’s only one shopper
> and one visit at a time. For overlapping orders,
> [keep a separate ticket for each order](payment.md).

## Try both endings

From **BeginPlay**, delay 1.5 seconds for the worker to settle.
Set **Outcome** to **Running** and call **Pin Behavior** on the
shopper’s Brain with `Tea`. Give them 5.5 seconds to walk to the
front, then use **Set Counter Open** to open A.

Add a Boolean called `Interrupt`. After saving **Ticket A**, delay
half a second and branch on **Interrupt**. Play once with each value.

1. **False · Finish at B.** Close A. **Position Of** stays at 0.
    Open B. After saving **Ticket B**, call **Complete** on the line
    with A’s old ticket, B’s new ticket, then B’s again. The results
    are False, True, False. Increment an integer called `Charges`
    only on True. You should see one sale.
2. **True · Call the worker back.** Pin `Work` on the Brain.
    **Count** falls to zero immediately. Wait half a second and call
    **Complete** with A’s ticket. It returns False.

{% include figure.html src="tea-payment.png" size="wide" alt="Ticket B goes to Complete on the placed Service Line. Its Return Value gates the addition of one to Charges." caption="Only the first accepted payment at B adds a sale." %}

Call **Unpin** on the Brain after the worker walks back. In this level
we waited 16 seconds after opening A for the sale and 12 for the
interruption. Adjust the delays if you change the walking distance.

To check the handoff, save the shopper’s **Get Controller** result
before pinning Tea. Compare it with **Get Controller** on return.
Both should point to the same controller.
