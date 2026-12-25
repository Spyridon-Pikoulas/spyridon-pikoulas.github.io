---
layout: guide
title: "NPC Queue & Service Counters"
guide: "NPC Queue & Service Counters"
nav: Tea Market
order: 1
permalink: /docs/npc-queues/
description: "Play the two-stall Tea Market in Unreal Engine. Interrupt a call, check the ledger and build a queue for your own AI customers."
---

# NPC Queue & Service Counters

Six guests line up for tea. You serve Rose, the red stall. Mint pours
automatically. Close either counter while a guest is on the way and
watch them keep their place.

[Get it on Fab](https://www.fab.com/listings/64d5627f-ceae-4fa9-893d-c2ac3b819ab6) ·
[Play the Windows demo](https://github.com/heyheythere-games/npc-queues-demo/releases/latest) · [Set up a line](quickstart.md) · [Connect a checkout](checkout.md)

{% include figure.html src="market.jpg" size="wide" alt="Six guests in the tea garden. Juniper and Bram walk to the Rose and Mint stalls while four more guests wait in line." %}

## Launch Tea Market

**Windows demo.** Download the ZIP from the release, extract the whole
archive, open the **TeaMarket** folder and run **TeaMarket.exe**.
You can play without installing Unreal Engine.

**Unreal project.** [Install the plugin](#install-the-plugin), open
the Content Browser and turn on **Show Plugin Content** in Settings.
For a Launcher installation, also enable **Show Engine Content**.
Select **All**, search for `L_TeaMarket` and open the map under
**Demo → Market** in the plugin. Press **Play** with one player.

## Interrupt a call

1. Press **Space** to open the market. While the prompt reads
   **Juniper is on the way**, press **1** to close Rose. Watch Juniper
   turn back. Mint can still serve Bram.
2. Press **L** to send the last waiting guest away. Press **1** to
   reopen Rose. Juniper can take a new ticket.

{% include figure.html src="closed.jpg" size="wide" alt="Rose is closed and the message says Juniper kept their place. Mint remains open." %}

## Interrupt a pour

1. When the gold bar starts filling under Mint, press **2** to close
   the stall mid-pour. Press **2** again to reopen it. The original
   pour still has its old ticket.
2. Each time the gold **Serve** prompt appears, press **Space** once
   to pour at Rose. After four seconds of play, press **Tab** to open
   the ledger. It pauses the round. Close it with **Tab** to continue.

At the end, check the ledger again. Closing Rose and Mint voided
two tickets. Only Mint had started a pour, so there is **one late
payment rejected**. With one guest sent away, five receipts settle
the round.

{% include figure.html src="ledger.jpg" size="wide" alt="The Tea ledger lists five paid guests and Moss as Left. The totals show two voided tickets and one late payment rejected." caption="Ticket numbers skip the cancelled calls. Each paid guest has one receipt." %}

## Controls

| Action | Keyboard | Gamepad |
|---|---|---|
| Open market, serve Rose or start another round | Space or Enter | A |
| Close or reopen Rose | 1 | LB |
| Close or reopen Mint | 2 | RB |
| Send the last waiting guest away | L | X |
| Open or close the ledger | Tab | Y |
| Pause or resume | P or Esc | Menu or B |
| Choose a menu option | Up or Down | D-pad Up or Down |
| Confirm | Enter or Space | A |

You can also click the buttons. The menu offers **Resume**, **Restart
round** and **Quit**. In the editor use **P** for the menu, as **Esc**
can stop play.

## Install the plugin

Install **NPC Queue & Service Counters** for your engine version from
the Fab Library in the Epic Games Launcher. Open your project, choose
**Edit → Plugins**, search for **NPC Queue**, enable it and restart.

{% include figure.html src="plugins.png" size="wide" alt="The Plugins panel shows NPC Queue and Service Counters 1.0.0 enabled, with the queue icon and Documentation button." %}

To see how the market works, select **Service Line** in the demo level.
The checkout in `Source/ServiceQueueDemo/Private/TeaDemo.cpp` keeps
the original ticket in a timer. It records a receipt when **On Served**
fires.

## Build your own

- [Place a line](quickstart.md) and admit an AI character.
- [Take a payment](checkout.md) and send the customer to an exit.
- [Handle a delay](payment.md) with a separate Blueprint actor for each order.
- [Recover a blocked route](recovery.md) and resume your own AI.
- [Send a worker for tea](tea-break.md) with NPC Life and bring them back to work.

For help, [email support](mailto:spyridwn.pd@gmail.com) with your Unreal
version and the last event or ledger entry you saw.
