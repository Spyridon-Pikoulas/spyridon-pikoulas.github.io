---
layout: guide
title: "Make it yours · Brookhollow: Cozy Farming RPG Template"
nav: Make it yours
order: 4
permalink: /docs/rpg-template/make-it-yours/
description: "Changing Brookhollow: Cozy Farming RPG Template into your own game: adding a quest, a crop, an enemy, a villager and a place on the map, the day's length, your own hero, and taking a system out."
---

# Make it yours

Brookhollow's content is data, so most additions are a copy of something that's there and a line
in a table. Each recipe below starts from the nearest thing in the game. [How Brookhollow is
wired](wiring.md) explains the tables it names.

> [!TIP]
> Duplicate rather than start empty: right-click an asset and pick **Duplicate**, and the copy
> keeps every value that works. Change what differs.

## Add a quest

Mara's fishing quest, `Supper`, is the pattern: a villager gives it, the game reports what the
player does, and it pays on completion. This adds `Mushrooms`, gathering three mushrooms for
Elsie.

1. **The tags.** In **Project Settings > Gameplay Tags**, add the tag the objective counts:
   `Quest.Item.Mushroom`.
2. **The report.** Open `BP_Hero` and, in its **Quests** values, add the item to
   `ReportedItems` (`DA_Mushroom`) and the tag to `ReportedTags` at the same place. Each mushroom
   coming into the bag now reports `Quest.Item.Mushroom`. A kill reports the enemy's `KillTag`
   and a talk `Quest.Talk.<Id>`, with nothing to add.
3. **The quest.** Duplicate `Quests/Supper` as `Quests/Mushrooms` and open it. Set its title and
   text, leave **Required Quests** at `Welcome`, and give it one stage, `Gather`, with one objective:
   **Event Tag** `Quest.Item.Mushroom`, **Count** `3`.

    {% include figure.html src="quest.png" alt="The Supper quest open: its graph of stages on the left; in Details its Title, Description, Category Main and Chapter Brookhollow, and its first stage, Catch, opened to its objective: Id Catch, Text Catch a fish, Event Tag Quest.Fish.Catch, Count 1." caption="`Supper`, the pattern: one objective counting `Quest.Fish.Catch`." %}

4. **The talk.** Open `Dialogue/Elsie` (double-click it for its graph and script) and add the
   offer before her greeting:

    ```text
    if Mushrooms is active -> mushrooms_on
    if can start Mushrooms -> mushrooms

    == mushrooms
    Elsie: Three mushrooms from Whisperwood, and I'll make it worth your while.
    * I'll find some. -> start_mushrooms
    * Not now.
    end

    == start_mushrooms
    do start Mushrooms
    end

    == mushrooms_on
    Elsie: Three, mind. The brown caps by the stones.
    end
    ```

   Save it. Editing `Dialogue/Elsie.qds` in a text editor works too: right-click the asset and
   pick **Reimport**. The [script's guide](/docs/quest-dialogue/script/) has every line it can hold.

    {% include figure.html src="dialogue.png" alt="Mara's talk open: its graph of If, line and choice nodes on the left, and Mara.qds in the Script panel on the right: her greeting, the supper offer with its two choices, and do start Supper." caption="Mara's talk: the graph and the script it's read from, side by side." %}

5. **The reward.** In `BP_RPGPlayerState`'s **Rewards** values, add `Mushrooms` to
   `RewardQuests` with its coins in `RewardCoins` at the same place. For an item or XP too, add the
   quest's place in `RewardQuests` to `ItemQuest` or `XPQuest`, with the item and count or the
   track and amount beside it.
6. **The marker.** In its **Goals** values, add `Mushrooms` to `GoalQuests`, `Gather` to
   `GoalStages`, and the tag of the actor to point at to `GoalTags`: `Marker_Whisperwood`, or a
   marker of its own where the mushrooms grow. For that, duplicate one of the level's
   `Map/Goals` markers, which show only while their quest is tracked, and give it a tag of its own.

Play, talk to Elsie and gather three: the tracker counts them, and the quest pays when the third
comes into the bag. For a quest whose ending is a talk, add a second stage whose objective is
`Quest.Talk.Elsie`, and give her a line for it, as `Supper`'s `Bring` and Mara's `supper_done`
do. A choice with two endings is `Below` and `Bram.qds`.

## Add a crop

A crop is Farming's **Crop** asset with two items, the harvest and its seeds. This adds beets.

1. **The items.** Duplicate `Items/DA_Turnip` as `DA_Beet` and `Items/DA_TurnipSeeds` as
   `DA_BeetSeeds`; set their names, icons, prices and **Item Id** (`Beet`, `BeetSeeds`).
2. **The crop.** Duplicate `Farm/Crops/DA_Crop_Turnip` as `DA_Crop_Beet`. Set its stages' meshes
   and days, its seasons and yield, and **Item Id** `Beet` and **Seed Item Id** `BeetSeeds`.
   [Grow a crop of your own](/docs/farming-fishing/how-to/#grow-a-crop-of-your-own) has each field.

    {% include figure.html src="crop.png" alt="DA_Crop_Turnip open: Display Name Turnip, one season, two Stages with the first opened to its Mesh and Days 1, Regrow Stage -1, Yield 1 to 2, Item Id Turnip, Seed Item Id TurnipSeeds, Dry Days to Wither 3, and its produce and withered meshes." caption="The turnip your beet starts from." %}

3. **The hero.** In `BP_Hero`'s **Hands** values:
    - `SeedItems` and `SeedCrops`: add `DA_BeetSeeds` and `DA_Crop_Beet` at the same place, so the
      seeds in hand sow beets;
    - `FarmIds`, `FarmItems` and `FarmKinds`: add `Beet`, `DA_Beet`, `1` and `BeetSeeds`,
      `DA_BeetSeeds`, `0`, so a harvest comes into the bag as the beet item.
4. **The shop.** Open `BP_Villager_Wren`, select her **Vendor** component and add `DA_BeetSeeds`
   to its **Goods**, with its **Stock** for a day (a **Price** of `0` is the item's own).

The shipping bin pays the item's sell price; the inn's fire can cook it once a recipe in
`Items/Recipes` names it.

## Add an enemy

An enemy is a child of `BP_Enemy` with a role, an attack and a loot table. This adds a bear from
the wolf.

1. Duplicate in `Combat/`: `DA_Role_Wolf` as `DA_Role_Bear` (how it fights), `DA_WolfBite` as `DA_BearSwipe`
   (its attack: damage, reach, cooldown), `DA_LootTable_Wolf` as `DA_LootTable_Bear` (what it drops).
2. Duplicate `Characters/Enemies/BP_Wolf` as `BP_Bear` and open it. In its defaults:
    - `HitMontage` and `DeathMontage`: your bear's;
    - `Loot`: `DA_LootTable_Bear`; `KillTag`: `Quest.Kill.Bear` (add it in **Gameplay Tags**).
3. Click **Open Full Blueprint Editor** for its components:
    - **Mesh**: your bear, with its animation Blueprint;
    - **Brain > Role**: `DA_Role_Bear`, and in **Abilities**, `DA_BearSwipe` for `DA_WolfBite`, and its
      health;
    - **XP**: the Combat XP it's worth.
4. Drag `BP_Bear` into `L_Brookhollow` where it should live; that spot is the home it comes back to.
   Tick `NightOnly` on one that should be out only at night.

The level's navmesh covers the whole map, so it walks anywhere the wolves do. A quest that counts
bears names `Quest.Kill.Bear`; NPC Life's [enemies and factions](/docs/npc-daily-life/how-to/#add-enemies-and-set-who-fights-whom)
say who fights whom.

## Add a villager

A villager is a child of `BP_Villager` with a day, a talk and a place in the village. This adds
Ivy from Mara.

1. Duplicate `Characters/Villagers/BP_Villager_Mara` as `BP_Villager_Ivy`, `DA_Role_Mara` as `DA_Role_Ivy`
   and `MI_Villager_Mara` as `MI_Villager_Ivy`, and `Dialogue/DA_Dialogue_Mara` as `DA_Dialogue_Ivy`.
2. In `DA_Role_Ivy`, set her schedule: the hours she sleeps, works, eats and spends in the square.

    {% include figure.html src="role.png" alt="DA_Role_Mara open: Label Mara, Faction NPC.Faction.Villager, her Needs, Behaviors and Conversations, and her Schedule with its first entry opened: From 23 To 6, Activity NPC.Activity.Sleep." caption="Mara's role: her first hours, asleep from 23 to 6." %}

3. Open `BP_Villager_Ivy`, set `Look` to `MI_Villager_Ivy` in its defaults, and click **Open Full
   Blueprint Editor** for its components:
    - **Brain**: her display name and role `DA_Role_Ivy`;
    - **Speaker**: **Dialogue** `DA_Dialogue_Ivy`, **Speaker Id** `Ivy`, **Talk Event Tag** `Quest.Talk.Ivy`
      (add the tag);
    - **Marker**: her name;
    - **Vendor**: her goods, or remove the component if she keeps no shop.
4. Rewrite `DA_Dialogue_Ivy`: her `speaker Ivy: Ivy` line and what she says. Drop the
   `* Let's trade.` choice if she keeps no shop.
5. In `L_Brookhollow`, place her by her home and add the tag `Ivy` (**Details > Actor > Tags**), so
   quests can point at her.
6. In the level's `People/Spots` folder, duplicate `Work_Mara` and `Bed_Mara` as `Work_Ivy` and
   `Bed_Ivy`, move them to her work and her door, and set each one's **Only For** to `DA_Role_Ivy`. The
   inn's tables and the square's seats and talk spots are everyone's.

[Keep a spot for one role](/docs/npc-daily-life/how-to/#keep-a-spot-for-one-role) explains
**Only For**.

## Add a place to the map

The map names a place with a **Map Area** and marks it with a **Marker Actor**; both are in the
level's `Map` folder.

1. Duplicate `Area_Pond`, move and size its box over the new place, and set its **Id** and
   **Display Name**. The world map writes the name over it, as large as its **Name Scale**.
2. For an icon, duplicate `Marker_Whisperwood` and set its label, icon and colour.
3. If you changed the ground, buildings or water, select `MapRegion_Brookhollow` and click
   **Capture Map** to draw the map again.

The region covers the whole 500 m map. For a cave or an interior of its own, add a region of its
own as the mine's floors have: [the map's guide](/docs/map-minimap-compass/) says how.

## The day's length

A day lasts `DayLength` minutes, 20 by default: change it in-game in **Settings > Minutes a
day**, which keeps it between runs. It is the Brookhollow subsystem's `DayLength`, which any
Blueprint can set through **Get Brookhollow**. The bed wakes at 8 (**Project Settings >
Plugins > Farming & Fishing System > Wake Hour**), and the shops' hours are in their keepers'
talk, as `if Hour >= 9`.

## Your own hero

The hero's skeleton has the UE5 mannequin's bone names, so a body on that skeleton (Manny, Quinn,
or your own made for it) takes the hero's animations by retargeting:

1. Right-click `ABP_Hero` and pick **Retarget Animations**; choose your body's mesh as the target
   and a folder for the copies. The montages (`AM_Hero_*`) come with it.
2. In `BP_Hero`, set **Mesh** to your body and its **Anim Class** to the copied animation Blueprint;
   set the montages in its **Moves** values to the copies.

The worn gear (`SK_HeroGear_*`) is fitted to the hero's body and follows it; a body of other
proportions needs gear of its own. Each player's look is a material in `Looks`.

## Take a system out

All nine systems are in use, and each is a module of Brookhollow's, so one comes out of your
project's copy of the plugin ([Install](install.md#change-it)):

1. Right-click the system's folder under `Systems` in the Content Browser and pick **Reference
   Viewer** to see what uses it.
2. Remove its components and calls from those Blueprints, and its field from `BP_RPGSave` and the
   save and load in `BP_RPGGameState`. **Compile** shows what's left.
3. Delete its folder under `Systems`, its `Bh` modules from `Brookhollow.uplugin` and their folders
   from the plugin's `Source`, and reopen the project, which builds the plugin again.

The map, the village generator and the skill trees come out with a few changes. NPC Life is the
parent class of the villagers and enemies, and the quests hear everything the game does, so those
two are better kept and changed.
