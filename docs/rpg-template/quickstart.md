---
layout: guide
title: "Quickstart · Brookhollow: Cozy Farming RPG Template"
nav: Quickstart
order: 3
permalink: /docs/rpg-template/quickstart/
description: "Plant a row, learn Bountiful, deliver the harvest, save the game and try co-op in the Unreal editor."
---

# Quickstart

Your first upgrade should pay off on the very next morning. Start in the
editor with [Brookhollow enabled](install.md) or unzip the Windows demo
and open `RPGDemo.exe`.

## Play from the title screen

In the editor, open **Plugins > Brookhollow: Cozy Farming RPG Template >
Maps > L_MainMenu** and press **Play**. Choose **New Game**.

{% include figure.html src="title.jpg" alt="Brookhollow title screen with New Game, Continue and co-op options." caption="New Game starts at the cottage. Continue loads your most recent save." %}

Press <kbd>Esc</kbd> or the gamepad **Menu** button for the first-day
notes and controls. Choose **Resume** to return to the field.

{% include figure.html src="notes.jpg" alt="The pause menu between a first-day guide and the keyboard and controller bindings." caption="The pause menu also opens Skills, the quest log and the map." %}

## Plant the first row

Read **Hale's first row** under the minimap. Find the field beside the
cottage. Face the next patch of ground and press the left mouse button
or <kbd>X</kbd> on the gamepad to work it. Repeat on three different tiles.

| Pass | Choose | What to look for |
|---|---|---|
| Till | <kbd>2</kbd> for the hoe | Three patches of worked soil |
| Sow | <kbd>5</kbd> for turnip seeds | One seed used on each patch |
| Water | <kbd>3</kbd> for the watering can | Dark soil and a marker pointing into town |

Use the mouse wheel or the shoulder buttons to cycle through hotbar slots.
Press <kbd>V</kbd> for a top-down view if you have trouble lining up the row.

{% include figure.html src="water.jpg" size="wide" alt="Three watered turnip tiles with the tracker pointing to Mayor Hale in town." caption="Follow the three counters under the minimap. Work the same three tiles on each pass." %}

## Find Hale and learn Bountiful

1. Follow the marker on the compass. Hold <kbd>Shift</kbd> to run or
   click and hold the left stick.
2. Talk to Mayor Hale with <kbd>E</kbd> or <kbd>Y</kbd>. Finish his
   dialogue. The reward gives you enough Farming XP for a skill point.
3. Press <kbd>K</kbd> or open **Skills** from the pause menu. Select
   **Farming**, choose **Bountiful** and confirm the point.
4. Check the tracker for **First Harvest**. Return to the cottage.

{% include figure.html src="hale.jpg" alt="Mayor Hale speaking to the player at the notice board." caption="Hale's lesson unlocks the next step. Bountiful adds one vegetable to every plant you pick." %}

{% include figure.html src="perk.jpg" alt="The Farming skill tree with Bountiful learned." caption="Look for Rank 1 / 1 beside Bountiful. A fuller basket completes when you confirm the point." %}

## Sleep and deliver the harvest

Interact with the bed and choose to sleep. You can turn in early. The
clock advances to 08:00, crops grow and the game saves.

Select an empty hotbar slot such as <kbd>9</kbd>, face a ripe turnip
and use the left mouse button or <kbd>X</kbd> again. With an empty hand
you pick the crop. Open the bag with <kbd>I</kbd>. Keep a turnip for Hale.

{% include figure.html src="morning.jpg" alt="Ripe turnips in the tilled row with a Ready to pick message." caption="With Bountiful, one turnip plant gives you two turnips. You only need one for Hale." %}

Talk to him again and choose to give him the turnip. Check your bag for
strawberry seeds. Put spare produce in the shipping bin for payment at
dawn, find Mara at the inn for a fishing job or visit Bram at the smithy
to start the mine storyline.

> [!TIP]
> Check the ground if the bag is full. A harvest drops at the field
> and a reward can land next to Hale. Clear a slot, then pick up the
> dropped stack with <kbd>E</kbd> or <kbd>Y</kbd>.

Choose **Save** from the pause menu after the delivery. Select a numbered
slot, return to the title screen and choose **Continue**. Check the seeds
and completed quest.

Sleeping updates a separate autosave. **Continue** opens the most recent
save of either kind. Use **Load** to return to a specific numbered slot.

[Change Hale's order](make-it-yours.md#change-hales-order) or
[look up the controls](reference.md#controls).

## Play with a friend in the editor

1. Open `L_Brookhollow` directly.
2. In the menu beside **Play**, set **Number of Players** to `2` and
   **Net Mode** to **Play As Listen Server**.
3. Press **Play**. Check that you see both characters at the farm.

{% include figure.html src="coop.jpg" alt="Two players in the village square, with a name above the guest." caption="Players share the farm and the clock. Each player tracks their own quests." %}

In the Windows game, the host chooses **Host Co-op**. On the second PC,
enter the host's address beside **Join Co-op** and join. Use `127.0.0.1`
only for a second copy running on the same PC.

The host saves the shared world and their character. Guests keep their
own bag, skills and quest progress for the current session.
[See what is shared](wiring.md#co-op).

## Package it

1. Set **Project Settings > Maps & Modes > Game Default Map** to `L_MainMenu`.
2. On Windows, install Visual Studio with **Desktop development with C++**
   to build the plugin. Choose **Platforms > Windows > Package Project**.
3. Open the packaged game and check that the title menu appears.
   Choose **New Game** to check the second map.

Use a Development build or the editor for [console commands](reference.md#console-commands).
The Shipping build has no console.
