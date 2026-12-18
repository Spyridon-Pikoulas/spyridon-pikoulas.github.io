---
layout: guide
title: "One seed in co-op · Farming & Fishing System"
nav: One seed in co-op
order: 7
permalink: /docs/farming-fishing/inventory/
description: "Connect Farming & Fishing to Inventory in two Blueprint graphs. Spend the right player’s seed, recover a harvest from a full bag and store a fish’s length."
---

# One seed in co-op

Give the guest one seed and the host three. The guest plants once,
then recovers a harvest that didn’t fit in their bag.

<video controls playsinline preload="none" style="width:100%;height:auto;aspect-ratio:16/9" aria-label="One seed in co-op. Two players test the farm and their bags." poster="/docs/farming-fishing/shots/one-seed.jpg" src="/docs/farming-fishing/shots/one-seed.mp4"></video>

[Play the 28-second clip](/docs/farming-fishing/shots/one-seed.mp4) · [Read the transcript](/docs/farming-fishing/shots/one-seed.txt)

We used UE 5.6.1 and two separately sold plugins, **Farming & Fishing System**
1.5.0 and [Inventory, Equipment & Crafting System](/docs/inventory-crafting/) 1.1.
Using your own inventory? [Implement the same two functions](how-to.md#hand-the-harvest-to-your-inventory).

## Set up the field and bag

Use the Third Person [field and pond](quickstart.md) with
`DA_Crop_Turnip` in **Player Seeds**. Leave **Add to Players** and
**Add Player Component** on. Duplicate `DA_FishTable_Pond`, keep only
Bluegill and assign the copy to **Fishing Water**.

Both plugins use the number keys. In **Project Settings > Plugins > Inventory > Input**,
replace these lists to free **1–7** and the wheel for farming. Keep **I** to
open the bag and set **Input Priority** to 0.

| Key list | Use only |
|---|---|
| Hotbar Keys | Eight |
| Hotbar Next Keys | Page Down |
| Hotbar Previous Keys | Page Up |
| Interact Keys | F |

In **Project Settings > Gameplay Tags**, add `Fish.LengthCm`. Copy these
definitions from Inventory’s **Examples > Items** to your Content folder.
Set **Display Name** and **Max Stack** as shown. Clear **Traits**, then
add **Quality** to the turnip alone.

| Original | Your copy |
|---|---|
| `DA_Wheat` | `DA_TurnipSeeds`<br>Turnip seeds · 10 |
| `DA_Carrot` | `DA_Turnip`<br>Turnip · 10 |
| `DA_Bream` | `DA_Bluegill`<br>Bluegill · 1 |

Add **Inv Container** to `BP_ThirdPersonCharacter` with the default bag
tag, **Grid** off, 2 columns and 1 row. If the shortcuts overlap the
farm tools, set **Shortcut Count** to 0.

Add **Farm Inventory** under **Class Settings > Implemented Interfaces**
and compile. The server calls the character using the tool, so wire
**Self** to each **Anyone** pin.

## Spend the last seed

Open **Consume Farm Item** under **My Blueprint > Interfaces**.

1. Branch on **Item Id** = `TurnipSeeds` **AND** **Count Item** for
   `DA_TurnipSeeds` ≥ **Count**. Return false if either check fails.
2. On true, call **Take Item** with the same item and **Count**.
   Return true only if the number removed equals **Count**.

{% include figure.html src="spend.png" size="wide" alt="Consume Farm Item checks the seed ID and count before calling Take Item on Self." caption="Check the quantity before removing anything. Click either graph to enlarge it." %}

## Keep the grade or length

In **Add Farm Item**, wire **Item Id** to **Switch on Name**. On both
branches, **Make Inv Item Stack** with the incoming **Count** and call
**Give Stack** with **Drop Rest** checked.

- **Turnip** uses `DA_Turnip`. Connect **Quality** to the stack’s **Quality**.
- **Bluegill** uses `DA_Bluegill`. Leave stack **Quality** at 0. Incoming
  **Quality** is length in whole centimetres. Wire it to **Value** on
  **Make Inv Tag Value** with tag `Fish.LengthCm`. Pass this entry
  through **Make Array** to **Values**.

{% include figure.html src="collect.png" size="wide" alt="The turnip branch passes the crop grade to Quality. The bluegill branch stores Fish.LengthCm in Values. Both Give Stack nodes have Drop Rest checked." caption="Drop Rest leaves a pickup at the player’s feet when there’s no room." %}

**Only these three IDs are mapped.** Map each new cost and reward before
use. **Add Farm Item** cannot refuse a reward, so an unmapped ID loses it.
Granting it again from **On Harvested** or **On Fish Caught** duplicates it.

## Try it with two players

Space four **Inv Pickup** actors apart. In **Stack**, set two to
`DA_TurnipSeeds` with counts 3 and 1, one to `DA_Apple` and one to
`DA_Bread` (**Loaf**). In the Play menu, choose **2 players** and
**Play As Listen Server**.

1. Press **F** to take three seeds as host and one as guest. As guest,
   select **2** and click two tiles to till them. Select **4** and click
   both. The second gives **No seeds**.
2. Select **3** and click to water. Run `Farm.Day` in the **host** console.
   Repeat for three watered nights. Rain counts. After watering, **Walk Up**
   may have moved you. Step back and aim at the planted tile again.
3. As guest, pick up the apple and loaf. With both slots full, select **1**
   and click the ripe turnip. Look for the pickup at your feet.

<div class="gallery">
{% include figure.html src="no-seeds.jpg" alt="No seeds after the guest tries to plant a second tile." caption="One seed plants one tile." %}
{% include figure.html src="pick-turnip.jpg" alt="The guest stands by the harvest with a Pick up Turnip prompt." caption="The crop is off the field and waiting to be collected." %}
</div>

Walk away. Open the bag with **I**, right-click the apple to drop it
and close the bag. Approach the turnip until **Pick up Turnip** appears.
Press **F** twice. Only one turnip should reach the bag.

Drop the loaf away from the field. At the pond, use **6** and
[catch a bluegill](quickstart.md#5-fish). Open both players’ bags.

<div class="gallery">
{% include figure.html src="guest-bag.jpg" alt="The guest’s two slots contain one silver turnip and one fish." caption="Guest · One silver turnip and one bluegill. The copies still use the original item art." %}
{% include figure.html src="host-bag.jpg" alt="The host’s stack of three turnip seeds remains in the first slot." caption="Host · All three seeds remain." %}
</div>

## Check the fish length

`Inventory.Dump` omits **Values**. After the bluegill’s **Give Stack**,
loop over **Inv Container → Get Stacks**. Connect **Array Element** to
**Break Inv Item Stack**. Promote its **Values** pin to a character
variable and connect the **Loop Body** to the new **Set** node.

In the Blueprint debugger, select the server’s copy of the guest character.
Set a breakpoint on **Set**. Continue until **Item** is `DA_Bluegill`.
Hover over the wired **Values** input on **Set**. The breakpoint pauses
before assignment, so the variable may still show the turnip’s empty array.
`Fish.LengthCm` should match the rounded catch message. In the video,
13.8 cm becomes **14**.
