---
layout: guide
title: "Brookhollow: Cozy Farming RPG Template"
guide: "Brookhollow: Cozy Farming RPG Template"
nav: Overview
order: 1
permalink: /docs/rpg-template/
description: "The guide to Brookhollow: Cozy Farming RPG Template, a complete Unreal Engine 5.6 to 5.8 game in one plugin to play and build on: farming, fishing, quests, villagers, combat, crafting, skill trees and a map, solo or co-op, in Blueprint and data."
---

# Brookhollow: Cozy Farming RPG Template

Brookhollow, a small and complete farm-and-adventure RPG for Unreal Engine 5.6 to 5.8, to play
for an hour and then make your own. It is one code plugin, for Blueprint and C++ projects: the
game is Blueprints and data in its content, and its systems are nine heyheythere systems as its
own C++ modules, with their source.

**Try it first:** the [playable Windows demo](https://github.com/heyheythere-games/rpg-template-demo/releases/latest)
is free, about 430 MB; unzip it and run `RPGDemo.exe`.

{% include figure.html src="square.jpg" size="wide" alt="Brookhollow's square from above on a spring morning: half-timbered houses round a cobbled square, market stalls, a well and villagers at their work, with the HUD's levels, compass, clock, minimap, quest and hotbar." caption="Brookhollow's square in the morning, its villagers at work." %}

## The game

- **Farm** your own fields by the cottage: till, sow, water, harvest, six spring crops with their
  own days to grow, and a shipping bin that pays at dawn.
- **Fish** the pond and the river: eight fish, each biting in its own place and hours, a cast, a
  bite and a reel to keep in the green.
- **The village** keeps its hours: ten villagers walk between home, work, meals and the square;
  the smith, the store, the inn, the bakery and the herbalist trade while their keeper is at work.
- **Quests**: twelve, in two chains, given in talks written as text scripts, with a branching
  choice, a tracker, a log and a marker on the map for each step.
- **Fight** slimes, wolves, boars and goblins in Whisperwood and the old mine, and the goblin chief
  at its bottom: a three-hit combo, a dodge, a lock-on, poison, burning and six abilities.
- **Grow**: Combat, Farming and Fishing levels, each with a skill tree of abilities, perks and
  recipes.
- **Craft** at the anvil, the workbench and the inn's fire: fifteen recipes, gear you see on the
  hero, a bag that grows with a backpack.
- **Build** a house of your own on the farm's plot: foundations, walls, doors, roofs and
  furniture, paid for in logs and stone.
- **The world map**, a minimap and a compass, with the places named and the tracked quest marked.
- **Day and night**: a sun and moon by the hour, lamps that light at dusk, a bed that saves and
  starts the next day.
- **Third-person or top-down**, one key apart; keyboard and mouse or a gamepad.
- **Solo or co-op** for up to four on a listen server, each player in their own colours, with their
  name over their head.
- **Menus**: title, pause, settings and three save slots; **Continue** picks up the last save.

## How it's built

Everything the game adds is in Blueprint and data assets, so you read and change it without C++:
the hero, the enemies and villagers, the menus and HUD, the clock, the save, the items, crops,
fish, quests and trees. The systems underneath are also sold as plugins of their own, each with
its own guide:

| System | In Brookhollow |
|---|---|
| [Quest & Dialogue System](/docs/quest-dialogue/) 2.2 | The quests, every talk as a `.qds` script, the tracker and log, the choice |
| [NPC Behavior & Daily Life System](/docs/npc-daily-life/) 1.0.0 | The villagers' days and shop hours, the enemies' fighting |
| [Inventory, Equipment & Crafting System](/docs/inventory-crafting/) 1.1 | The bag and hotbar, worn gear, stations, shops, loot, the shipping bin |
| [GAS Ability & Status Effect System](/docs/ability-status/) 1.3 | Health, the abilities, poison and burning, damage |
| [RPG Skill Tree & XP System](/docs/progression-skill-tree/) 1.3 | The three tracks, their levels and trees |
| [World Map, Minimap & Compass System](/docs/map-minimap-compass/) 1.3.0 | The map, minimap, compass, named areas and quest markers |
| [Farming & Fishing System](/docs/farming-fishing/) 1.4.0 | The fields, crops, watering, the calendar and every fishing spot |
| [Procedural Village Generator](/docs/village-generator/) 1.1.0 | Brookhollow and the farm, laid out and baked |
| [Building & Housing System](/docs/building-housing/) 1.0 | The house plot: its pieces, placing them, their costs |

[How Brookhollow is wired](wiring.md) shows how they meet; [Make it yours](make-it-yours.md) adds
a quest, a crop, an enemy, a villager and a place.

## What's in the plugin

With **Show Plugin Content** on, the game is under **Plugins > Brookhollow: Cozy Farming RPG
Template**:

| Folder | What it holds |
|---|---|
| `Core` | The game modes, controllers, player state, game state, save, the bed, the shipping bin, the stations and the house plot's signpost. |
| `Characters` | The hero with his animations and gear, the four enemies and the chief, the ten villagers and their roles. |
| `Items` | Every item, its icon and the recipes. |
| `Farm` | The crops, the fish and the pond's and river's fish tables. |
| `Quests`, `Dialogue` | The twelve quests, and each villager's talk with its `.qds` script. |
| `Progression` | The three tracks and their skill trees. |
| `Combat` | The enemies' attacks, roles and loot tables, Fire Bolt, the dodge and the poison. |
| `UI`, `Controls` | The HUD, the menus, and the one input map of every action. |
| `Data` | The map's style. |
| `Maps` | `L_MainMenu`, the title screen, and `L_Brookhollow`, the game's 500 m map. |
| `Town`, `World` | The village kit, the ground, water, trees and rocks. |
| `Systems` | The nine systems' own content: their HUDs, input actions, meshes and examples. |

The plugin's `Source` holds the game's subsystem (`Brookhollow`) and the nine systems' modules
(`Bh` and the system's name), and `Config` its settings and gameplay tags.

It needs nothing else: no other plugin, no Visual Studio to open it. Its characters are its own;
the hero has the UE5 mannequin's bone names, so the mannequin's animations retarget onto him.

## Where to go next

- [Install](install.md): from Fab to the game in your project, and making it packageable.
- [Quickstart](quickstart.md): play it, in the editor and as a game, solo and in co-op.
- [Make it yours](make-it-yours.md): a quest, a crop, an enemy, a villager, a place, the day's
  length, the hero.
- [How Brookhollow is wired](wiring.md): each Blueprint's job, how the systems meet, what is saved
  and what runs on the server.
- [Building](building.md): the house plot, and how building is wired.
- [Reference](reference.md): the controls, the folders, each Blueprint's tables and the console
  commands.
- [Troubleshooting](troubleshooting.md): when something doesn't happen as it should.
- [Changelog](changelog.md): each version and the systems inside it.

Questions and bug reports are welcome in the listing's comments on Fab, or by email to
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
