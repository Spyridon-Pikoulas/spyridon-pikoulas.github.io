---
layout: guide
title: "Changelog · Brookhollow: Cozy Farming RPG Template"
nav: Changelog
order: 9
permalink: /docs/rpg-template/changelog/
description: "Each version of Brookhollow: Cozy Farming RPG Template, newest first: its date, engines, what changed and the version of each system inside."
---

# Changelog

[Update the plugin](install.md#update-it)

## 1.1.1

- Fixed a crash in packaged games. After Main Menu, Continue or any other
  level change, the next status effect could stop the game, and a Development
  build stopped at the level change itself. The editor was never affected.
  Package your game again with 1.1.1.
- Every status effect now has its look and sound in play. Only poison did
  until now: the others worked unseen. A foe hit by Fire Bolt burns, Frost
  Nova frosts what it chills, and food and potions glow while they heal.
- `ASAbilityFactory.h`, `PTFactories.h`, `QDQuestFactory.h` and
  `NLSmartObjectSpots.h` are public headers now. If you keep a
  [project copy](install.md#change-it), replace its `Source`
  folder whole.
- The bundled GAS Ability & Status Effect is 1.5. The other systems are the
  same versions as in 1.1.0.

## 1.1.0

- The hero has a new outfit and stance. All ten villagers have their own
  character meshes and share the hero's skeleton.
- Mayor Hale's letter starts at the field. Learn Bountiful after watering
  the first row and see the extra crop after a night's sleep.
- The backpack expands the bag from 28 to 42 slots. The hotbar points
  to items in the bag. Removing the pack drops any stacks that cannot fit.
- Sleeping saves to a separate autosave after the shipping bin pays out.
  Your three manual slots stay intact.
- The [developer example](make-it-yours.md#change-hales-order) follows a turnip
  from its crop asset to the reward and the saved game.
- The bundled systems now use Quest & Dialogue 2.3, Farming & Fishing 1.5,
  GAS Ability & Status Effect 1.4, RPG Skill Tree & XP 1.4, World Map,
  Minimap & Compass 1.4, NPC Behavior & Daily Life 1.1, Inventory, Equipment
  & Crafting 1.1, Procedural Village Generator 1.2 and Building & Housing 1.1.

## 1.0.0 (December 2026)

Unreal Engine 5.6, 5.7 and 5.8, on Windows and Mac, in Blueprint and C++ projects.

The first version: Brookhollow, its farm, village, woods and mine, twelve quests, ten villagers,
five kinds of enemy, three skill trees and a house plot to build on, solo or co-op for up to four.

| System inside | From its plugin's version |
|---|---|
| [Quest & Dialogue System](/docs/quest-dialogue/changelog/) | 2.2 |
| [NPC Behavior & Daily Life System](/docs/npc-daily-life/changelog/) | 1.0.0 |
| [Inventory, Equipment & Crafting System](/docs/inventory-crafting/changelog/) | 1.1 |
| [GAS Ability & Status Effect System](/docs/ability-status/changelog/) | 1.3 |
| [RPG Skill Tree & XP System](/docs/progression-skill-tree/changelog/) | 1.3 |
| [World Map, Minimap & Compass System](/docs/map-minimap-compass/changelog/) | 1.3.0 |
| [Farming & Fishing System](/docs/farming-fishing/changelog/) | 1.4.0 |
| [Procedural Village Generator](/docs/village-generator/changelog/) | 1.1.0 |
| [Building & Housing System](/docs/building-housing/changelog/) | 1.0 |
