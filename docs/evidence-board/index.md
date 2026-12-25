---
layout: guide
title: "Evidence Board"
guide: "Evidence Board"
nav: Play a case
order: 1
permalink: /docs/evidence-board/
description: "Connect illustrated clues in two mysteries, then build your own investigation and unlock a question in an Unreal Engine Blueprint."
---

# Evidence Board

Mara says she never left town on Friday. Two documents carry her name.
Which one challenges her story?

{% include figure.html src="ferry.jpg" size="wide" alt="Mara’s statement, a ferry ticket and a fishing permit on the investigation board. The notebook starts empty." caption="The last ferry starts with every clue in plain sight. You still have to connect the evidence." %}

**Evidence Board** adds local single-player investigations to an Unreal Engine
game. Keep your player controller, game mode and save system. The board
reports a deduction and the question it unlocks. Your game decides who can
answer it and what happens next.

[Get it on Fab](https://www.fab.com/listings/948540a5-b17f-46ff-8a0f-cbd7e7856da0) · [Play the Windows demo](https://github.com/heyheythere-games/evidence-board-demo/releases/latest) ·
[Build a third case](case.md) · [Unlock a question in Blueprint](blueprint.md) · [Save progress](blueprint.md#save-and-restore)

## Open the sample

In the [Windows demo](https://github.com/heyheythere-games/evidence-board-demo/releases/latest), run **EvidenceTryout.exe**. In an Unreal project, enable
**Evidence Board** in **Edit > Plugins** and restart the editor.

{% include figure.html src="plugins.png" alt="Evidence Board enabled in the Unreal Engine Plugins window." caption="Search for Evidence Board in Edit > Plugins." %}

In the Content Browser settings, enable **Show Plugin Content** and
**Show Engine Content**. Open **Evidence Board > Demo > L_Investigation**
and press **Play**. In Play In Editor, Esc may stop the game. Use the
on-screen buttons or play in **Standalone Game**.

## Make a connection

1. Right-click a card to read it. Use **Next clue** to compare details.
2. Select two different clues. In **The last ferry**, the second selection
   immediately tests whether the clues contradict each other.
3. Open **All notes** to review previous attempts and unlocked questions.
   An inconclusive link leaves the other clues available.
4. Choose **Cases > The Ruby Moon**. Here you also choose how two clues
   fit together. A deduction can reveal new cards.

<div class="gallery">
{% include figure.html src="inspect.jpg" alt="Mara’s statement open for a closer look." caption="Inspect a clue before committing to a link." %}
{% include figure.html src="opera.jpg" alt="The opening four cards of The Ruby Moon, with the notebook still empty." caption="The Ruby Moon asks you to compare two clocks." %}
</div>

## Controls and layout

| Action | Mouse and keyboard | Gamepad |
|---|---|---|
| Browse and select | Click or use arrows and Enter | D-pad and A |
| Next clue | E | RB |
| Inspect | Right-click or I | X |
| Move a card | Drag, or Space, arrows, Space | LB, D-pad, LB |
| Pan the desk | Drag empty space or use WASD | Right stick |
| Zoom | Wheel or + and − | RT and LT |
| Centre the view | Home or click the percentage | Press right stick |
| Reset the layout | End or **Reset layout** | Press left stick |
| All notes | Tab | Y |
| Back, then Cases | Esc | B |

Press **1–9** to select a numbered card or submit a numbered relationship.
Use the arrows or wheel to scroll notes. Centring returns to 100% zoom.
Resetting the layout also returns cards to their original places. Both
keep discoveries and deductions.

## Save a case

**F1** and **F2** switch cases. Each keeps its work in memory until you quit.
**F5** saves the active case to disk, including the layout. After relaunching,
choose that case and press **F9** to load it. Saving one case leaves the
other case’s save intact.

The **Cases** menu has the same save and load actions. **Restart this case**
clears the current board and keeps the last disk save. If you want it back,
load it before saving again.

[Open the solutions](solutions.md) for hints and answers to both mysteries.
For support, [email heyheythere](mailto:spyridwn.pd@gmail.com) with your engine version and the steps you tried.
