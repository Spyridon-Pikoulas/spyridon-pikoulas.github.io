---
layout: guide
title: "Brookhollow: Cozy Farming RPG Template"
guide: "Brookhollow: Cozy Farming RPG Template"
nav: Overview
order: 1
permalink: /docs/rpg-template/
description: "Play the first day in Brookhollow and follow a crop through a quest, a reward and a save. Includes the game folders and links to all nine systems."
---

# Brookhollow: Cozy Farming RPG Template

Start a new game at the cottage. Mayor Hale wants the farm growing again.
Plant three turnips, learn a skill that improves the yield and see the
difference when you pull up the first plant the next morning.

Brookhollow runs in Unreal Engine 5.6–5.8 as one code plugin for Windows
and Mac. You can play it in a Blank project and edit its game logic in
Blueprints and data assets. The nine systems underneath include C++ source.

[Play the Windows demo](https://github.com/heyheythere-games/rpg-template-demo/releases/latest)
· [Install the plugin](install.md) · [Change Hale's order](make-it-yours.md#change-hales-order)

{% include figure.html src="square.jpg" size="wide" alt="The market stalls, well and villagers in Brookhollow square." caption="The village square connects the farm to the shops, the woods and the old mine." %}

## Choose a starting point

| What you want to do | Where to start |
|---|---|
| Play through a day and try co-op | [Quickstart](quickstart.md) |
| Change the turnip yield, delivery and payment | [Make it yours](make-it-yours.md) |
| Follow a tag from an action to a quest reward | [How Brookhollow is wired](wiring.md) |
| Build a house and change the material costs | [Building](building.md) |
| Look up a control, command or Blueprint variable | [Reference](reference.md) |
| Fix a problem with a save, quest or connection | [Troubleshooting](troubleshooting.md) |

## The game

The farm and the mine give you two ways into the valley's twelve quests.
Grow six kinds of crop, fish the pond and river for eight species, sell
through the shipping bin and build on your own house plot. Ten villagers
follow daily schedules. Visit the five shops while their keepers are at work.

Follow Bram's jobs through Whisperwood to the mine. Craft gear, spend
points in Combat, Farming and Fishing, then choose how to settle the
trouble below ground. Switch between third-person and top-down views
with <kbd>V</kbd>.

Play solo or host up to three friends. The host saves the world and their
character. Guest progress lasts for the session. [Co-op details](wiring.md#co-op)

## How it's built

Open **Content Browser > Settings > Show Plugin Content**. Under
**Plugins > Brookhollow: Cozy Farming RPG Template**, start with these folders.

| Folder | What you'll find |
|---|---|
| `Maps` | `L_MainMenu` for the title screen and `L_Brookhollow` for the playable valley |
| `Core` | Game modes, game and player state, controller, save, bed, bin, workstations and plot sign |
| `Farm`, `Items` | Crops, fish, catch tables, seeds, equipment, icons and recipes |
| `Quests`, `Dialogue` | Objectives and conversations with their editable `.qds` scripts |
| `Characters`, `Combat` | Hero, villagers, enemies, schedules, animations, abilities and loot |
| `Progression` | Three XP tracks and their skill trees |
| `UI`, `Controls`, `Data` | HUD, menus, input mapping context and map style |
| `Town`, `World` | Buildings, terrain, water, trees and rocks |
| `Systems` | Content used by the bundled modules |

The `Brookhollow` module supplies a game instance subsystem. The other
modules have a `Bh` prefix. See [the bundled versions](changelog.md) and
use the individual system guides for node and component details.

| System | Its role in the valley |
|---|---|
| [Farming & Fishing](/docs/farming-fishing/) | Fields, fishing spots and calendar |
| [Quest & Dialogue](/docs/quest-dialogue/) | Conversations, objectives, tracker and journal |
| [NPC Behavior & Daily Life](/docs/npc-daily-life/) | Shop hours, villagers' routines and enemy behavior |
| [Inventory, Equipment & Crafting](/docs/inventory-crafting/) | Bag, hotbar, gear, shops, crafting and goods for shipment |
| [GAS Ability & Status Effect](/docs/ability-status/) | Abilities, health, poison and burning |
| [RPG Skill Tree & XP](/docs/progression-skill-tree/) | Levels, skill points and perks |
| [World Map, Minimap & Compass](/docs/map-minimap-compass/) | Regions, locations and tracked objectives |
| [Procedural Village Generator](/docs/village-generator/) | The baked village and farm layout |
| [Building & Housing](/docs/building-housing/) | Plot, furniture, construction and costs |

Questions and bug reports are welcome through the Fab listing or
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
