---
layout: guide
title: "Quickstart · Brookhollow: Cozy Farming RPG Template"
nav: Quickstart
order: 3
permalink: /docs/rpg-template/quickstart/
description: "Playing Brookhollow: Cozy Farming RPG Template: from the title screen into Brookhollow, its first quest, both cameras, co-op in the editor, and a packaged game."
---

# Quickstart

Brookhollow played in the editor, from the title screen to the first quest, then with a friend,
then as a game of its own. Fifteen minutes, once it's [installed](install.md).

## Play from the title screen

1. In the Content Browser, open **Plugins > Brookhollow: Cozy Farming RPG Template > Maps > L_MainMenu**.
2. Click **Play** in the toolbar, then **New Game**.

    {% include figure.html src="title.jpg" alt="The title screen: Brookhollow in large letters over the village, which turns slowly behind it, and the buttons New Game, Continue, Load, Host Co-op, Join Co-op, Settings and Quit." caption="The title screen, Brookhollow turning behind it." %}

3. You start at the farm's door in the morning, with a sword, a hoe, a watering can, a rod,
   turnip seeds and a straw hat on the hotbar. Mayor Hale's letter is the first quest, at the top
   right: it walks you through the bag, the hotbar, the hat and the map.

    {% include figure.html src="farm.jpg" alt="The hero on the farm's path on the first morning, trees and a lamp post ahead, and the HUD with the three tracks' levels top left, the date and clock and the compass at the top, the minimap top right with the quest's steps under it, the hotbar, health, stamina and mana bars and the ability slots at the bottom." caption="The first morning: the tracks top left, the clock and compass, the minimap and the quest, the hotbar and the bars." %}

4. Do what the quest asks: <kbd>I</kbd> opens the bag, <kbd>1</kbd> and <kbd>2</kbd> take the
   sword and the hoe, drag the hat onto your head in the bag, and <kbd>M</kbd> opens the map.
5. Follow the marker on the compass and minimap to the square, and press <kbd>E</kbd> by Mayor
   Hale. His talk ends the first quest, starts the turnips and names who else needs a hand.

    {% include figure.html src="talk.jpg" alt="Mayor Hale close up, white-haired, his line in the dialogue box: Your inventory opens with I and the map with M. The hoe and the sword are on your hotbar, and the hat goes on your head." caption="A talk with Mayor Hale. Every line is in his script, `Hale.qds`." %}

From there the quests lead on: the turnips, Mara's fish, the shipping bin, Bram's woods and the
mine. <kbd>J</kbd> is the quest log, <kbd>K</kbd> the skill trees, <kbd>Esc</kbd> the pause menu
with **Save**. The [reference](reference.md#controls) has every key and the gamepad's buttons.

> [!TIP]
> Playing `L_Brookhollow` instead skips the title: you start a new game at the farm's door.
> **Continue** on the title screen loads the last save; the pause menu saves into three slots.

## Both cameras

Press <kbd>V</kbd> to switch between the third-person camera and the top-down one, at any time.
Trees between the top-down camera and the hero fade out of the way.

{% include figure.html src="topdown.jpg" alt="The top-down view in Whisperwood: the hero from high above among slimes, a hit's damage beside him, the HUD the same as in third person." caption="The top-down camera, one key away." %}

## Play with a friend in the editor

1. Open `L_Brookhollow`.
2. Open the menu beside **Play**: set **Number of Players** to `2` and **Net Mode** to **Play As
   Listen Server**.
3. Click **Play**. Two windows open, the server's player and a client, each at the farm.

Each player has their own colours and their name over their head, their own bag, quests and
levels. Kills and the shipping bin count for every player, and anyone's bed ends the night for
all. [How Brookhollow is wired](wiring.md#co-op) says what runs where.

{% include figure.html src="coop.jpg" alt="Two players on the village street, seen from the host's third-person camera: the friend in blue beside the host, named Player 2, and the Discovered Brookhollow banner at the top." caption="Co-op: the friend in their own colours, with their name." %}

Between two PCs, the packaged game's **Host Co-op** opens the last save for others, and **Join
Co-op** joins the address typed beside it. Players on the internet need the host's port 7777
forwarded, or a VPN between them.

## Package it

1. Make the title screen the game's first map: **Project Settings > Maps & Modes > Game Default
   Map**, `L_MainMenu`.
2. **Platforms > Windows > Package Project** builds the game as it ships.

Packaging builds the plugin into the game, so it needs Visual Studio's C++ tools on Windows
(**Desktop development with C++**), as any project with a code plugin does; opening and playing in
the editor doesn't.

> [!NOTE]
> The [console commands](reference.md#console-commands) work in the editor's Play and in a
> **Development** build, the one **Package Project** makes unless you pick **Shipping** under
> **Platforms > Windows**. A Shipping build has no console.
