---
layout: guide
title: "Taking turns with Ada · NPC Behavior & Daily Life System"
nav: Talking in co-op
order: 6
permalink: /docs/npc-daily-life/dialogue/
description: "Connect NPC Behavior to Quest & Dialogue in Blueprint. Two players see Ada stop work, but only the one talking to her gets the line."
---

# Taking turns with Ada

The guest talks to Ada. Both players see **Talking** above her head,
but only the guest reads her line. The host can speak to her once she’s free.

<div class="gallery">
{% include figure.html src="ada-guest.jpg" alt="The guest sees Ada’s line about the miller’s grain and a Continue prompt." caption="Guest · The line stays open when the host tries to talk." %}
{% include figure.html src="ada-host.jpg" alt="The host sees Ada talking to the guest and a message that she’s busy." caption="Host · Ada is talking to someone else." %}
</div>

We tested this optional exercise in UE 5.6.1 with two separately sold plugins,
**NPC Behavior & Daily Life System** 1.2.0 and [Quest & Dialogue](/docs/quest-dialogue/) 2.4.0.
You can also [use your own dialogue system](how-to.md#hand-the-npc-to-your-dialogue-system).

## Give Ada one line

Enable both plugins. Follow [Ada’s Third Person quickstart](quickstart.md)
through **Build Paths**. Keep just one **NL Character** in the level.
Leave off the **Speaker Component** so the default **E** interaction
can’t bypass our check.

Save this as plain text in `Ada.qds`. Choose **All files** in Notepad so
the name doesn’t end in `.txt`. Drag it into the Content Browser.

<pre style="white-space:pre-wrap"><code class="language-qds">speaker Ada: Ada
Ada: The miller left a sack of grain for you. It's under my bench.
end</code></pre>

Open `BP_ThirdPersonCharacter`. In its Event Graph, add four **Custom Events**.
Select each, set **Replicates** in Details and tick **Reliable**. Compile.

| Events | Replicates |
|---|---|
| `AskAda`, `ReleaseAda` | Run on Server |
| `HearAda`, `AlreadyTalking` | Run on Owning Client |

## Ask on the server

1. Connect **G** Pressed to `AskAda`. In that server event, use **Get Actor
   of Class** with **NL Character**. Continue only when **Get Distance To**
   from **Self** to Ada is at most **360** cm.
2. From Ada, call **Get Brain → Get Talker**. Branch on **Is Valid**.
   If true, call `AlreadyTalking` and stop. A second **Begin Talk**
   could replace the guest.
3. Otherwise call **Begin Talk** on Ada’s brain with **Self** as **With**.
   Call `HearAda` only if it returns true.

{% include figure.html src="ada-reserve.png" size="wide" alt="AskAda checks distance and the existing talker before starting a talk with Self." caption="Self is the requesting character on the server. [Full-size graph](/docs/npc-daily-life/shots/ada-reserve.png)" %}

## Open on the owning client

1. In `AlreadyTalking`, use **Print String** with *Ada is talking to someone
   else.* This message is for development.
2. In `HearAda`, find Ada again. Connect **Get Player Controller** (index 0)
   to **Get Dialogue Subsystem**. Choose the node with a **Player** pin.
   The generic **QDDialogue Subsystem** node returned None in this setup.
3. Use that subsystem as the target of **Bind Event to On Dialogue Ended**,
   then **Start Dialogue**. Drag from the red **Event** pin to create a
   local custom event named `DialogueClosed`.
4. Set **Dialogue** to the imported `Ada` asset and **Speaker** to Ada’s
   actor. Call `ReleaseAda` from `DialogueClosed` and from the false branch
   of **Start Dialogue**.

{% include figure.html src="ada-open.png" size="wide" alt="HearAda binds DialogueClosed before starting the dialogue. Closing or failing to open calls ReleaseAda." caption="Both players have the script. Only the requesting player opens the window. [Full-size graph](/docs/npc-daily-life/shots/ada-open.png)" %}

## Let Ada go

In `ReleaseAda`, find Ada again on the server. On her brain, compare
**Get Talker** with **Self** using **Equal (Object)**. Only the true branch
calls **End Talk**. Compile and save.

{% include figure.html src="ada-release.png" size="wide" alt="ReleaseAda calls End Talk only if Get Talker still equals Self." caption="A late close from the guest leaves the host’s conversation alone. [Full-size graph](/docs/npc-daily-life/shots/ada-release.png)" %}

## Try both windows

In the Play menu choose **2 players** and **Play As Listen Server**.
Before starting, clear **Run Under One Process** in **Multiplayer Options**
so you can close the guest without closing the host.
Move both players within 3.6 m of Ada at her work spot.

1. Press **G** as guest. While the line is open, press **G** as host.
   Compare the two windows with the pictures above.
2. As guest, press **Space** once at **Continue** to close. If the line is
   still typing, press **Space** to reveal it and again to close.
   Ada returns to **Work**. The host can now press **G** and finish with
   **Space**.
3. To try a disconnect, run the guest in a separate process. Open the line
   again as guest and close that game. Wait for the server to detect the loss
   and remove the guest pawn. When Ada resumes **Work**, press **G** as host.

<div class="gallery">
{% include figure.html src="ada-work.jpg" alt="After the guest disconnects, the host sees Work above Ada." caption="Ada resumes work after the guest pawn disappears." %}
{% include figure.html src="ada-reopen.jpg" alt="The host now sees Ada’s line about the sack of grain." caption="The host can speak to her again." %}
</div>

## Beyond this example

This setup assumes one always-loaded villager, one dialogue and one local
player per process. For more villagers, keep a reference to the one the
server checked. **On Dialogue Ended** fires for other dialogues too.
Match its **Speaker** and the current session before releasing. If Ada
leaves to fight or the player moves away, handle **On Talk Ended** to
close the matching window.
