---
layout: guide
title: "NPC Behavior & Daily Life System"
guide: "NPC Behavior & Daily Life System"
nav: Overview
order: 1
permalink: /docs/npc-daily-life/
description: "Build daily routines for Unreal Engine NPCs. Deliver bread in the sample town and see how needs, schedules and the player change a villager’s choices."
---

# NPC Behavior & Daily Life System

Give characters a routine and let them respond to the world around them. In this Unreal
Engine 5.6–5.8 plugin, each NPC weighs up its needs, schedule and available places.
Open the score panel to see why it chose one activity over another.

[Get it on Fab](https://www.fab.com/listings/91319bc6-b1a5-49ac-92d9-357d2c3e5412) · [Play the Windows demo](https://github.com/heyheythere-games/npc-daily-life-demo/releases/latest) · [Build your first villager](quickstart.md)

{% include figure.html src="demo-panel.jpg" size="wide" alt="The farmer’s score panel in the field shows his needs, schedule and competing activities." caption="Inspect Tom while he works. Change his Food level and see how lunch competes with watering the crops." %}

[See how Tom’s lunch score is calculated](concepts.md#why-tom-waits-for-lunch).

The [1.2.1 demo](changelog.md) includes the new seated pose and upstairs arrival check. Check the version in **Edit → Plugins** before using those changes in your project.

## What it does

A **Role** gives an NPC a set of possible behaviours and a schedule. Its **Brain**
scores those options. A **Spot** gives it somewhere to act. A baker and a farmer can
use the same logic with different workplaces, props and animations.

| To build | Start with |
|---|---|
| A villager who works, eats and sleeps | [Third Person quickstart](quickstart.md) |
| Two residents with their own beds and jobs | [Use the separately sold Village Generator](/docs/village-generator/residents/) to assign new places when the layout changes. |
| A shopkeeper with opening hours | [Read the schedule](how-to.md#show-a-shopkeepers-hours) and [reserve a stall](how-to.md#keep-a-spot-for-one-role) |
| A conversation that reacts to the player | [Hand off to dialogue](how-to.md#hand-the-npc-to-your-dialogue-system) and [use memories](concepts.md#needs-and-memory) |
| Two players taking turns with Ada | [Connect Quest & Dialogue in Blueprint](dialogue.md) using the separately sold plugin. |
| A guard on patrol | [Throw a decoy](how-to.md#distract-a-guard) · [Patrol routes](how-to.md#set-up-guards-and-a-patrol) · [Moving gates](how-to.md#route-a-guard-around-a-moving-gate) · [Senses](concepts.md#senses-alarm-and-factions) |
| A market with visitors | [Schedule a crowd](how-to.md#fill-an-area-with-a-crowd) |
| A farmer who remembers you after his field unloads | [Play Lunch Run](#lunch-run) · [Set up a resident](how-to.md#keep-one-resident-across-streamed-levels) |
| A character with custom animations | [Assign a mesh and anim set](how-to.md#use-your-own-character-and-animations) |

Use the supplied C++ classes from Blueprint or extend them in code. The brains run
on the server. Your project can supply its own [clock](how-to.md#run-the-npcs-on-your-games-clock)
and [save game](how-to.md#save-and-load-the-npcs).

## What's in the zip

| Folder | What it holds |
|---|---|
| `Source/NPCLife` | The plugin itself: the brain, behaviours, roles, spots, the clock, the NPC character, the widgets, save and multiplayer. |
| `Source/NPCLifeStateTree` | A State Tree task that runs an NPC behaviour, an alert condition, and a step that runs a State Tree. |
| `Source/NPCLifeSmartObjects` | Smart Object slots used as spots. |
| `Source/NPCLifeDemo` | The demo's villager, walker, keys and game mode. Nothing of yours depends on it. |
| `Content/Behaviors` | The twenty behaviours, `BH_Work` to `BH_Talk`. |
| `Content/Conversations` | Three conversations the villager holds: `CV_Greeting`, `CV_Weather` and `CV_Gossip`. |
| `Content/Roles` | Five roles: `R_Villager`, `R_Guard`, `R_Bandit`, `R_Companion` and `R_Visitor`. |
| `Content/Icons` | Seventeen icons the behaviours show over heads and on the panel. |
| `Content/Glint` | The glint's material, `M_NLGlint`. |
| `Content/Demo` | The town (`L_Town`), Lunch Run (`L_Lunch`, `L_Field` and `L_Inn`), buildings, props, market spawner and villagers’ roles. |

It needs the engine's **State Tree**, **Gameplay State Tree**, **Smart Objects** and **Enhanced
Input** plugins, which it turns on with it. It runs on Windows and Mac.

## The demo

Run the free Windows demo or open **Plugins > NPC Behavior & Daily Life System >
Demo > L_Town** in the [Content Browser](install.md#enable-it-in-your-project) and press **Play**.

{% include figure.html src="demo-town.jpg" size="wide" alt="Mara at the bread stall with market shoppers." caption="The baker works behind the counter. Market visitors claim places in front of it." %}

### Take bread to the field

1. Walk up to Mara at the bakery and press <kbd>E</kbd> or **Y** to speak to her.
2. Follow the distance hint to Tom and Edda. If they have left the field, they may be eating. Press <kbd>Tab</kbd> or **View**
   near a worker to read their plan, needs and scores.
3. Face each worker and press <kbd>E</kbd> or **Y** to give them a loaf. Compare Food and the score for eating with the values you saw
   before the delivery. Keep watching to see which job they choose next.

{% include figure.html src="demo-delivery.jpg" size="wide" alt="Tom in the field with 100% Food, a Helped Player memory and an Eat score of zero." caption="After the delivery, check Memory for Helped Player. Close the panel and speak to Tom again." %}

### Change the time

Advance one hour with <kbd>T</kbd> or **X**. At the end of the workday, watch for
conversations at the well. Come back after dark to see the town go to bed.

{% include figure.html src="demo-night.jpg" size="wide" alt="The market square after dark with lamps and lit windows." caption="The lamps follow the same clock as the villagers." %}

### Try a different interruption

Near the square, run into the crates or press <kbd>F</kbd> or **B** to make a noise.
Look for the question mark above Bram. Inspect his scores as he switches from patrol to investigation.

### Save the town

<kbd>F5</kbd> saves the errand, clock, villagers' needs, memories and positions,
along with your own position and view. <kbd>F9</kbd> restores them. Loose crates stay
where they fell. Pressing <kbd>R</kbd> or **Menu** twice deletes the demo save and restarts.

In multiplayer the host handles deliveries, time, scores and saves.
Press <kbd>I</kbd> for controls and <kbd>G</kbd> for the illustrated guide.

The Windows demo and Third Person example use the template’s mannequins. In a Blank
project the town uses simple coloured figures with hats, so you can test the routines
without importing characters. The plugin includes no Epic mannequins or animation clips.

### Lunch Run

Save your progress before switching maps. Press <kbd>L</kbd> or **D-pad Up** twice
to switch between the town and Lunch Run, or open **Demo > L_Lunch** in the editor.
Each map has its own save.

1. As host, take one loaf from Mara and give it to Tom in the straw hat. Use
   <kbd>E</kbd> or **Y** to speak. Press <kbd>F5</kbd> in the field after the delivery.
2. Press <kbd>T</kbd> or **X** to wait until noon. Meet Tom at the round table
   outside the inn. Speak to him again. He offers you half the loaf.
3. Press <kbd>F9</kbd> to return to the field. Wait until noon again. Tom still
   remembers your delivery.

{% include figure.html src="demo-lunch.jpg" size="wide" alt="At noon by the inn, Tom says he saved you half the loaf." caption="After reloading the field save, Tom still recognises the delivery at the inn." %}

The town stays visible. Tom’s work spot unloads before his lunch spot loads.
[See how to keep his memory across the two levels](how-to.md#keep-one-resident-across-streamed-levels).

## Where to go next

[Install](install.md) and follow the [quickstart](quickstart.md) for a working villager.
Then [give a witness a memory](witness.md) and ask who took the bread.

[Concepts](concepts.md) explains the scoring model. The [how-tos](how-to.md) cover
integration. For individual settings, see the [reference](reference.md) or
[troubleshooting](troubleshooting.md).

Questions and bug reports are welcome in the listing's comments on Fab, or by email to
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
