---
layout: guide
title: "Changelog · Inventory, Equipment & Crafting System"
nav: Changelog
order: 8
permalink: /docs/inventory-crafting/changelog/
description: "The versions of Inventory, Equipment & Crafting System and what each one changed."
---

# Changelog

[Update the plugin](install.md#update-it) · [Changes for existing projects](#updating-from-10)

## 1.1

Unreal Engine 5.6, 5.7 and 5.8 on Windows, Mac and Linux.

### Storage and equipment

- The market uses one inventory with a slot per stack. **Extra Bag Slots** on worn gear
  expand it. When gear comes off, stacks that no longer fit drop at the player’s feet.
  The removed gear also drops if there’s no room for it.
- [Shortcuts](how-to.md#give-the-player-shortcuts) point into the bag and survive sorting,
  depletion and saving. Existing hotbar containers keep their own stacks.
- [Store matching](how-to.md#store-matching-supplies) moves compatible supplies to an open
  chest while leaving shortcut items in the bag.
- **[Wearable bags](how-to.md#give-the-player-a-bag-they-wear)** have their own storage and can
  extend the hotbar. Crafting and vendors can use the contents. A bag keeps them when
  dropped, stored or saved. If the inventory is full, picking up a bag equips it when its
  slot is free.
- **[Loot bags](how-to.md#leave-a-loot-bag-where-a-player-falls)** let anyone recover a fallen
  player's belongings. The default lifetime is ten minutes. **Save World** keeps the time left.
- **Capacity** counts occupied cells, including each item's full footprint. Use **Get Used Slot
  Count** in Blueprint. **Largest Item** can restrict a hotbar to single-cell items.
- **Gear comparisons** account for quality. Empty slots show the equipment icon. Rarity
  colors are softer and the background blur is lighter.
- **Restoring a save** preserves pickup auto-collection and remaining lifetime. Items that
  no longer fit the slots, grid, weight limit or filters drop beside the owner.
  Restore the world before player inventories to keep those drops.

### Crafting, buying and trading

- **[Repair, upgrade and dismantle](how-to.md#repair-upgrade-and-dismantle-at-an-anvil)**
  recipes work on a target item or matching tags. **Stats Per Grade** defines the bonus for
  each upgrade. Players can preview the result before spending materials.
- **Combine** lets players drop one ingredient onto another. At a station, the recipe list
  shows only what that station can make. Saved orders resume with their remaining time and batches.
- **[Player trades](how-to.md#trade-between-two-players)** require two confirmations. The server
  clears both if an offer changes and checks space on both sides before transferring anything.
  Coin offers require a wallet on both sides. A vendor refuses a filled bag.
  Two clients traded on both listen and dedicated servers.
- **Controls** now include sorting by type, rarity, value or weight, a quantity picker with
  prices, and mouse wheel selection on the hotbar. Disable the picker with **Ask Amounts**.
  Double-click to use or equip. Right-click drops an item outside a shop and requests a sale
  at a vendor. A rejected sale leaves the item in place.

### Examples and developer tools

- The market includes an animated cast for Blank projects. The Third Person
  version keeps the template mannequins when the meshes and animations are present.
- The market adds a trading partner, timed loot, a smithy, workbench and cooking fire.
  The demo remembers the inn errand and Bram's stock. Walls and roofs fade from view indoors.
- The examples add 22 items and 12 recipes, bringing the totals to 47 and 20. The jerkin and boots have physics assets. Meshes have simple
  collision and lightmap UVs.
- Added `Inventory.TakeAll`, `Inventory.Offer` and `Inventory.Confirm` to the console.

## Updating from 1.0

Existing recipes default to **Make**. **Sort Items** and **Sort Container** default to Type.
**Compare** accepts a quality grade and defaults to 0. Custom styles keep their rarity colors.
If your settings point to the bundled style, select `DA_InvStyle` in **Data** again.

## 1.0 (November 2026)

Unreal Engine 5.6, 5.7 and 5.8, on Windows, Mac and Linux. The first release:

- items as primary data assets, with traits for equipping, using, durability and quality, and
  Blueprint traits of your own;
- containers as slots or grids, with weight, tag and slot limits, for bags, hotbars, chests,
  crates and stalls;
- equipment by slot tag, its stats summed and its gear on the body for every player, as meshes on
  sockets or skinned pieces;
- crafting with recipes, stations, a queue and unlocks;
- vendors with stock and prices, a wallet of currencies by tag (or coins as items), and seeded,
  weighted loot tables;
- pickups and Interact, with a glint on what's in reach;
- server-checked requests and fast-array replication, tested with two players on a listen server;
- save and load of players' containers and the level's pickups, chests and stock;
- the default screen and HUD for mouse, keyboard and gamepad (the keyboard and gamepad focus on
  the page open, as the screen opens or turns a page), the character preview, and the style asset;
- Gameplay Ability System traits: abilities and effects while worn, an effect on use;
- the `Inventory.*` console commands, the Gameplay Debugger's **Inventory** category and Data
  Validation;
- 25 example items with their icons, 8 recipes, a loot table, the gear, and the market-day demo.

Updated in place in November 2026, still 1.0: a skinned piece is worn only on a body with a mesh
on its skeleton, and the looks are made again when the body's mesh changes (on a body with no
mesh, Unreal Engine 5.8 raised an ensure as the demo started). Without the Third Person
mannequins, the demo's player and villagers are plain painted figures.
