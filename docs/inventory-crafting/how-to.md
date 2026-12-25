---
layout: guide
title: "How-tos · Inventory, Equipment & Crafting System"
nav: How-tos
order: 4
permalink: /docs/inventory-crafting/how-to/
description: "Answers to the common tasks in Inventory, Equipment & Crafting System: your own items, traits and recipes, giving and taking items, stations, repairs, upgrades and combining, chests, loot bags, vendors, a wallet, grids, worn bags, sorting, gear on your own character, saving, your own UI and input, multiplayer, trade between players, GAS, and heyheythere's other plugins."
---

# How-tos

The examples use the [quickstart character](quickstart.md). Each starts in Blueprint.
Use the C++ snippets if you call the same components from code.

| Task | Examples |
|---|---|
| Define items | [Create an item](#make-an-item-of-your-own) · [Add a trait](#make-a-trait-of-your-own) · [Equip gear](#show-gear-on-your-own-character) |
| Organize storage | [Grids](#make-the-inventory-a-grid) · [Worn bags](#give-the-player-a-bag-they-wear) · [Sorting](#sort-the-inventory) |
| Build an economy | [Recipes](#craft-at-a-workbench) · [Repair and upgrades](#repair-upgrade-and-dismantle-at-an-anvil) · [Vendors](#set-up-a-vendor) · [Wallets](#keep-money-in-a-wallet) |
| Connect a game | [Save and load](#save-and-load) · [Custom UI](#use-your-own-ui) · [Input](#use-your-own-input) · [Multiplayer](#play-it-in-multiplayer) · [Trade](#trade-between-two-players) |

## Make an item of your own

1. In the Content Browser, click **Add > Miscellaneous > Data Asset**, pick **Inv Item
   Definition**, and name it `DA_Torch`.
2. Open it and fill in what it is:

    | Field | Value |
    |---|---|
    | Display Name | `Torch` |
    | Icon | your texture, square, 256 px or more |
    | World Mesh | its mesh when it lies on the ground |
    | Max Stack | `5` |
    | Weight | `0.5` |
    | Tags | `Inv.Category.Tool` (the inventory's **Tools** tab shows it) |
    | Rarity | `Inv.Rarity.Common` |
    | Value | `4`, what a vendor charges for it |

3. Under **Traits**, click **+** and pick what it does. For a torch carried in the off hand,
   **Equippable** with **Slot Tag** `Inv.Slot.Hand.Off` and **Mesh** your torch mesh.

    {% include figure.html src="item.png" alt="The Straw Hat item open: Display Name Straw Hat, its description, Icon T_Inv_straw_hat, World Mesh empty, Max Stack 1, Weight 0.3, Size 2 by 1, Tags Inv.Category.Gear, Rarity Inv.Rarity.Poor, Value 6; Traits with one Equippable: Slot Tag Inv.Slot.Head, Stats with one element, Mesh SM_InvGear_StrawHat, Skinned Piece empty, Socket head." caption="The example `DA_StrawHat`: an item worn on the head." %}

Give it to the player with `Inventory.Give Torch` in the console to try it. The plugin's 45
examples in **Examples > Items** are a start: copy one to your own folder and change it.

## Give and take items from your game

For a quest's reward, a chest your code fills or a harvest, use the **Inventory Library**'s nodes
on the server, with any of the player's actors (pawn, controller or player state):

- **Give Item** (Item, Count, Drop Rest) fills matching stacks first, then free slots in
  the main bag and other supply containers. If a separate wearable bag doesn't fit, it can
  go straight into an empty equipment slot. **Drop Rest** puts any excess at the player's feet.
  The return value is the quantity accepted.
- **Take Item** (Item, Count): out of them, the smallest stacks first. Returns how many.
- **Count Item** (Item): how many they carry.

**Give Stack** gives a stack with its own quality, wear and values: **Make Stack** from the item,
then set them. For a container that isn't a player's, a chest say, call **Add Item** and **Remove
Item** on the container itself.

```cpp
#include "InvLibrary.h"

// on the server
const int32 Given = UInvLibrary::GiveItem(PlayerPawn, Torch, 3);
if (UInvLibrary::CountItem(PlayerPawn, Torch) >= 3)
{
    UInvLibrary::TakeItem(PlayerPawn, Torch, 3);
}
```

To react to items coming and going, bind the container's **On Item Count Changed**, on the server:
it gives the item and the change, above 0 for in.

## Make an item do something when used

Give the item a **Usable** trait (its **Verb**, `Eat` or `Drink`, is the tooltip's word). Using
it, by double-click, the gamepad's **X** or the hotbar's use key, then fires the player's **On Item
Used**, on the server, before one is spent.

1. In your game mode Blueprint, override **Handle Starting New Player**: call the parent first,
   then **Find Player** with **New Player**, and bind its **On Item Used**. The plugin adds the
   player's **Inv Player** as they log in, which is after **Event OnPostLogin** and before this,
   for every player, late joiners too.
2. In the bound event, check the stack's **Item**, and do what it does: heal the user, add to their
   hunger.

With the Gameplay Ability System, add the **Apply Effect On Use** trait beside **Usable** instead,
and pick the Gameplay Effect: it is applied to the user's ability system.

## Make a trait of your own

A trait is an object in the item, and a Blueprint can be one.

1. Make a Blueprint class whose parent is **Inv Item Trait**, `BPT_Glow`.
2. Override what it should do:
    - **On Equipped** and **On Unequipped**, on the server, with the equipment, the stack and the
      slot;
    - **On Use**, on the server, with the user, the container and the stack; return true when it
      took effect. On an item without **Usable**, that makes it usable. **Usable** always takes
      effect itself, so with it one is spent on every use, whatever you return;
    - **Get Tooltip Lines**, to add lines to the tooltip, on the machine that draws it.
3. Add it to an item's **Traits**: it's listed with the plugin's own.

## Craft at a workbench

1. Make a recipe: **Add > Miscellaneous > Data Asset**, **Inv Recipe**, `RC_Torch`, and set:

    | Field | Value |
    |---|---|
    | Inputs | `DA_Logs` × 1 |
    | Outputs | `DA_Torch` × 2 |
    | Station Tag | `Inv.Station.Workbench` |
    | Time | `3` (seconds a batch takes) |
    | Category | `Inv.Category.Tool`, the crafting page's tab |

    {% include figure.html src="recipe.png" alt="The Lantern recipe open: Display Name Lantern, Inputs DA_Logs 2 and DA_IronIngot 1, Outputs DA_Lantern 1, Station Tag Inv.Station.Workbench, Time 2, Unlock Tag empty, Category empty." caption="The example `RC_Lantern`, made at a workbench." %}

2. Add it to the **Recipes** of the player's **Inv Crafter**.
3. Open your workbench's Blueprint (any actor with a mesh) and add an **Inv Station**: **Station
   Tag** `Inv.Station.Workbench`, **Display Name** `Workbench`, **Range** `300`.
4. Place the workbench in your level.

In play, <kbd>E</kbd> at the workbench opens the crafting page with its recipes alone. Away from
it, the recipe is listed with **Made at a Workbench** and can't be made. Your own stations are
tags of your own under `Inv.Station`, added in **Project Settings > Gameplay Tags**.

{% include figure.html src="demo-craft.jpg" alt="The lantern recipe at the workbench, its ingredients and the player's inventory." caption="The workbench checks the ingredients you carry against the selected recipe." %}

## Unlock a recipe

1. Add a tag for it in **Project Settings > Gameplay Tags**: `Recipe.Torch`.
2. Set it as the recipe's **Unlock Tag**. The crafting page lists the recipe as **Locked**.
3. When the player learns it, on the server, call **Unlock** on their crafter (**Find Crafter**
   with any of the player's actors) with `Recipe.Torch`.

Unlocked tags are saved with **Save Inventory**. **Set Unlocked** sets them all at once.

## Repair, upgrade and dismantle at an anvil

A recipe's **Kind** can work on an item the player has instead of making one. The examples
`RC_RepairSword`, `RC_UpgradeSword` and `RC_DismantleShield` are these three.

1. Make a recipe, `RC_RepairSword`, and set:

    | Field | Value |
    |---|---|
    | Kind | **Repair** |
    | Target | `DA_Sword`, which needs a **Durability** trait |
    | Inputs | `DA_Whetstone` × 1 |
    | Station Tag | `Inv.Station.Anvil` |

    Leave **Display Name** empty: the recipe is called **Repair Sword**.
2. For an upgrade, `RC_UpgradeSword`: **Kind** **Upgrade**, **Target** `DA_Sword`, **Inputs**
   `DA_IronIngot` × 2. On the sword's **Equippable**, set **Stats Per Grade** to `0.25`: a silver
   one's stats are 1.25 times as much, a gold one's 1.5.
3. For a dismantle, `RC_DismantleShield`: **Kind** **Dismantle**, **Target** `DA_Shield`, no
   inputs, and **Outputs** `DA_Logs` × 2 and `DA_IronIngot` × 1.
4. Add them to the crafter's **Recipes**, and give your anvil an **Inv Station** with **Station
   Tag** `Inv.Station.Anvil`, as in [Craft at a workbench](#craft-at-a-workbench).

In play, the crafting page shows what the recipe does to the target, its durability or its stats
now and after, or what a dismantle gives, and its button reads **Repair**, **Upgrade** or
**Dismantle**. It's done at once: a repair mends the most worn sword the player has, worn or
carried, an upgrade the lowest graded, to gold at most. Without one to work on, the answer is
**Nothing There**.

**Target Tags** widen it to every item with one of the tags, every blade or all the armour, and
work alone for all three kinds. A **Repair** with **Target Tags** `Inv.Weapon.Sword`, a tag of
yours, and no **Target** mends any sword, and is called **Repair Sword**, after the first tag's last word.

> [!NOTE]
> A bag with things in it isn't dismantled: the answer is **Empty it first**.

## Combine two items in the inventory

The player makes a Honey Cake by dropping a Honey Pot on a Loaf, with no station or page.

1. Make a recipe, `RC_HoneyCake`, with exactly two inputs, `DA_Bread` × 1 and `DA_Honey` × 1,
   and **Outputs** `DA_HoneyCake` × 1.
2. Tick **Combine**, and leave **Station Tag** empty and **Time** `0` for it to be made where the
   player stands.
3. Add it to the crafter's **Recipes**.

In play, drag the honey onto the loaf in your bag, or the loaf onto the honey.
The crafter queues the recipe and puts the cake in the bag. Other items move as usual.

## Place a chest with loot

1. Make an actor Blueprint for the chest, with its mesh, and add an **Inv Container**:

    | Field | Value |
    |---|---|
    | Container Tag | `Inv.Container.Chest` |
    | Display Name | `Chest` |
    | Columns, Rows | `6`, `3` |
    | Owner Only | unticked |
    | Openable | ticked |
    | Save With World | ticked, so what's taken stays taken after a load |
    | Loot Table | `LT_Chest`, or your own |
    | Loot Seed | `0` for new loot each play, or a number for the same loot every time |

2. Place it. In play, <kbd>E</kbd> opens it beside the inventory, and **Take all** empties it.

For loot of your own, make an **Inv Loot Table** data asset: **Guaranteed** entries come every
time, then **Min Rolls** to **Max Rolls** draws from **Entries** by **Weight**. An entry's
**Table** rolls another table in its place. **Starting Items** on the container give fixed
contents instead.

For an enemy's drop, roll the table yourself on the server with **Roll** and a seed, and give the
stacks to the **Inv Loot Bag**'s **Spawn Bag** at the body, or each to **Spawn Pickup**.

## Leave a loot bag where a player falls

{% include figure.html src="demo-loot.jpg" alt="The traveller's remaining items, countdown and Take all button." caption="The bag stays in the world until it expires or a player empties it." %}

When a player dies, what they carried can stay where they fell, in a bag anyone may open.

1. In your character's death event, on the server, call **Drop Loot Bag** with self.
2. Untick **With Hotbar** or **With Equipment** to leave the hotbar or what's worn with the player.
3. Respawn the player as you do.

The bag lies at their feet, named after them ("Ann's bag"), and <kbd>E</kbd> opens it beside the
inventory for anyone near. Its page counts down the time left over a bar, and **Take all** empties it.
It goes after **Loot Bag Lifetime** in **Project Settings > Plugins > Inventory** (600 seconds; 0
keeps it), or as soon as it's empty. **Loot Bag Mesh** sets its look. **Save World** keeps it with
its time left.

```cpp
#include "InvLibrary.h"

// on the server, as the character dies
UInvLibrary::DropLootBag(this, /*bWithHotbar*/ true, /*bWithEquipment*/ false);
```

> [!WARNING]
> Call it before the pawn is destroyed: containers on the pawn go with it.

**Drop Loot Bag** returns the bag, or none when the player carried nothing. A trade they were in
ends.

## Set up a vendor

1. Make an actor Blueprint for the stall and add an **Inv Vendor**:

    | Field | Value |
    |---|---|
    | Display Name | `Greengrocer` |
    | Currency | `DA_Coins` |
    | Goods | an entry per item: **Item**, **Price** (0: the item's **Value**), **Stock** (-1: no end) |
    | Buys Tags | `Inv.Category.Food`, or empty to buy anything with a value |
    | Sell Ratio | `0.5`, the share of an item's value it pays |

2. Place the stall and press <kbd>E</kbd> beside it. Click a product to buy it. To sell,
   right-click or Shift-click an item you carry, or press **Y** on a gamepad.
3. Try a food item and then a piece of equipment. With the food filter above, the vendor
   accepts the food and refuses the gear. A refused sale leaves the gear in your inventory.
   The keyboard shortcut to deliberately drop an item is <kbd>X</kbd>.

Empty a bag before selling it. A vendor refuses a bag with items inside, even if its tags
match the buying rules. **Restock** resets stock for all goods.

{% include figure.html src="demo-vendor.jpg" alt="The greengrocer's prices and stock next to the open inventory." caption="Each vendor sets its own prices and the types of items it buys." %}

## Keep money in a wallet

Coins in the inventory take a slot and can be dropped; in a wallet they are a number, as in an MMO.

1. Add an **Inv Wallet** to the player's character (or controller, or player state).
2. Tag the currency item under `Inv.Currency`: the example `DA_Coins` has `Inv.Currency.Coins`.
   Each tag is a currency of its own: add `Inv.Currency.Tokens` and an item for it for a second.
3. Add the item to **Currencies** in **Project Settings > Plugins > Inventory**. The inventory shows
   each one under it, the vendor's page the one it takes, and both count up or down as it changes.

From then on a currency item given to the player, picked up, looted, found in a chest they open or
paid by a vendor goes into the wallet, and buying spends from it. **Count Item**, **Give Item** and
**Take Item** count it with the inventory, so a recipe or an errand that asks for coins works either way.
The wallet replicates to its player alone and is saved with **Save Inventory**.

## Make the inventory a grid

Tick **Grid** on the player's **Inv Container** (`Inv.Container.Bag`). Each item then covers its **Size** in cells (the
example axe is 2 × 3), and the player turns the one in focus on its side with <kbd>R</kbd> or the
right trigger, where it fits. The screen's line of keys names **Rotate** only then, in a grid on an
item that isn't square. In a slot container an item takes one slot, whatever its size.

**Columns** and **Rows** set the grid. A **Max Weight** limits it by weight too, shown as **Carry
weight** in the equipment panel; the items' **Weight** is per unit.

## Give the player a bag they wear

### Add space to the main bag

Set **Extra Bag Slots** on an item's **Equippable** trait. Leave **Grid** off on the main
**Inv Container**. Keep it and **Inv Equipment** on the same actor so the slot bonuses
survive respawns with the bag. In the market, seven columns and two rows give the player 14 base slots.
You can award a few slots at a time, even part of a row.

| Equipped item | Extra slots | Other effects |
|---|---|---|
| Traveller's Pack | 14 | None |
| Hip Pouch | 3 | +1 Luck |
| Tool Belt | 4 | +1 Warmth |
| Ranger's Belt | 4 | +3 Luck, +5 Speed |

With the pack, pouch and belt equipped you have **35 slots**. Remove the pouch
and you have 32. Take the belt off as well and you have 28.
Changing belts affects your stats while keeping the same capacity and shortcuts.

To give players several bags, add more equipment slots and set the matching **Slot Tag**
on each bag. The slot bonuses add together. A game with one fixed backpack can simply
set **Columns** and **Rows** and leave all gear bonuses at zero.

The slot limit applies immediately. Stacks that still fit stay in the inventory. The game merges or moves displaced items
where it can and drops the rest at the player’s feet. If the bag is full, the pack
lands there too. To remove the Traveller’s Pack without dropping anything, bring the bag down to 20 stacks
first. The pack itself will use the last of the 21 remaining slots.

{% include figure.html src="demo-drops.jpg" size="wide" alt="Three pickup sacks beside the character. The prompt offers to pick up the Traveller’s Pack." caption="With 23 stacks in the market bag, taking off the pack leaves 21 slots. Pick up the pack first, then the two displaced stacks." %}

### Let the bag carry its own contents

Use this for a container that players can drop for a friend. The contents travel with
the item. For a separate, shaped grid inside a rucksack, try this setup.

1. Make an item, `DA_Rucksack`, with **Max Stack** `1`, and add an **Equippable** trait with **Slot
   Tag** `Inv.Slot.Back` (or `Inv.Slot.Belt` for a pouch).
2. Add a **Bag** trait beside it:

    | Field | Value |
    |---|---|
    | Columns, Rows | `4`, `2` |
    | Grid | ticked: items cover their **Size** |
    | Max Weight | `0` for no limit |
    | Accept Tags | none, for anything but another bag; `Inv.Category.Material` for a pouch of materials |
    | Quick Slots | `0` for shortcuts. Use `2` to extend a physical hotbar by two slots while worn. |

3. Give it to the player: `Inventory.Give Rucksack`. Double-click it to wear it.

Worn, its grid shows as a section of the Inventory window, and crafting and vendors take from it
after the pockets. Taken off, dropped or put in a chest, it keeps what's in it, and worn again it
shows it all as it was. Its weight counts what it holds. Rarity is the bag's own: give a rarer one
more room, more quick slots and stats of its Equippable, and the tooltip lists them.

For another bag slot, add an entry to the **Inv Equipment**'s **Slots** with a tag of yours
(`Inv.Slot.Side`), and give the bag's Equippable that tag; two entries with one tag are two such
slots, as the demo's pouch and lantern each have a side. In your own UI, an **Inv Container
Widget** with **Show Rooms** lays out the worn bags after the player's own slots, **Rooms Wide**
slots across.

**Get Packs** gives the rooms of the bags the player wears; the equipment's **Get Pack** gives the
one of a slot.

## Give the player shortcuts

1. On the main **Inv Container**, leave **Shortcut Count** at six. The component already
   stores the items. A second container is optional.
2. Drag an apple onto shortcut 2, or point at it and press <kbd>2</kbd> while the bag is open.
   On a gamepad, pick it up with **A** and place it on
   the shortcut with **A**. Sort the inventory. The apple stays linked.
3. Close the inventory. Press <kbd>2</kbd> to eat one. On a gamepad, select the shortcut
   with the D-pad and press **Up**. The count comes from the bag.
4. Use the last apple. The link stays in place. Picking up another apple refills it.

For a custom HUD, call **Get Shortcut** on **Inv Player** for the item and quantity.
Use **Bind Shortcut**, **Clear Shortcut** and **Use Shortcut** to change the links or use an item.
Indices start at zero. In the inventory, right-click a shortcut or press **Y** to clear it.

For a game where moving supplies onto the bar should free space in the bag, add a second
**Inv Container** tagged `Inv.Container.Hotbar`. It takes precedence over the links.
Choose one row and a column per key. Set **Shortcut Count** to zero to hide an unused bar
when there is no physical hotbar.

## Store matching supplies

Open a chest containing wool. Shift-click a stack to transfer it, or press **Y**.
For a smaller amount use Ctrl-drag or the left trigger.
Choose **Store matching** to add matching wool from the bag.
The action skips non-stackable items, items assigned to shortcuts and stacks with a different
quality, durability or custom values. If only part fits, the remainder stays in the bag.
**Take all** moves supplies the other way.

## Sort the inventory

Choose **Type**, **Rarity**, **Value** or **Weight** under the inventory to merge matching
stacks and rearrange them. Type groups by category and name. The other orders put the
rarest, most valuable or heaviest items first. A grid places large shapes first so they fit.

In custom UI, use **Sort Container** on **Inv Player** with a container and order.
**Set Sort By** changes the selected order. **Sort Items** acts directly on the server.

## Show gear on your own character

The equipment puts a worn item's look on the character's mesh, the component tagged with its
**Body Component Tag**, or the character's mesh, or the first skeletal mesh.

- A **Mesh** (a hat, a sword) goes on a socket: the item's **Socket**, or the slot's. The slots'
  sockets are the UE5 mannequin's bones (`head`, `hand_r`, `hand_l`, `spine_05`, `pelvis`). On
  another skeleton, set each slot's **Socket** in the **Inv Equipment**'s **Slots** to a bone or
  socket of yours, and the item's **Offset** to sit it right.
- A **Skinned Piece** (a jerkin, boots) is a skeletal mesh on the same skeleton as the body. It
  follows the body's animation.

Your own slots are entries in **Slots**: a tag under `Inv.Slot` (`Inv.Slot.Ring.Left`), a label, a
socket and a side of the panel.

To react in your anim Blueprint, bind the equipment's **On Equipment Changed**: it gives the slot,
the stack and whether it went on. **Get Worn** says what's in a slot.

## Save and load

1. Make a **Save Game** Blueprint, `BP_Save`, with two variables: `Inventory` of type **Inv Save
   Data** and `World` of type **Inv World Save**.
2. To save, on the server: **Create Save Game Object** of `BP_Save`, set `Inventory` to **Save
   Inventory** with the player's pawn, set `World` to **Save World**, and **Save Game to Slot**.
3. Call **Load Game from Slot** and cast the result to `BP_Save`. Restore the shared level
   with **Load World** first. Then call **Load Inventory** with the player's pawn and
   their saved `Inventory`.

For multiplayer, keep one **Inv Save Data** per player, keyed by your own player ID.
Restore all players from the same point as the world. Otherwise a pack that a guest
picked up after the save can exist both in their bag and on the ground after loading.
The market demo saves the host and world only, so loading is disabled while guests are connected.
**Load Inventory** replaces what they carry and their crafting queue. Ingredients were
paid for when the order was placed, so don't take them again. Work resumes with the saved
time and batch count, even if the player has moved away from the station.
**Load World** replaces pickups on the ground, including their automatic collection setting
and remaining lifetime. Loading it first keeps items that no longer fit in a resized
container from being cleared after they spill onto the ground.

```cpp
#include "InvLibrary.h"

// on the server
Save->Inventory = UInvLibrary::SaveInventory(PlayerPawn);
Save->World = UInvLibrary::SaveWorld(this);
// ...
UInvLibrary::LoadWorld(this, Save->World);
UInvLibrary::LoadInventory(PlayerPawn, Save->Inventory);
```

## Use your own UI

There are three ways, from the least work:

1. **Restyle it.** Copy `DA_InvStyle` (in **Data**) to your folder, change its fonts, colours,
   frames, rarities, stat names and filter tabs, and set it as **Style** in **Project Settings >
   Plugins > Inventory**. Every default widget takes it.
2. **Replace a widget.** Make a Widget Blueprint whose parent is **Inv Screen Widget** (or **Inv
   HUD Widget**). Left empty, it draws the plugin's look, and its **Refresh** event fires after
   each redraw for what you add. Given a designer tree of its own, it keeps yours and you fill it
   in **Refresh**. Set it as **Screen Class** (or **Hud Class**) in the settings.
3. **Build your own.** Make any widgets and read the player's **Inv Player** (**Find Player**):
   **Get Bag**, **Get Hotbar**, **Get Equipment**, **Is Inventory Open**, **Get Focus**, and each
   container's **Get Stacks**. Redraw on its **On View Changed**. Your buttons call its requests:
   **Move Item**, **Use Item**, **Craft**, **Buy**, **Offer Item**. Untick **Show Hud** and **Bind Default
   Input**, and open yours from your own input: **Screen Class** only takes an **Inv Screen
   Widget**, and none is the plugin's own.

The pieces, **Inv Slot Widget**, **Inv Container Widget**, **Inv Tooltip Widget**, **Inv
Equipment Widget**, **Inv Crafting Widget**, **Inv Vendor Widget** and **Inv Trade Widget**, can
each be placed in a
widget of yours; set their player with **Set Player**, or they find the owning player's.

## Use your own input

The plugin binds its own Enhanced Input actions on the keys in **Project Settings > Plugins >
Inventory**: change the keys there. To bind them in your own input instead, untick **Bind Default
Input** and call the **Inv Player**'s **Toggle Inventory**, **Interact**, **Select Hotbar Slot**,
**Cycle Hotbar** and **Use Selected** from your actions. The screen's own keys (move, use, rotate,
change tab) work while it's open either way, before your game's: the key that opened it, or
<kbd>Esc</kbd> or **B**, closes it.

## Play it in multiplayer

Nothing to set up: the containers replicate and a player's requests go to the server
([The server and clients](concepts.md#the-server-and-clients)). Call the **Authority** nodes
(**Give Item**, **Add Item**, **Unlock**) on the server, and put the containers on the **Player
State** for them to outlive a respawn; on the pawn they're lost with it.

To try it, set **Play > Number of Players** to 2 and **Net Mode** to **Play As Listen Server**,
or to **Play As Client** for a dedicated server with both players as clients.

## Trade between two players

Enable **Trade Between Players** in **Project Settings > Plugins > Inventory**. It's on by
default. Each player needs an inventory. To trade coins, give **both** players an
[Inv Wallet](#keep-money-in-a-wallet). Under **Project Settings > Plugins > Inventory >
Currencies**, add `DA_Coins` first. The first valid currency is used for trades.
Players can trade items without wallets.

1. Approach the other player and press <kbd>E</kbd> at the trade prompt. The other player
   presses <kbd>E</kbd> to accept. The offer opens beside each player's inventory.
2. Drag a stack from your inventory into **You give**. Ctrl-drag for half,
   or Shift-click for a quick offer. Click an offered stack to take it back. In the coin
   picker, hold Shift to change the amount ten at a time.
3. Choose **Confirm**. Both players must be **Ready** for the same offer. Changing either
   side returns both to **Waiting**.

The server checks space and payment before moving items. To cancel, close the screen,
choose **Cancel** or walk beyond **Trade Range** (500 cm by default). Unanswered trade
requests expire after 30 seconds.

From your own UI or input, call the **Inv Player**'s **Ask To Trade** with the other pawn, then
**Answer Trade**, **Offer Item**, **Withdraw Item**, **Offer Money**, **Confirm Trade** and
**Cancel Trade**, and read **Get Trade** on **On View Changed**.

## Grant abilities while an item is worn

With the Gameplay Ability System, add the **Grant Abilities While Worn** trait to the item and
fill its **Abilities**, **Effects** and **Tags**: the wearer's Ability System Component has them
while it's worn ([the trait's fields](reference.md#grant-abilities-while-worn)).

## Use it with heyheythere's other plugins

Inventory works on its own. The plugins below are optional and sold separately.

### Farming & Fishing System

[Farming & Fishing](/docs/farming-fishing/) asks your inventory, through its **Farm Inventory**
interface, to take harvests and catches and give up seeds.

See [One seed in co-op](/docs/farming-fishing/inventory/) for both Blueprint
graphs and how to recover a harvest when the bag is full.

1. On `BP_ThirdPersonCharacter`, add **Farm Inventory** in **Class Settings > Implemented
   Interfaces**, and a variable `FarmItems`, a **Map** from **Name** to **Inv Item
   Definition**: `Turnip` to your `DA_Turnip`, `TurnipSeeds` to `DA_TurnipSeeds`, and so on.
2. In **Add Farm Item**: **Find** the **Item Id** in `FarmItems`, **Make Stack** with **Count**,
   and **Give Stack** with self. A crop's **Quality** (0 to 2) goes into the stack's **Quality**;
   a fish's is its size in cm, so keep that in the stack's **Values** under a tag of yours.
3. In **Consume Farm Item**: **Find** the item, and if **Count Item** is at least **Count**,
   **Take Item** and return true; otherwise false.

### Quest & Dialogue System

[Quest & Dialogue](/docs/quest-dialogue/) counts what your game reports.

- **Bring five carrots.** Keep an integer `CarrotsReported`. On the server, bind
  **On Item Count Changed** on the main bag and any other supply containers. When **Item** is `DA_Carrot` and **Count Item**
  is above `CarrotsReported`, **Report Quest Event** on **Get Quest Component** with
  `Collect.Carrot` and the difference as the count, then set `CarrotsReported` to it. An
  objective on `Collect.Carrot` with a count of 5 completes. To take them as delivered, **Take
  Item** 5 when the quest completes.
- **A reward.** In **On Quest State Changed**, when **New State** is **Completed**, **Give
  Item** to the player.

### RPG Skill Tree & XP System

[Progression](/docs/progression-skill-tree/) gives rewards your game reads.

- **A recipe from a skill.** Give the node an **Event** reward named `Recipe.Torch`. In **On
  Reward Event**, when **Event** is `Recipe.Torch` and **Rank** is above 0, **Find Crafter** and
  **Unlock** the tag `Recipe.Torch`: the event is a name, not a tag, so pick the tag on **Unlock**
  itself.
- **XP for crafting.** Bind the crafter's **On Crafted** (server), and on **Get Progression
  Component** with the crafter's owner, **Add XP** to a track of yours (`TK_Crafting`) with the
  **Batches** as the amount.

### GAS Ability & Status Effect System

[Ability & Status](/docs/ability-status/)'s **AS Ability System** is an Ability System Component,
so the GAS traits find it on the character.

- **A sword that grants a skill.** Its abilities are **AS Ability** data assets, granted by its
  own nodes, not by **Grant Abilities While Worn**. Bind the equipment's **On Equipment Changed**
  (server): when the sword goes on, **Grant Ability** with the ability and a slot; as it comes
  off, **Remove Ability**.
- **A potion.** **Usable** and **Apply Effect On Use** with `GE_Regeneration`, which heals 5 a
  second for 8 seconds.

### World Map, Minimap & Compass System

[Maps](/docs/map-minimap-compass/) puts your stalls and chests on the map.

- **A stall.** On the stall's Blueprint, beside its **Inv Vendor**, add a **Marker** with an icon
  from the Maps plugin's **Icons** (`T_Icon_Town`) and **Category** `Shop`. In the **Construction
  Script**, set the marker's **Label** to the vendor's **Display Name**: each stall is named on the
  map as it is over its goods.
- **A chest.** A **Marker** with `T_Icon_Chest` beside its **Inv Container**.

### NPC Behavior & Daily Life System

[NPCs](/docs/npc-daily-life/) work at spots. Put an **NL Spot** of kind `NPC.Spot.Work` behind your
stall's counter, kept for a role of yours (**Only For**): the stallkeeper stands there through
their working hours, and the player trades with the stall's **Inv Vendor** beside them.

### Procedural Village Generator

[The Village](/docs/village-generator/) makes **Trade** places at each market stall. In the
village's **On Generated** (server), **Find Places** of kind `Trade` and role `Square`, and spawn
your stall actor with its **Inv Vendor** at each place's **Transform**.
