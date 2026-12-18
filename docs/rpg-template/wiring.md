---
layout: guide
title: "How Brookhollow is wired · Brookhollow: Cozy Farming RPG Template"
nav: How it's wired
order: 5
permalink: /docs/rpg-template/wiring/
description: "How Brookhollow: Cozy Farming RPG Template is put together: each Blueprint's job, the game's subsystem, how the nine systems meet through gameplay tags and a few tables, the clock, the save, the HUD and what runs on the server in co-op."
---

# How Brookhollow is wired

Each Blueprint's job, and where the nine systems meet. Read it before changing the game: most of
what you'll add is a data asset and a line in one of a few tables.

## The pieces

The game is a handful of Blueprints in **Plugins > Brookhollow: Cozy Farming RPG Template**, and one
subsystem in the plugin's C++. The systems do the work; these connect them.

| Piece | Its job |
|---|---|
| The **Brookhollow** subsystem | The game's state from map to map: the save slot, the settings (look speed, invert, the day's length, kept between runs) and **Start Game**: new, loaded or hosted. **Join Co-op** opens the host's address. Any Blueprint reaches it as **Get Brookhollow**. |
| `Core/BP_MenuGameMode`, `Core/BP_MenuController` | The title screen's mode, named by `L_MainMenu`: no hero, a camera turning round the village behind the menu. |
| `Core/BP_RPGGameMode` | Names the four below. `L_Brookhollow` names it as its own game mode, so the project's default stays yours. |
| `Core/BP_RPGGameState` | The clock: it turns Farming's calendar, is NPC Life's clock, moves the sun and moon and lights the lamps. It also counts a kill or a shipment for every player (`ReportAll`) and shares out the bin's pay (`PayAll`). |
| `Core/BP_RPGPlayerState` | A player's quests, the quests' rewards and where the map's marker points for the tracked quest. |
| `Core/BP_RPGPlayerController` | The keys that aren't the hero's (interact, bag, map, hotbar, pause), and the HUD and pause menu. |
| `Characters/Hero/BP_Hero` | The hero: moving, both cameras, the combo and dodge, what's in hand, and every report of what he does to the quests and skills. |
| `Characters/Enemies/BP_Enemy` | Every enemy: an NPC Life character that fights with its abilities, gives XP and loot, and comes back. `BP_Slime` and the rest are its children with their own values. |
| `Characters/Villagers/BP_Villager` | Every villager: talk, a day, a map marker, a shop if they keep one. `BP_Villager_Hale` and the rest are its children. |
| `Core/BP_ShippingBin`, `Core/BP_Bed`, `Core/BP_Station` | What's put in the bin is paid for at dawn; the bed's talk ends in sleep; a station is where its recipes are crafted. |
| `UI/WBP_HUD`, `WBP_MainMenu`, `WBP_Pause`, `WBP_SaveSlots`, `WBP_Settings` | The clock on screen and the layout of the systems' HUDs; the menus. |
| `Core/BP_Plot` | The house plot's signpost: its talk starts building ([Building](building.md)). |
| `Core/BP_RPGSave` | One save game with a field for each system's save. |

The systems' settings are in **Project Settings > Brookhollow**, each set for Brookhollow: the trees for
every player, the map's style and keys, the one input map. The plugin's
`Config/DefaultBrookhollow.ini` holds them as text; a change you make is saved to your project's
`Config/DefaultBrookhollow.ini`, which wins key by key.

## How the quests hear the game

Every quest objective counts a gameplay tag under `Quest.`: `Quest.Farm.Till`, `Quest.Kill.Wolf`,
`Quest.Talk.Mara`. The game reports those tags as things happen, and a quest whose objective
names the tag moves on. The tags are in **Project Settings > Gameplay Tags**, added from the plugin's
`Config/Tags/Brookhollow.ini`.

| Who reports | What | Tags |
|---|---|---|
| The hero | Tilling, sowing, watering, harvesting, a catch | `Quest.Farm.*`, `Quest.Fish.Catch` |
| The hero | An item coming into the bag, an item taken in hand, gear worn | `Quest.Item.*`, `Quest.Hold.*`, `Quest.Tutorial.Wear` |
| The hero | A skill learned | `Quest.Learn` |
| A villager's talk | Talking to them, as the talk begins | `Quest.Talk.<Id>` |
| An enemy, as it dies | A kill, to every player's quests | `Quest.Kill.<Kind>` |
| The shipping bin | Something put in, to every player's quests | `Quest.Ship` |
| The controller | Opening the bag and the map | `Quest.Tutorial.*` |
| A **Quest Trigger** in the level | Reaching a place (the mine's mouth) | `Quest.Place.Mine` |

Which item, crop or enemy reports which tag is in the hero's and the enemies' values: the hero's
**Quests** tables (`ReportedItems` with `ReportedTags`, `HeldItems` with `HeldTags`), each enemy's
`KillTag`. The [reference](reference.md#bp_hero) lists them.

Quest assets live in `Quests`. Most start from a conversation, such as
`do start Supper` in `Dialogue/Mara.qds`. The opening letter starts on
the player state. Follow it through these assets.

| What happens | Where to look |
|---|---|
| A new player receives the letter | `BP_RPGPlayerState.Begin` starts `DA_Quest_Welcome`. |
| The row is watered and the player meets Hale | The quest counts tilling, planting, watering and `Quest.Talk.Hale`. |
| Hale explains Bountiful | `Hale.qds` starts `DA_Quest_Turnips`. |
| The player learns the perk | `BP_Hero.Clock` checks the perk, reports `Quest.Learn.Bountiful` and starts `DA_Quest_Harvest` when eligible. |
| A turnip is in the bag | The hero updates the dialogue value `Turnips` and reports `Quest.Farm.Turnip` during the harvest stage. |
| The player agrees to hand it over | `do event TakeTurnip` reaches `BP_Hero.Said`. After removing the item, it reports `Quest.Gave.Turnip`. |

`Turnips` names both a quest and a numeric dialogue value.
`if Turnips is active` checks the quest. `if Turnips >= 1` checks
the quantity. [Change the order](make-it-yours.md#change-hales-order)
to see the distinction in play.

## Rewards and the marker

When a quest completes, `BP_RPGPlayerState` pays it from three tables in its **Rewards** values:

- `RewardQuests` and `RewardCoins`: a quest, and the coins it pays.
- `ItemQuest`, `Items`, `ItemCounts`: an item given, by the quest's place in `RewardQuests`.
- `XPQuest`, `XPTracks`, `XPAmounts`: XP on a track, the same way.

For the tracked quest, its **Goals** table (`GoalQuests`, `GoalStages`, `GoalTags`) names the
actor the map's marker follows at each stage, by the actor's tag: a villager's id (`Hale`), or a
**Marker Actor** in the level (`Field1`, `Marker_Whisperwood`). The compass, minimap and map show it.

## Farming and the bag

The bag starts with 28 slots. The backpack adds 14 while equipped.
The ten hotbar positions are shortcuts into the bag. Dragging a tool to
a shortcut leaves its stack in the bag. When the bag shrinks, items that
no longer fit drop into the world.

`BP_Hero` implements **Farm Inventory**. The `FarmIds` and `FarmItems`
arrays connect IDs such as `Turnip` and `TurnipSeeds` to inventory assets.
`Consume` takes seed from the bag when planting. `Add Farm Item` applies
the harvest perks and gives the stack its quality.

`Hold` resolves the selected shortcut. `Weapons` identifies weapons.
`ToolItems` maps the hoe, can, rod and fertilizer to Farming tools.
`SeedItems` and `SeedCrops` pair a seed with the crop it plants.
An empty shortcut leaves the hand free to harvest.

## Combat

The hero's sword is a sweep along the blade on the frames of each swing (`StrikeFrom`,
`StrikeTo`), its damage `SwingDamage` times the weapon's `WeaponPower`. Health, damage, the
abilities and statuses are the Ability & Status system's: an **Ability System** component on the
hero and on each enemy.

An enemy is an NPC Life character with a role (`Combat/DA_Role_Wolf`) that chooses to close in,
attack or back off. Its attack is `NLAttack`, which casts the best of its abilities that reaches
(`Combat/DA_WolfBite`). When it dies, its **XP** component gives Combat XP to whoever hit it, its
`KillTag` is reported, and its loot table (`Combat/DA_LootTable_Wolf`) drops pickups. It comes back
home after `RespawnSeconds`; with `NightOnly` it's out only from dusk to dawn.

The skill trees are the Skill Tree system's assets in `Progression/`. When a node is learned, the
hero's `Learn` looks it up in three tables: a node that gives an ability puts it in its slot
(`TreeNodes`, `TreeAbilities`, `TreeSlots`), one that unlocks recipes unlocks them by tag
(`UnlockNodes`, `UnlockTags`), and a perk turns on (`PerkNodes`).

## The villagers' days

A villager is a child of `BP_Villager` with:

- a **Brain** role (`Villagers/DA_Role_Mara`): NPC Life's day plan, by the hour: sleep, work, eat,
  socialise;
- **NPC Spots** in the level, which the day takes them to: their own work spot and bed (each spot's
  **Only For** is their role), and the inn's tables, the square's seats and talk spots, shared;
- a **Speaker** with their talk (`Dialogue/DA_Dialogue_Mara`) and the tag their talk reports;
- a **Marker** with their name on the minimap;
- a **Vendor** if they keep a shop: what it sells, at what price and stock a day, what it buys.
  The shop opens through their talk (`do event Trade`), which checks `Hour` against their working
  hours.

## The clock

`BP_RPGGameState` turns Farming's calendar each frame on the server, a whole day in the
subsystem's `DayLength` minutes (20; the settings menu changes it). Everything else reads the
time from Farming: the NPCs' days through the game state's **NL Clock**, the crops' growth, the
fish's hours, the lamps (tagged `Lamp`) and the sun and moon (the directional lights tagged `Sun`
and `Moon`). Sleeping in the bed jumps to the next morning and saves.

## The save

One save game, `BP_RPGSave`, holds each system's save: quests, NPCs, the bag and gear, pickups
left in the world, abilities and statuses, levels and trees, the map, the farm, the village, the
fish book, the buildings and the player's look. `BP_RPGGameState`'s `SaveToSlot` calls each system's save node
in turn and `LoadFromSlot` restores the result.

Sleeping writes `Autosave`. Only **Save** in the pause menu writes a
numbered slot. Both actions also write a copy named `Continue`.
The title screen reads the slot name from that copy. **Continue**
and **Host Co-op** open the last saved slot, which can be the autosave.

The server pays out the shipping bin before saving at dawn. Loading
restores the bin and synchronizes its day with the farm calendar.
Goods left in a daytime save stay in the bin until the next day.

## The HUD

Each system draws its own HUD; `UI/WBP_HUD` adds the clock and arranges the rest in one layout:
the tracks top left, the clock and compass at the top, the minimap and quest tracker top right, the
hotbar, bars and ability slots at the bottom. While a full-screen menu is open (the bag, the map,
the quest log, a tree, the pause menu), it hides the other HUDs; during a talk or building, the
hotbar, bars and ability slots. Each system's HUD is a Widget
Blueprint class in its settings, so you can swap in your own.

## Co-op

Co-op is a listen server: the host's game is the world, and others join it.

- The server runs the game: every swing, roll, harvest and purchase is a request it checks, and
  the systems replicate what each player sees.
- Each player has their own bag, quests, levels and trees. A kill and the shipping bin count for
  every player's quests, and the bin's pay is shared.
- The clock is the host's; any player's bed ends the night for everyone.
- The host saves. A joining player's pause menu has **Save** and **Load** off, and their bag and
  levels last for the session.
- Each player has a look by the order they joined (`Look` on the player state, the hero's `Dress`),
  and their name over their head on the others' screens (`UI/WBP_Nameplate`).
