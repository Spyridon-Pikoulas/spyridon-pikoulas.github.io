---
layout: guide
title: "Inventory, Equipment & Crafting System"
guide: "Inventory, Equipment & Crafting System"
nav: Overview
order: 1
permalink: /docs/inventory-crafting/
description: "Build a multiplayer inventory in Unreal Engine 5.6–5.8 with Blueprint or C++. Try the market demo or give a Third Person character a working inventory."
---

# Inventory, Equipment & Crafting System

Start with a bag on your existing character. A stack of twelve apples takes one slot.
Link it to a shortcut and eat an apple. The bag and the shortcut both show eleven.

The market gives you 14 base slots. Your pack, pouch and belt add another 21 to the
same bag. [See how the bonuses work](how-to.md#add-space-to-the-main-bag).
You can also build a survival grid, or a pack whose contents travel with it when dropped.

**[Build your first inventory](quickstart.md)** · **[Explore the demo](#the-demo)** · **[Find a Blueprint node](reference.md)**

{% include figure.html src="demo-bag.jpg" size="wide" alt="The bag, its free slots and the equipment panel in the market demo." caption="Each stack takes one slot. Shortcuts point to supplies in the bag." %}

## Is it a fit for your game?

The plugin runs on **Unreal Engine 5.6, 5.7 and 5.8** for Windows and Mac. It includes
C++ source and exposes the gameplay features to Blueprint. Keep your character, controller and
Save Game class. The plugin enables Enhanced Input and Gameplay Abilities. Only the optional
ability and effect traits need an Ability System Component on your character.

| If you need… | Start here |
|---|---|
| A basic pickup and equipment loop | [Install](install.md), then [craft and wear a hat](quickstart.md) in the Third Person template. |
| A backpack that adds slots or several equipped bags | [Add room to one inventory](how-to.md#add-space-to-the-main-bag) and [link shortcuts](how-to.md#give-the-player-shortcuts). |
| A survival grid or wearable storage | [Set item sizes](how-to.md#make-the-inventory-a-grid) and [give a pack its own slots](how-to.md#give-the-player-a-bag-they-wear). |
| Crafting and an economy | [Build a workbench](how-to.md#craft-at-a-workbench), [stock a vendor](how-to.md#set-up-a-vendor) or [connect a wallet](how-to.md#keep-money-in-a-wallet). |
| A co-op game | [Set up multiplayer](how-to.md#play-it-in-multiplayer), [trade items](how-to.md#trade-between-two-players) and [save players and the world separately](how-to.md#save-and-load). |
| A custom interface | [Replace the widgets](how-to.md#use-your-own-ui) or [bind your own input](how-to.md#use-your-own-input). Inventory state lives outside the UI. |

## The demo

**Try it first:** download the [Windows demo](https://github.com/heyheythere-games/inventory-crafting-demo/releases/latest)
or open **Plugins > Inventory, Equipment & Crafting System > Demo > L_InvDemo** in the
[Content Browser](install.md#enable-it-in-your-project) and press **Play**.

{% include figure.html src="demo-square.jpg" alt="The player in the village square between the well and market stalls." caption="Market day: the well, the stalls and an errand." %}

### A first lap of the market

1. **Check your space.** Press <kbd>Tab</kbd>. Double-click the Hip Pouch in the
   equipment panel. The bag shrinks from 35 slots to 32. Equip the pouch again to
   restore the three slots. Sort by **Type**, close the inventory and press <kbd>2</kbd>
   to eat one apple.
2. **Compare belts.** Point at the Ranger's Belt and check the stat changes. Double-click
   to wear it. The whetstones stay in the bag, ready to use at the smithy's anvil.
3. **Make a lantern.** At the carpenter's workbench, press <kbd>E</kbd>, select **Lantern** and
   craft it from two logs and one iron ingot. Equip it in a side slot.
4. **Try the market.** Pull carrots from the field. Keep five for the inn and sell any extra
   to the greengrocer. You can buy more there if the field is empty. Past the stalls,
   Bram offers honey in exchange for goods or coins.
   A changed offer clears both confirmations.
5. **See what persists.** Press <kbd>F5</kbd>, take something from the crate, then press
   <kbd>F9</kbd>. Compare the crate and your inventory with the state you saved.
   The host's save includes the world, their inventory, Bram's stock and the errand.
   Guest inventories aren’t part of this demo save. The host can load it once
   all guests have disconnected.

**Try a full bag.** In a fresh market game, remove the Traveller’s Pack. The 21
remaining slots hold the starting supplies. The pack drops at your feet.
Close the inventory and pick up the pack with <kbd>E</kbd> or the controller’s **X**
button to wear it again. [How gear changes storage](how-to.md#add-space-to-the-main-bag).

{% include figure.html src="demo-repair.jpg" alt="Repair Sword at the anvil compares current and repaired durability alongside the whetstone cost." caption="Repairing the sword at the anvil." %}

{% include figure.html src="demo-trade.jpg" alt="The player and Bram offer items and coins in separate panels with a value and confirmation for each side." caption="Trading with Bram: nothing changes hands until both are ready." %}

### Controls

| Action | Keyboard and mouse | Gamepad |
|---|---|---|
| Open or close inventory | Tab | View |
| Reach worn gear | Click a slot | Press left from the bag's first column, then left again to cross the character |
| Interact in the world | E | X |
| Equip or use in the inventory | Double-click | X |
| Move a stack | Drag | A to pick up, A to place |
| Move a full stack to or from a chest | Shift-click | Y |
| Assign a shortcut | Point at a bag item and press a number key | A on the item, then A on the shortcut |
| Change pages | Q / E | LB / RB |
| Use a shortcut | Number keys | D-pad up |
| Select a shortcut | Mouse wheel | D-pad left / right |
| Show the controls card | I | D-pad down |
| Open the demo guide | G | Y |

In your own project, <kbd>I</kbd> and <kbd>Tab</kbd> both open the inventory by default.
The demo reserves <kbd>I</kbd> for its controls card.

> [!WARNING]
> **Starting over deletes your demo save.** Press <kbd>R</kbd> twice or the gamepad Menu
> button twice outside the inventory and guide only if you want to reset the market.
> To return to your last save, use <kbd>F9</kbd> with no guests connected.

The screenshots show the market with Manny and Quinn. The demo uses them when
your project has the Third Person meshes and animations. Epic's assets are separate.

In a Blank project, the plugin supplies an animated adventurer and villagers.
Equipping Boots changes the slot and stats, but the adventurer always wears brown
boots. The demo fits gear to these characters separately. Use **Get Stacks** on
their equipment component to see what's equipped. **Get Worn Mesh** won't find
their custom attachments.

## What's in the zip

| Folder | Contents |
|---|---|
| `Source/InventoryCrafting` | Runtime components, widgets, replication and save functions |
| `Source/InventoryCraftingGAS` | Traits for abilities and effects |
| `Source/InventoryCraftingDemo` | Market characters, controls and activities |
| `Content/Examples` and `Content/Icons` | 47 items with icons, 20 recipes and the `LT_Chest` loot table |
| `Content/Gear` | 15 socket meshes plus a jerkin and boots skinned to the UE5 mannequin skeleton |
| `Content/Data` and `Content/UI` | `DA_InvStyle`, frames, fonts and preview and glint materials |
| `Content/Meshes` and `Content/Materials` | The default sack for dropped items and loot bags |
| `Content/Demo` | The market map and its assets |

See [Concepts](concepts.md) for how the parts fit together or [Troubleshooting](troubleshooting.md)
for common problems. For support, use the Fab comments or email
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com) with your engine version and what happened.
