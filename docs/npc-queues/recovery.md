---
layout: guide
title: "Movement and recovery · NPC Queue & Service Counters"
nav: Movement and recovery
order: 5
permalink: /docs/npc-queues/recovery/
description: "Hand movement between your AI and the queue. Diagnose failed joins, reopen blocked counters and help a stranded customer."
---

# Movement and recovery

## Hand movement to the line

The line uses the character’s existing AI controller. Keep the same
controller in possession throughout the visit.

1. Pause the part of your behaviour tree, StateTree or Blueprint that
   issues movement. Let the previous move finish, or **Stop Movement**
   on the controller. Wait until **Get Move Status** is **Idle**.
2. Call **Join**. If it returns False, keep control of the character.
   On True, leave movement to Service Line. A path can finish several
   times during one visit. A move finishing does not mean checkout is
   finished.
3. After **On Served** or a successful **Leave**, send the customer
   to a safe destination and resume your AI. For a voluntary departure
   call **Leave** with that character, even while they are walking.
   If a ticket exists, **On Revoked** cancels it.

Closing a counter can also revoke a ticket. In that case the customer
still belongs to the line. Use **Position Of** to distinguish the cases.
A result of −1 means the character is outside. A result of 0 is first
in line, including while called to a counter.

## When Join fails

- Check **Has Valid Layout**. Keep at least one waiting point and
  one counter. Give each counter a different, nonempty name.
- Compare **Count** with the number of waiting places. In-progress
  orders count towards capacity. All counters may be closed while
  customers wait.
- Check that **Customer** is a valid Character with an idle AI controller
  in this world, outside every other line. A second Join for the same
  character fails. For spawned characters, wait for possession.

## When a route is blocked

**Stall Seconds** measures lack of progress while walking. Its default
is 2.5 seconds. A customer standing at a counter can wait for your
checkout longer than this.

| Event | Recovery |
|---|---|
| **On Counter Blocked** | The first stalled approach closes that counter and revokes its ticket. The customer retains their place and can take another open counter. Clear the route, then call **Set Counter Open** with that **Name** and **Open** checked. |
| **On Stranded** | A waiting point could not be reached, or this customer stalled again after a reroute. The line already released them. Check the character is valid, move them to a safe point and call **Join** again only after the route is clear. |

Press **P** and check for gaps in navigation between the customer and
the goal. Keep waiting points and standing positions out of counters,
walls and other capsules. The editor preview checks spacing. It cannot
prove that a path exists.

## When payment fails

Use the [original ticket on its issuing line](payment.md). Calling
Complete before **On Ready**, after cancellation or twice with the
same ticket fails. The character must still be at the assigned point
with the same controller. Do not charge on failure. If your game
interrupted an order and the character still belongs to the line,
use **Leave** before restarting their AI.

For help, [email support](mailto:spyridwn.pd@gmail.com) with your
Unreal version, a screenshot of the selected line, the controller’s
move status and the last event you received.
