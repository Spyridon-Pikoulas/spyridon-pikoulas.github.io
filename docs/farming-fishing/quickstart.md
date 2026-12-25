---
layout: guide
title: "Quickstart · Farming & Fishing System"
nav: Quickstart
order: 3
permalink: /docs/farming-fishing/quickstart/
description: "Plant and harvest a turnip, set up a pond and catch a fish in Unreal’s Third Person map with the default tools."
---

# A field and a pond in your map

Start with the **Third Person** template and the [plugin enabled](install.md). Keep **Add to Players**
on in **Project Settings > Plugins > Farming & Fishing** so the pawn gets the tools and HUD.
The steps use the default keyboard and mouse controls. To explore the finished farm first,
[play the demo](#play-the-demo).

## 1. Give the player seeds

The plugin ships thirteen crops to start from. A turnip is the quickest: it grows in spring, the
season play begins in, and is ready after three watered days.

1. Open **Edit > Project Settings** and pick **Farming & Fishing** under **Plugins** on the left.
2. Add `DA_Crop_Turnip` to **Player Seeds** with the **+** button. If it’s already listed, keep the existing entry.

    {% include figure.html src="settings.png" alt="Project Settings, Plugins, Farming and Fishing: Add To Players ticked, Player Seeds opened to its one entry, Index 0, DA_Crop_Turnip, and Player Planters with two; the calendar below." caption="**Player Seeds** with its one entry, the turnip: every player now carries turnip seeds." %}

Every player's Farmer Component now carries turnip seeds. The other crops are beside it in
**Plugins > Farming & Fishing System > Data > Crops**; [Crops and fish](crops-and-fish.md) lists
their seasons and growing times.

## 2. Place a field

1. Open the **Place Actors** panel (**Window > Place Actors**) and search for `Farm Area`.

    {% include figure.html src="place.png" alt="The Place Actors panel searched for Farm Area, with Farm Area as the one result." caption="**Farm Area** in **Place Actors**." %}

2. Drag **Farm Area** onto the ground a few metres in front of the **Player Start**. A green box
   appears, 10 m square.
3. With it selected, find **Box Extent** in the **Details** panel and set it to `300`, `300`,
   `100`. The field is now 6 by 6 tiles of 1 m.

    {% include figure.html src="extent.png" alt="The selected Farm Area's Details: its Bounds component picked at the top, and under Shape, Box Extent 300, 300, 100." caption="**Box Extent** is on the area's **Bounds** box: pick it at the top of the **Details** if you don't see it." %}

The box's middle should sit about on the ground: the tiles are laid on whatever ground lies
between its top and bottom, so a slope or a landscape works too.

## 3. Farm

1. Press **Play** and walk up to the field. The tile in front of you is outlined, and the text
   above the tool bar describes the tile.

    {% include figure.html src="tile.jpg" alt="The player on the field in the Third Person map, seen from above, a white outline on the tile ahead of her, and Untilled over the tool bar at the bottom." caption="Face the outlined tile while changing tools." %}

2. Press <kbd>2</kbd> for the hoe and click: the tile is tilled.
3. Press <kbd>4</kbd> for the seeds and click: a turnip seed is planted.

    {% include figure.html src="plant.jpg" alt="The crop card shows a turnip at stage 1 of 4. The earliest harvest is in three days, and the plant needs water today." caption="The selected seed appears above the toolbar. Press <kbd>E</kbd> to cycle through the seeds you added." %}

4. Press <kbd>3</kbd> for the watering can and click: the soil darkens, watered.

    {% include figure.html src="watered.jpg" alt="The can pours onto the seedling. Its soil darkens and the crop card reads Watered today." caption="The can holds 20 waterings. Refill it at a Fishing Water with **Refills Cans** enabled." %}

5. Open the console with <kbd>&#96;</kbd>, run `Farm.Day` and close the console. That advances
   the clock by 24 hours. Look at the crop card. You should have two growing days left.
6. Water again and run `Farm.Day`. Repeat once more. A rainy day supplies its own water.
   After three watered days the turnip is ready. Press <kbd>1</kbd> for the hand and click to harvest.

    {% include figure.html src="ready.jpg" alt="The turnip has grown a full set of leaves. The card reads Ready to pick." caption="Switch to the hand to harvest." %}

Left to run, the calendar moves on 30 real seconds a game hour, so a game day takes 12 minutes. A
crop left dry for three days withers: clear it with the hand or the hoe.

> [!TIP]
> `Farm.GrowAll` brings every crop to its ready stage at once, and `Farm.Season` jumps to the next
> season. The [reference](reference.md#console-commands) lists all the commands.

## 4. Make a pond

1. If your map has no water yet, place a **Cube** from **Place Actors**, flatten it to a pond
   (scale it to `12`, `8`, `0.2`) and give it a blue material. Put it on the ground to one side
   of the field.
2. Search **Place Actors** for `Fishing Water` and drag it onto the pond. Set its **Box Extent**
   to cover the water, and move it so the top of the Fishing Water's box is level with the water's
   surface: that is where the bobber floats.
3. Set its **Fish Table** to `DA_FishTable_Pond`, whose bluegill bite in every season, at any
   hour.

    {% include figure.html src="pond.png" alt="The Fishing section of the selected Fishing Water's Details: Fish Table DA_FishTable_Pond and Refills Cans ticked." caption="The pond's settings. **Refills Cans** lets the watering can fill here." %}

## 5. Fish

1. Press **Play** and stand at the water's edge, facing it.
2. Press <kbd>6</kbd> for the rod, then hold the left mouse button. The marker moves
   from 3 m to 14 m in one second. Keep holding to bring it back towards the shore.
   Release when the marker is over the pond and the HUD says **Release to cast**.

    {% include figure.html src="cast.jpg" alt="The player holding the rod at the pond's edge, a marker on the water and the cast prompt above the tool bar." caption="Charging a cast. The marker shows only over a Fishing Water." %}

3. Wait for **Bite!** before clicking again. Press and hold to hook the fish and start reeling.

    {% include figure.html src="bite.jpg" alt="The player at the pond's edge, her line out on the water, and Bite! in yellow in the middle of the screen." caption="A bite lasts about a second: click before it passes." %}

4. Hold the button to raise tension and release to lower it. Follow the prompts to stay
   in the marked band. Watch the catch percentage rise. Too much tension snaps the line.

    {% include figure.html src="reel.jpg" alt="The tension bar and catch percentage above the tool bar, with the line out to the bobber on the water." caption="Reeling: hold to raise the tension, let go to lower it." %}

5. The fish is caught: the HUD names it and its size.

    {% include figure.html src="caught.jpg" alt="The player at the pond with the rod, the message naming the fish caught and its size in cm under her." caption="Caught." %}

`Fish.Table` in the console says which fish can bite at each water now, and why the others can't.

## Play the demo

The plugin comes with a small farm to play: a field already growing with two sprinklers, a
greenhouse, an orchard, a pot and a raised bed, a hen pen and a cow's pasture, a pond with a
dock, and a cottage with a bed to sleep in.

1. In the Content Browser, open **Settings** and turn on **Show Plugin Content**, and **Show
   Engine Content** too if the plugin is installed to the engine.
2. Open **Plugins > Farming & Fishing System > Demo > L_Farm** and press **Play**.

In the Windows download, dismiss the title with any key. In the editor you start directly
on the farm. Leave the camera where it is for your first harvest.
Click with the hand to pick the turnip in front of you. Press <kbd>4</kbd> and click to plant,
then <kbd>3</kbd> and click to water. Follow the path to the dock for your first catch.
Back in the yard, use the hand to fill a trough, pet an animal and collect eggs or milk.

| Action | Keyboard and mouse | Gamepad |
|---|---|---|
| Choose a tool and use it | <kbd>1</kbd>–<kbd>7</kbd> or wheel, then left click | Bumpers, then RT |
| Change the seed, planter or bait | <kbd>Q</kbd> or <kbd>E</kbd> | Y or X |
| Open controls or the guide | <kbd>I</kbd> or <kbd>G</kbd> | D-pad down or right |
| Inspect the basket and fish book | <kbd>Tab</kbd> | View |
| Sleep beside the bed | <kbd>Z</kbd> | B |

Press <kbd>T</kbd> to wait an hour or <kbd>F3</kbd> for the next season. The host can save
with <kbd>F5</kbd> and load with <kbd>F9</kbd>. The save includes the host’s basket, tasks,
can and fish book. Guests keep their current supplies. **Pressing R or Menu twice erases
the demo save and restarts the farm.**

For two players, set **Number of Players** to 2 and **Net Mode** to **Play As Listen Server**
under the **Play** button's menu, then Play. The map uses its own game mode, so your project's
stays as it is. Its farmer wears the Third Person template's mannequin where your project has it.

## Where to go next

In your own map, the default setup gives you unlimited seeds. To spend seeds and keep
what you pick or catch, [connect your inventory](how-to.md#hand-the-harvest-to-your-inventory).
If you also own Inventory, Equipment & Crafting, try [one seed in co-op](inventory.md).
You can also add

- [your own crop](how-to.md#grow-a-crop-of-your-own) and [your own fish](how-to.md#add-fish-of-your-own);
- [your day and night cycle](how-to.md#follow-your-own-day-and-night) driving the calendar;
- [saving the farm](how-to.md#save-and-load-the-farm) and [multiplayer](how-to.md#play-it-in-multiplayer).
