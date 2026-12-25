---
layout: guide
title: "Reference · Brookhollow: Cozy Farming RPG Template"
nav: Reference
order: 7
permalink: /docs/rpg-template/reference/
description: "Brookhollow: Cozy Farming RPG Template's reference: the controls on keyboard and gamepad, the console commands to test with, and the values of each Blueprint the game is tuned in."
---

# Reference

The controls, the console commands to test with, and the values each Blueprint is tuned in. The
systems' own settings, components and nodes are in their guides.

## Controls

Change bindings in `Controls/IMC_RPG`. The number keys are shortcuts to items
in the bag. Select an empty shortcut to free your hands. When adding a
new tool, seed or sword, tick **Handheld** on its item definition so it
can be assigned to a shortcut.

| Action | Keyboard and mouse | Gamepad |
|---|---|---|
| Move | W A S D | Left stick |
| Look | Mouse | Right stick |
| Jump | Space | A |
| Run | Shift, held | Left stick click, held |
| Use what is in hand: swing, till, water, sow | Left mouse button | X |
| Pick a ripe crop with an empty shortcut selected | Left or right mouse button | X or right trigger |
| Dodge | Left Ctrl | B |
| Talk, pick up, open, sleep | E | Y |
| Hotbar slot | 1 to 0 | |
| Next, previous slot | Mouse wheel | RB, LB |
| Eat, drink the slot's item | H | D-pad up |
| Abilities 1 to 6 | Q R F G T B | LT held with A B X Y, D-pad left, right |
| Lock on | Middle mouse button | Right stick click |
| Inventory | I | View |
| Quest log | J | D-pad down |
| Skill trees | K | Menu > Skills |
| Attributes | C | Menu > Attributes |
| World map | M | Menu > Map |
| Third-person or top-down camera | V | Menu > Switch Camera |
| Pause | Esc | Menu |

## Console commands

Press <kbd>`</kbd> while playing in the editor. These are the systems' commands that move
Brookhollow on fastest; each system's own reference lists the rest.

| Command | Does |
|---|---|
| `Farm.Hour 18` | The clock on to that hour, the next day's if it has passed. The villagers, sun and lamps follow. |
| `Farm.Day` | The farm on a whole day: the crops grow, the bin pays. |
| `Farm.GrowAll` | Every crop ready to harvest. |
| `Inventory.Give IronOre 6` | An item into the bag, by its asset's name or display name; `Inventory.Give Coins 500` into the wallet. |
| `Quest.Start Mine` | Starts a quest whatever its state and requirements. |
| `Quest.Complete Supper` | Completes a quest, or with an objective's id, that objective. |
| `Quest.Report Quest.Kill.Wolf 2` | Reports a quest event, as the game does. |
| `Quest.List` | Your quests, their objectives and tags, to the log. |
| `Progress.XP DA_Track_Combat 400` | XP on a track. |
| `Progress.Unlock DA_SkillTree_Combat FrostNova` | Learns a node whatever it requires. |
| `Npc.Why Mara` | What a villager chose to do and why. |
| `Map.Reveal` | Every region revealed. |

## BP_Hero

The values the game is tuned in, by category in **Details**. Lists side by side are read at the
same place: the third entry of one goes with the third of the other.

| Category | Values | What they are |
|---|---|---|
| Moves | `ComboMontages`, `StrikeFrom`, `StrikeTo`, `SwingLength`, `SwingDamage` | The three swings' montages, the part of each that hits (in seconds), its length and its damage. |
| Moves | `DodgeMontage`, `HitMontage`, `DeathMontage`, `DodgeEffect` | The roll, the flinch, the fall, and the status a roll gives (`Combat/BP_GE_Dodge`). |
| Hands | `Weapons`, `WeaponPower` | The items that swing, and their damage multiplier. |
| Hands | `ToolItems`, `ToolIndices` | The items that work the field, and which Farming tool each is (1 hoe, 2 can, 4 fertilizer, 5 rod). |
| Hands | `SeedItems`, `SeedCrops` | Seed items, and the crop each sows. |
| Hands | `FarmIds`, `FarmItems`, `FarmKinds` | Farming's item ids, the bag's item for each, and what it is (0 an item, 1 a crop, 2 a fish). |
| Hands | `Kit`, `KitCounts` | Starting items and quantities in the bag. The hotbar points to them. |
| Quests | `ReportedItems`, `ReportedTags` | Items that report a tag as they come into the bag. |
| Quests | `HeldItems`, `HeldTags` | Items that report a tag as they're taken in hand. |
| Quests | `TakeEvents`, `TakenItems`, `TakeCounts`, `TakeTags` | A talk's `do event` that takes items from the bag, and the tag reported once taken. |
| Quests | `ToolTags` | The tag each Farming tool's use reports, by its index. |
| Skills | `TreeAssets`, `TreeNodes`, `TreeAbilities`, `TreeSlots` | Tree nodes that give an ability, and its slot. |
| Skills | `UnlockTrees`, `UnlockNodes`, `UnlockTags` | Tree nodes that unlock recipes, by the recipes' tag. |
| Skills | `PerkTrees`, `PerkNodes` | Tree nodes that are perks. |
| Skills | `ToolXP`, `HarvestXP`, `CatchXP` | Farming XP for each tool's use and a harvest, Fishing XP for a catch. |
| Building | `BuildCosts`, `BuildItems` | Building's resources (`Wood`, `Stone`), and the item that pays each. |
| Looks | `Looks` | Each player's material, by the order they joined. |

Its components: the **Ability System** (health, stamina, mana, the abilities and `DA_Heal`), the
**Farmer** and **Fishing** (bait `Worm`), the **Bag** (7 by 4 with ten shortcuts), **Equipment**,
the **Crafter** with its recipes, the **Wallet**, the **Builder** and the **Nameplate**.

## BP_RPGPlayerState

| Category | Values | What they are |
|---|---|---|
| Rewards | `RewardQuests`, `RewardCoins` | The coins each quest pays. |
| Rewards | `ItemQuest`, `Items`, `ItemCounts` | An item a quest gives, by the quest's place in `RewardQuests`. |
| Rewards | `XPQuest`, `XPTracks`, `XPAmounts` | XP a quest gives on a track, the same way. |
| Goals | `GoalQuests`, `GoalStages`, `GoalTags` | The actor, by its tag, that the marker follows while a quest is at a stage. |
| Look | `Look` | The player's look, set by the order they joined. |

## BP_Enemy

| Value | What it is |
|---|---|
| `Loot` | Its loot table, rolled on its death into pickups. |
| `KillTag` | The quest event its death reports, to every player. |
| `HitMontage`, `DeathMontage` | Its flinch and its fall. |
| `RespawnSeconds` | How long until it comes back home, 120. |
| `NightOnly` | Out only from dusk to dawn. |

The children (`BP_Slime`, `BP_Wolf`, `BP_Boar`, `BP_Goblin`, `BP_GoblinChief`) set these with the
**Brain**'s role, the **Abilities**' attacks and health, and the **XP** given.

## BP_Villager

| Value or component | What it is |
|---|---|
| **Brain** | Their name and role, `DA_Role_<Id>`: the day by the hour. |
| **Speaker** | Their talk, `Dialogue/DA_Dialogue_<Id>`, their speaker id and the tag a talk reports. |
| **Marker** | Their name and icon on the minimap. |
| **Vendor** | Their shop's goods, prices and stock, the coin, what it buys and at what part of its price. Restocked at dawn. |
| `Look` | Their material. |

## The Brookhollow subsystem

**Get Brookhollow** in any Blueprint.

| Value | What it is |
|---|---|
| `DayLength` | Minutes a day, 20. |
| `Sensitivity`, `InvertY` | The look's speed and its vertical sense, as the settings menu sets them. |
| `Slot`, `LoadOnStart` | The slot the game saves to, and whether the game map loads it as it opens. |
| `GameMap` | The map **Start Game** opens, `L_Brookhollow`: the title screen sets it. |

The player's `Saved/SaveGames` folder holds `Settings`, three manual slots,
`Autosave` and `Continue`. [How the game picks a slot](wiring.md#the-save)

## Project settings

Brookhollow changes none of your project's settings. Its gameplay tags are added to yours, and the
systems' settings below are its own, from the plugin's `Config/DefaultBrookhollow.ini`; one you
change is saved to your project's `Config/DefaultBrookhollow.ini`.

| Where | What Brookhollow sets |
|---|---|
| **Gameplay Tags** | The `Quest.*` events, the `NPC.*` days and spots, the recipes' unlocks. |
| **Brookhollow > Quest & Dialogue** | The input map, the tracker's and log's look. |
| **Brookhollow > NPC Life** | The monsters' faction hostile to the players'. |
| **Brookhollow > Inventory** | The coin; the input bound by the game, not the plugin. |
| **Brookhollow > Ability & Status Effects** | The six ability slots' keys, and **Status Effects**: the fourteen, then the wolves' lighter poison. Add yours at the end. |
| **Brookhollow > RPG Skill Tree & XP System** | The three tracks and trees every player has. |
| **Brookhollow > Map, Minimap & Compass** | The map's key, its style (`Data/DA_MapStyle`) and its place over the other screens. |
| **Brookhollow > Farming & Fishing** | The input map, the hour the bed wakes to, the tools' meshes. |
| **Brookhollow > Building & Housing** | The catalog, **Require Zone** on, no key to start building ([Building](building.md)). |
