---
layout: guide
title: "Ask Nia · Evidence Board"
nav: Questions and rewards
order: 3
permalink: /docs/evidence-board/blueprint/
description: "Use a deduction to unlock a dialogue button, award reputation once and restore an investigation with your own SaveGame."
---

# Ask Nia

After the player solves [The silent bell](case.md), let them ask Nia about
the clock shop. This example uses a standard Widget Blueprint. You can apply
the same check to a reply in your own dialogue system.

## Unlock the question

Create a **User Widget** called `WBP_Nia`. Add an Overlay containing a
Vertical Box. Align the box to the bottom centre with 100 bottom padding.
Place a Button called `AskNia` in the box and a Text Block called `Reply`
below it. Enable **Is Variable** on both.

- Add a Text Block inside the button with *Nia, could it have been the clock shop’s bell?*
  Use dark text on a light button. Start with **Is Enabled** off on the button.
- For `Reply`, write Nia’s answer, *Yes! I saw the clockmaker testing it.*
  Set its **Visibility** to **Collapsed**.

In the widget’s **Event Graph** wire these two events.

1. **Event Construct** calls **Set Is Enabled** on `AskNia`. To supply its Boolean,
   drag from **Get Owning Player Pawn** to **Get Component by Class**. Choose
   **Evidence Board Component** and call **Has Deduced** with **Rule Id**
   `other_bell`. Connect the result to **In Is Enabled**.
2. **On Clicked** on `AskNia` calls **Set Visibility** on `Reply` with **Visible**.

{% include figure.html src="ask-nia.png" size="wide" alt="The widget checks other_bell on Construct. On Clicked reveals Nia’s reply." caption="The button reads the current case whenever you open the conversation." %}

For a quick test, connect **N** Pressed on the character to a **Flip Flop**.

- **A** creates a fresh `WBP_Nia` with your controller as **Owning Player**.
  Save the widget reference, **Add to Viewport**, show the cursor and use
  **Set Input Mode Game and UI**.
- **B** removes the widget with **Remove from Parent**, hides the cursor
  and restores **Game Only** input.

Try talking to Nia before and after the deduction. Close her conversation
with **N** before opening the board.

<div class="gallery">
{% include figure.html src="locked.jpg" alt="A disabled question button in the Third Person template." caption="The question starts disabled." %}
{% include figure.html src="answer.jpg" alt="The enabled question and Nia’s reply about the clockmaker." caption="Once the proof is in the notebook, the player can ask." %}
</div>

## Award reputation once

In `BP_ThirdPersonCharacter` add an Integer `Reputation` and a Boolean
`BellRewardClaimed`, starting at zero and false.

1. Select the board component and click **+** beside **On Deduction**.
   Compare **Deduction** with the Name `other_bell`. Branch on the result.
2. From **True**, branch on `BellRewardClaimed`. From **False** on that
   second branch, set the flag true and add 10 to `Reputation`.

{% include figure.html src="reward.png" size="wide" alt="On Deduction checks the rule name and the reward flag before adding ten reputation." caption="A fresh investigation can reach the same deduction again. The saved flag protects a once-per-game reward." %}

**On Deduction** also supplies the authored question text. Use the ID for
logic so changing the wording leaves the reward intact. If several cases
share a listener, check **Active Case > Case Id** as well.

## Save and restore

Add an **Evidence Progress** variable to your SaveGame Blueprint, alongside
`Reputation` and `BellRewardClaimed`.

1. **Save.** Call **Capture Case** on the component. Store the result and both
   reward variables in the same save object, then call **Save Game to Slot**.
2. **Load.** After **Load Game from Slot**, cast to your SaveGame class. Call
   **Restore Case** with `DA_Bells` and the saved **Evidence Progress**. On
   success, copy the saved reputation and flag back to the character. Reopen
   the conversation to read the restored deduction.
3. **If restore fails**, display **Problem** and keep the save. The active
   case stays intact. Check the case ID, card IDs and the rules behind saved links.

Restoring refreshes the board without firing **On Deduction** or
**On Card Discovered**. Never award reputation from **On Board Changed**.
For multiple cases, keep a separate snapshot keyed by **Case Id**.

[Arrange the board and extend the case](layout.md).
