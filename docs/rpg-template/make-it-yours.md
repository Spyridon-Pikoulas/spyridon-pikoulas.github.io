---
layout: guide
title: "Make it yours · Brookhollow: Cozy Farming RPG Template"
nav: Make it yours
order: 4
permalink: /docs/rpg-template/make-it-yours/
description: "Change Hale’s turnip order, set the payout and test a save. Add a quest, crop, enemy, villager or map location in Unreal Engine."
---

# Make it yours

Start with a [project copy](install.md#change-it). The first example changes a
request that already works. The examples below it show how to add more content.
[How Brookhollow is wired](wiring.md) explains the connections between the systems.

## Change Hale's order

Make Mayor Hale ask for **two turnips** and pay **175 coins**. One watered
plant will give you enough to fill the order, with an extra turnip to sell
if you learned Bountiful. Use a fresh game to test your edits.

### Change the crop

Open `Farm/Crops/DA_Crop_Turnip`. Set **Yield Min** and **Yield Max** to
`2` and save. Leave the growth stages and both item IDs alone. The field
still grows turnips overnight. Bountiful adds one at harvest, after the
crop rolls its yield.

{% include figure.html src="crop.png" alt="Turnip crop asset with its growth stages, yield and item IDs." caption="The crop controls the base yield. The Farming skill adds its bonus separately." %}

### Change what Hale asks for

Open `Dialogue/DA_Dialogue_Hale`. In **Script**, find the `turnip`
section. Replace the test and the line below it with these lines.

~~~text
if Turnips >= 2 -> give
Hale: I need two turnips for the supper table. Come back when you have both.
~~~

Update the offer in `welcome` and the thank-you in `handed`. Keep
`do event TakeTurnip` in place. The two choices in `give` become

~~~text
* Here are two turnips. -> handed
* I'll keep them for now.
~~~

Click **Apply**, check the graph, then save.

{% include figure.html src="dialogue.png" size="wide" alt="Mayor Hale's dialogue graph with the editable script on the right." caption="The original script checks the active quest before choosing what Hale says. Scroll down to turnip to change the quantity." %}

Update the description in `Quests/DA_Quest_Harvest`. In the **Bring**
stage, set the stage and objective text to ask for two turnips. Leave
**Event Tag** at `Quest.Gave.Turnip` and **Count** at `1`. The objective
counts one completed delivery, regardless of the number of items.

{% include figure.html src="quest.png" alt="First Harvest open in the quest editor with Bring expanded and the event count set to one." caption="Change the wording of the Bring objective. Keep the delivery count at one." %}

### Take the items and pay the player

1. Open `Characters/Hero/BP_Hero`. Under **Class Defaults > Quests**,
   find `TakeTurnip` in `TakeEvents`. Set the corresponding
   `TakeCounts` entry to `2`. Leave `TakenItems` set to `DA_Turnip`.
   Compile and save.
2. Open `Core/BP_RPGPlayerState`. Under **Class Defaults > Rewards**,
   find `DA_Quest_Harvest` in `RewardQuests`. Set the matching
   `RewardCoins` entry to `175`. In version 1.1 this is index 5.
   Compile and save.

{% include figure.html src="reward.png" alt="The Rewards section of the player state defaults with Reward Coins expanded." caption="The original payment is 100 coins. Change entry 5 for First Harvest and leave the other quests alone." %}

The condition in the conversation decides whether to offer the choice.
`BP_Hero` removes the items and reports the delivery. The **Rewarded**
function on the player state pays the reward when the quest completes.

### Test it across a save

[Play the first day](quickstart.md). Learn Bountiful, sleep and harvest
just one plant. Check the bag for three turnips. Talk to Hale and choose
the hand-in. You should keep one turnip, gain 175 coins and receive four
strawberry seeds. Check the change in your balance because Hale has
already paid you for the first row.

{% include figure.html src="choice.jpg" alt="The player can hand over two turnips to Hale or keep both." caption="The new choice appears when there are at least two turnips in the bag." %}

Save to a slot, return to the title menu and load the same slot. Check
the bag and balance again. **First Harvest** should still be complete.
Talk to Hale once more to check that he does not pay twice.

{% include figure.html src="restored.jpg" size="wide" alt="The reloaded inventory with 255 coins, one spare turnip and four strawberry seeds." caption="In this run the balance rose from 80 to 255 coins. Talking to Hale again after loading left it at 255." %}

For the save path, open `Core/BP_RPGGameState` and compare
`SaveToSlot` with `LoadFromSlot`. Both use `Core/BP_RPGSave` to keep
the bag, quest progress, skills and farm together.

## Add a quest

Elsie needs three pieces of stone for the floor of her stall. This example
counts stone as it enters the bag. The player keeps the stone. To take
payment in items, follow the turnip hand-in above.

### Count an item

1. Add `Quest.Item.Stone` in **Project Settings > Gameplay Tags**.
2. Open `Characters/Hero/BP_Hero` and select **Class Defaults > Quests**.
   Append `Items/DA_Stone` to `ReportedItems` and the new tag to
   `ReportedTags` at the same index. Compile and save.
3. Duplicate `Quests/DA_Quest_Supper` as `DA_Quest_StallFloor`. Set the
   title to **A floor for Elsie** and the description to **Get three pieces
   of stone for the stall.** Clear **Required Quests** to make it available
   immediately. Keep **Track on Start** enabled.
4. Replace the stages with one stage, ID `Gather`, with one objective, ID
   `Stone`. Set its text to **Collect stone**, **Event Tag** to
   `Quest.Item.Stone` and **Count** to `3`. Set the stage to complete
   the quest when the objective is met. Save the asset.

### Offer it at the stall

Open `Dialogue/DA_Dialogue_Elsie`. In **Script**, insert these two lines
after the `speaker` declaration, before the existing conditions.

~~~text
if StallFloor is active -> floor_active
if can start StallFloor -> floor_offer
~~~

Append these sections after the last `end`. The **Let's trade** choices
use Elsie's existing `trade` section.

~~~text
== floor_offer
Elsie: My stall floods every spring. Can you find three pieces of stone?
* I'll get them. -> floor_start
* Let's trade. -> trade
* Maybe later.
end

== floor_start
do start StallFloor
end

== floor_active
Elsie: Wren sells stone at the general store.
* Let's trade. -> trade
* I'll be back.
end
~~~

Click **Apply**, check the graph, then save. **Revert** discards your script
draft. If you edit `Dialogue/Elsie.qds` outside Unreal, right-click the
dialogue asset and select **Reimport**. See the [script reference](/docs/quest-dialogue/script-format/)
for the other conditions and actions.

### Reward and test it

In `Core/BP_RPGPlayerState`, add `DA_Quest_StallFloor` to `RewardQuests`
and `20` to `RewardCoins` at the same index. To point the player to Wren,
append the quest, `Gather` and `Wren` to `GoalQuests`, `GoalStages` and
`GoalTags` respectively. Compile and save.

Talk to Elsie, accept the quest and buy three stone from Wren during shop
hours. The third stone completes the quest and pays 20 coins. Stone already
in the bag when you accept the quest does not count.

## Add a crop

A crop is Farming's **Crop** asset with two items, the harvest and its seeds. This adds beets.

1. **The items.** Duplicate `Items/DA_Turnip` as `DA_Beet` and `Items/DA_TurnipSeeds` as
   `DA_BeetSeeds`; set their names, icons, prices and **Item Id** (`Beet`, `BeetSeeds`).
2. **The crop.** Duplicate `Farm/Crops/DA_Crop_Turnip` as `DA_Crop_Beet`. Set its stages' meshes
   and days, its seasons and yield, and **Item Id** `Beet` and **Seed Item Id** `BeetSeeds`.
   [Grow a crop of your own](/docs/farming-fishing/how-to/#grow-a-crop-of-your-own) has each field.

3. **The hero.** In `BP_Hero`'s **Hands** values:
    - `SeedItems` and `SeedCrops`: add `DA_BeetSeeds` and `DA_Crop_Beet` at the same place, so the
      seeds in hand sow beets. Enable **Handheld** on `DA_BeetSeeds` so it can
      be assigned to a hotbar shortcut.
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

Each villager has a character Blueprint, a role that sets their schedule and a dialogue asset.
To make an innkeeper called Ivy, start with Mara.

{% include figure.html src="villagers.jpg" size="wide" alt="The ten villagers with their names, from Mayor Hale to Elsie." caption="The villagers share a skeleton. Each has a separate mesh, so you can change one character without changing the others." %}

1. Duplicate `Characters/Villagers/BP_Villager_Mara` as `BP_Villager_Ivy`, `DA_Role_Mara` as `DA_Role_Ivy`
   and `MI_Villager_Mara` as `MI_Villager_Ivy`, and `Dialogue/DA_Dialogue_Mara` as `DA_Dialogue_Ivy`.
2. In `DA_Role_Ivy`, set her schedule: the hours she sleeps, works, eats and spends in the square.

    {% include figure.html src="role.png" alt="DA_Role_Mara open: Label Mara, Faction NPC.Faction.Villager, her Needs, Behaviors and Conversations, and her Schedule with its first entry opened: From 23 To 6, Activity NPC.Activity.Sleep." caption="Mara's role: her first hours, asleep from 23 to 6." %}

3. Open `BP_Villager_Ivy`, set `Look` to `MI_Villager_Ivy` in its defaults, and click **Open Full
   Blueprint Editor** for its components.

    - **Mesh** starts with `SK_Villager_Mara`. To try another silhouette, choose
      `SK_Villager_Wren`. Both use `ABP_Villager`. The `Look` material sets the colours at
      play time. The optional `WornA` and `WornB` defaults add gear, as on Rowan.
    - On **Brain**, set **Display Name** and **Save Id** to `Ivy`. Choose `DA_Role_Ivy` as her role.
      The duplicate inherits Mara’s save ID. Each villager needs a unique one to restore their own state.
    - On **Speaker**, choose `DA_Dialogue_Ivy` for **Dialogue**, set **Speaker Id** to `Ivy`
      and add `Quest.Talk.Ivy` as the **Talk Event Tag**.
    - Set **Marker** to her name.
    - On **Vendor**, set her goods. If she keeps no shop, clear the inherited goods.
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
Brookhollow > Farming & Fishing System > Wake Hour**), and the shops' hours are in their keepers'
talk, as `if Hour >= 9`.

## Your own hero

For a quick colour change, open `BP_Hero` and swap the first two materials in
**Class Defaults > Looks**. Start a game to see the host wearing the second player's
colours. In co-op, `Dress` reads each player's join order and applies that entry to
material slot 0. The four material instances are `MI_Player_0` through `MI_Player_3`
in `Characters/Hero`.

{% include figure.html src="equipment.jpg" size="wide" alt="The hero in a tunic, then wearing a straw hat, leather jerkin and backpack viewed from the front and back." caption="The worn pieces follow the hero's pose. Find them under Characters/Hero as SK_HeroGear assets." %}

Brookhollow includes its own hero and animations. The skeleton uses UE5 mannequin bone
names. To use a character from your project, such as Manny or Quinn from the Third Person template, work in a copy of the game.

1. Right-click `ABP_Hero`, choose **Retarget Animations**, select the new mesh
   and choose a folder for the copies. Include the `AM_Hero_*` montages.
2. In `BP_Hero`, set **Mesh** to your character, **Anim Class** to the retargeted animation
   Blueprint and the montages under **Moves** to the retargeted copies.
3. Give **Looks** four materials that fit the new mesh, or bypass **Set Material** in
   `Dress` to keep its own colours. Keep the nameplate logic for co-op.
4. Equip a hat and a backpack and try a farming action. If the proportions differ,
   refit the worn pieces and check the tool grip.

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
