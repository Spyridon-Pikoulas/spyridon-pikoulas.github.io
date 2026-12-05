---
layout: guide
title: "Quest & Dialogue System"
guide: "Quest & Dialogue System"
nav: Overview
order: 1
permalink: /docs/quest-dialogue/
description: "The guide to Quest & Dialogue System, an Unreal Engine 5.6 to 5.8 plugin for quests and branching dialogue, usable from Blueprint, replicated and saved."
---

# Quest & Dialogue System

Quests and branching dialogue for Unreal Engine 5.6 to 5.8, as one C++ plugin with all of it
usable from Blueprint. Dialogue is written as text scripts, quests are data assets, and both work
in multiplayer and save into your own save game.

**Get it on Fab:** [Quest & Dialogue System](https://www.fab.com/listings/8bcac035-c764-4695-9f78-80f9c12f7b16).

**Try it first:** the [playable Windows demo](https://github.com/heyheythere-games/quest-dialogue-demo/releases/latest) is free, about 300 MB; unzip it and run the exe.

{% include figure.html src="demo-talk.jpg" size="wide" alt="Mira the Herbalist, in a straw hat, greeting the player outside her hut in the demo village, her apprentice Pip between them, framed by the talk camera with bars above and below. The dialogue box at the bottom shows her portrait and her line." caption="The plugin's demo village: a talk framed by its own camera, Pip joining in, written as a text script." %}

## What it does

- **Quests** are data assets: a title, a description, and stages of objectives that run at once.
  A quest can require other quests or tags, give tags when it completes, repeat, and be tracked on
  screen. Every state is there: inactive, active, completed, failed and abandoned.
- **Branches**: an objective or a stage can lead to any stage, or end the quest, so one choice
  can open two paths with two endings. Scripts and Blueprints can ask which stage was reached.
- **Progress** comes from one node, **Report Quest Event**, with a gameplay tag and a count. Call
  it from anything in your game. A **Quest Trigger** actor covers "reach this place" objectives,
  and talking to a speaker covers "talk to" ones.
- **Dialogue** is a `.qds` text file: speakers, lines, numbered choices, jumps, and conditions on
  quests, tags and values. Lines can start and complete quests, give tags, count (`{Trust}`) and
  fire events for Blueprint. Scripts diff and merge in source control like code.
- **Staged talks**: a camera of the talk's own cuts between the speakers, close up, two-shot or
  over the shoulder, or to your own cameras and Level Sequences. Several people can speak in one
  talk, turning to whoever speaks, nodding, waving or pointing.
- **Timed** choices, stages and objectives, with the time left on screen.
- **A graph editor** draws each dialogue as nodes and writes every change back into its script,
  line by line; a quest's graph shows its stages, their paths and the dialogue lines that move it,
  and dragging a wire sets where a stage leads.
- **Ready-made UI**: a dialogue box with portraits and lines that type out, a quest log by
  state with a picture for each quest, a tracker and notices with sounds, each replaceable by
  your own Widget Blueprint.
- **A glint** on what the player can talk to or pick up, a small sparkle each NPC or item can carry
  and a game can turn off.
- **Gestures**: a script's `do give` and `do take` show a hand-over, `do anim` a nod, a shrug or
  your own montage, from the plugin's poses or your animations; a reach to the ground picks things
  up.
- **Multiplayer**: the server owns each player's quests and replicates them to that player only.
- **Save**: one node writes every quest, tag and value into your save game, and one reads them
  back.

## What's in the zip

| Folder | What it holds |
|---|---|
| `Source/QuestDialogue` | The plugin itself: quests, dialogue, the components, UI, save and multiplayer. |
| `Source/QuestDialogueEditor` | The editor's part: the `.qds` importer, the dialogue and quest graphs, the Quest entry in the Content Browser's menu, and the packaging rule for the settings' assets. |
| `Source/QuestDialogueDemo` | The demo's game mode and characters. Nothing of yours depends on it. |
| `Content/Input` | The input actions and the mapping context for talking and the quest log. |
| `Content/Glint` | The glint's material, `M_QDGlint`. |
| `Content/Sounds` | The typing babble, the choice click and the four quest notices' sounds. |
| `Content/Demo` | The demo village map, its quests, and its dialogues with their `.qds` scripts. |

It needs the engine's **Enhanced Input** plugin ([Install](install.md#enable-it-in-your-project))
and runs on Windows, Mac and Linux.

## The demo

The village above is the plugin's own map, `Demo/L_Demo`, with four people and three quests.

1. Show the plugin's content in the Content Browser ([how](install.md#enable-it-in-your-project)).
2. Open **Plugins > Quest & Dialogue System > Demo > L_Demo** and press **Play**.

Its World Settings use the demo's own game mode, so it plays the same in any project. **F1** hosts
a listen server and **F2** joins one on the same PC, to try multiplayer. **F5** saves the quests
and **F9** loads them; **Tab** or **J** opens the quest log, **G** the demo's guide, and **R** twice
starts over. A glint marks each person to talk to and each mushroom near enough to reach.

{% include figure.html src="demo-village.jpg" alt="The demo village from above at dusk: cottages, a well, a market stall and lit lamps along the paths, with Mira the Herbalist under her name plate and an exclamation mark, her apprentice Pip beside her, Bram the Gatekeeper by the stall, his plate half behind its roof, and Sela the Traveller by the logs on the right, her plate faint against the grass." caption="Mira, Bram and Sela each have a quest: **!** over a head means it can start, **?** that it is under way. Pip joins in when you talk to Mira." %}

## Where to go next

- [Install](install.md): from Fab to the plugin enabled in your project.
- [Quickstart](quickstart.md): a quest you can play in your own map, in fifteen minutes.
- [How-tos](how-to.md): kills, rewards, quest chains, a choice with two endings, timers, values,
  dialogue events, staging a talk, your own UI, glints, save, co-op.
- [Dialogue scripts](script.md): the `.qds` format, line by line.
- [The graph](graph.md): a dialogue edited as nodes, written into its script; a quest's stages,
  where each leads, and the lines that move them.
- [Reference](reference.md): every Blueprint node, setting and console command.
- [Troubleshooting](troubleshooting.md): when something doesn't happen as it should.

Questions and bug reports are welcome in the listing's comments on Fab, or by email to
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
