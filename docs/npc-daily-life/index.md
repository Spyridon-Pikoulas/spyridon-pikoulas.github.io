---
layout: guide
title: "NPC Behavior & Daily Life System"
guide: "NPC Behavior & Daily Life System"
nav: Overview
order: 1
permalink: /docs/npc-daily-life/
description: "The guide to NPC Behavior & Daily Life System, an Unreal Engine 5.6 to 5.8 plugin: NPCs that score what to do, keep a day plan on the game's clock, work, eat, sleep and talk at spots in your level, guard, fight and follow, with a debugger that shows why."
---

# NPC Behavior & Daily Life System

NPCs that live in your world, for Unreal Engine 5.6 to 5.8, as one C++ plugin with all of it
usable from Blueprint. Each NPC scores what it could do and does the best: work, eat, sleep, talk
with another, walk a street, patrol, chase or follow. A score panel over its head shows why.

**Get it on Fab:** [NPC Behavior & Daily Life System](https://www.fab.com/listings/91319bc6-b1a5-49ac-92d9-357d2c3e5412).

**Try it first:** the [playable Windows demo](https://github.com/heyheythere-games/npc-daily-life-demo/releases/latest) is free, about 310 MB; unzip it and run the exe.

{% include figure.html src="demo-panel.jpg" size="wide" alt="The demo town in the morning at the field, the farmhand sowing by the fence under a Sow the field bubble, and Tom the farmer's score panel: 09:30, Food 70%, Energy 85%, Social 55%, his plan Work 08:00 to 12:00, and his choices scored, Water the crops 0.92 first, Eat 0.20, Wander 0.12, Sit down 0.06, the rest at 0." caption="`Npc.Debug Tom`: the farmer's needs, his plan and every choice's score, as they change." %}

## What it does

- **A utility brain**: each NPC scores its behaviours a few times a second, from its needs, the
  hour, its day plan, the distance to a free spot, what it remembers and what it senses, and does
  the best. A little momentum keeps it from flickering between two close choices.
- **Behaviours as assets**: twenty ready ones, from Work, Eat and Sleep to Patrol, Chase and
  Follow, each a short list of steps. Copy one and change it, or write a step or a consideration
  in Blueprint.
- **Day plans** on the game's clock: sleep 22:00 to 06:00, work 08:00 to 17:00 with lunch at noon,
  by weekday and season if you like. The clock is the plugin's own or your game's.
- **Spots** in your level: an NPC walks to a free work, eat, sleep, sit or talk spot, takes it and
  does the behaviour there. Epic's Smart Objects serve as spots too.
- **Needs and memory**: food, energy and company fall by the hour and fill at spots; an NPC
  remembers who it saw, heard, was hurt by or helped, and forgets it slowly.
- **Conversations**: two NPCs at a talk spot talk in turns, line by line over their heads, from
  conversation assets you write, and pass on what they've seen. When the player talks to one,
  **Begin Talk** holds it facing them for your own dialogue system.
- **Paths and crowds**: a lane, a street or a wall walk drawn as a spline and walked end to end; a
  spawner that keeps an area's crowd by the hour; and NPCs far off or out of view animate and move
  less often, so a town holds a couple of hundred.
- **Senses and factions**: sight and hearing on AI Perception, a suspicion that rises to alarm,
  and factions that say who is friendly or hostile.
- **Guards, enemies and companions**: patrol, investigate a noise, call for help, chase, shove,
  take cover, flee when hurt; companions follow, wait and help. Your own attack and health plug
  in through an interface.
- **Motion by tag**: each behaviour names an animation tag, which plays your montages on your
  skeleton. Until you bind any, the plugin poses the mannequin's bones itself: bent to work,
  seated, asleep. It ships no animation of its own.
- **A glint** on what the player can talk to or use, a small sparkle each NPC or prop can carry
  and a game can turn off.
- **The debugger**: the score panel, a Gameplay Debugger category and `Npc.*` console commands.
- **Multiplayer and save**: the server runs the brains, clients see what each NPC does and says,
  and the clock and every NPC's needs and memory save into your own save game.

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
| `Content/Demo` | The demo town, its buildings and props, its market's spawner, and the farmer's, farmhand's, baker's, grocer's and crier's roles. |

It needs the engine's **State Tree**, **Gameplay State Tree**, **Smart Objects** and **Enhanced
Input** plugins, which it turns on with it. It runs on Windows, Mac and Linux.

## The demo

`Demo/L_Town` is a small town with ten people in it. Tom waters the field and Edda sows it, Mara
sells bread at her stall and Cole waits on his customers at his, Olin and Wren turn the well's
windlass and work at the workshop, and Hal the crier walks the lane south of the square. By day
visitors come in by the road to the market, a few at a time, and go again by evening. At noon the
townsfolk go to eat, in the evening two by two they talk at the well, and at night each walks home to a bed. Bram the guard
patrols and goes to look at noises, and Pip follows him. Up the pass between the hills, Vex the
bandit keeps a camp: go near it and he comes after you. At dusk the lamps and windows light.

{% include figure.html src="demo-town.jpg" alt="The baker's stall on market day from a few steps off: the baker behind her counter under Sell bread, and the shoppers before it each under Browse." caption="Near the camera, each villager's bubble says what they're doing." %}

1. In the Content Browser, open **Settings** and turn on **Show Engine Content** and **Show Plugin
   Content**.
2. Open **Plugins > NPC Behavior & Daily Life System > Demo > L_Town** and press **Play**.

Walk with <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> and the mouse, run with
<kbd>Shift</kbd>. <kbd>Tab</kbd> opens the score panel over whoever is nearest you, moving on to the
next as you walk, and <kbd>E</kbd>
that of the one you walk up to (a glint by the shoulder and an E prompt show when you're near enough),
<kbd>F</kbd> makes a noise the guard comes to see about, and <kbd>T</kbd> moves the clock an hour
on. <kbd>F5</kbd> saves the town, <kbd>F9</kbd> loads it and <kbd>R</kbd> twice starts over. A card
at the left lists the controls (<kbd>I</kbd> or D-pad down hides it), and <kbd>G</kbd> or D-pad right
opens a guide to what to try. In the console (<kbd>&#96;</kbd>), `Npc.Time 21` jumps to the
evening, `Npc.Speed 30` runs the day thirty times faster, and `NpcDemo.Crowd 200` fills the
town with two hundred people (`NpcDemo.Crowd off` goes back to the market's own). Its World Settings use the demo's own
game mode, so it plays the same in any project.

{% include figure.html src="demo-night.jpg" alt="The town at night: the square lit by lamp posts, windows glowing, Sleep over the houses where the villagers are in bed, and the guard on Patrol with his companion following." caption="At night the town goes to bed, each villager in their own house." %}

The villagers wear the Third Person template's mannequins when your project has them
(`/Game/Characters/Mannequins`), and plain stand-ins otherwise. The plugin doesn't ship Epic's
mannequins.

## Where to go next

- [Install](install.md): from Fab to the plugin enabled in your project.
- [Quickstart](quickstart.md): a villager who works, eats and sleeps in your own level, in fifteen
  minutes.
- [How-tos](how-to.md): your own character and animations, a behaviour of your own, conversations
  and your dialogue system, a crowd, a street to walk, guards and enemies, a companion, your game's
  clock or sky, saving, and the other heyheythere plugins.
- [Concepts](concepts.md): how brains, behaviours, roles and spots fit together.
- [Reference](reference.md): every Blueprint node, asset field, setting and console command.
- [Troubleshooting](troubleshooting.md): when an NPC doesn't do what it should.

Questions and bug reports are welcome in the listing's comments on Fab, or by email to
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
