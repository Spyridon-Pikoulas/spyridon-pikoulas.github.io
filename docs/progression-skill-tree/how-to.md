---
layout: guide
title: "How-tos · RPG Skill Tree & XP System"
nav: How-tos
order: 4
permalink: /docs/progression-skill-tree/how-to/
description: "Answers to the common tasks in RPG Skill Tree & XP System: XP from kills, pickups, places and quests, several tracks, GAS abilities, stats, level gates, timed buffs, XP lost on death, hidden content, respecs, attribute points, XP curves, your own UI, save and multiplayer."
---

# How-tos

Start from the [two-skill tree](quickstart.md) or bring your own track. These examples
cover [XP sources](#give-xp-for-a-kill-a-pickup-a-use-or-a-place-found),
[custom rewards](#grant-a-gameplay-ability-system-ability-from-a-talent),
[respecs](#let-players-respec) and [saving progress](#save-progress-with-your-own-save-game).

## Give XP for kills, quests or anything else

**Add XP** gives a track XP; it runs on the server only.

1. Where the thing happens (an enemy's death, say), on the server, call **Get Progression
   Component** with the player's pawn, controller or PlayerState.
2. Call **Add XP** with the track, the amount and, if you like, a **Source** tag such as
   `XP.Kill.Wolf`.

The player levels up as far as the XP reaches, and the HUD shows it coming in.

```cpp
#include "PTLibrary.h"
#include "PTProgressionComponent.h"

void AWolf::Die(AController* Killer)
{
    if (UPTProgressionComponent* Progress = UPTLibrary::GetProgressionComponent(Killer))
    {
        Progress->AddXP(HeroTrack, 25, FGameplayTag::RequestGameplayTag("XP.Kill.Wolf"));
    }
}
```

With heyheythere's other plugins, the same node takes their events:

| From | Bind | Then |
|---|---|---|
| [Quest & Dialogue System](/docs/quest-dialogue/) | **On Quest State Changed** on **Get Quest Component** | when **New State** is **Completed**, **Add XP** |
| [Farming & Fishing System](/docs/farming-fishing/) | **On Harvested** on the Farmer Component, **On Fish Caught** on its **Get Fishing** | **Add XP** to a Farming or Fishing track, by count or **Size Cm** |

Bind them in your character Blueprint's **Event Possessed**, which runs on the server. To give each quest its own XP, keep a **Map** variable from quest to XP and look the
completed quest up in it.

## Give XP for a kill, a pickup, a use or a place found

An **XP Source** component gives it without a graph of your own.

1. In the Blueprint of the enemy, item, lever or area, click **Add** and search `XP Source`.
2. Set its **Track**, **XP** and **Trigger**:
   - **Enter**, a place found, and **Pickup** give when a player's pawn overlaps the actor: give
     it a collision that overlaps pawns, with **Generate Overlap Events** on.
   - **Use**: call **Give** with the player when they use it.
   - **Kill**: call **Give Kill** with the killer when it dies. The XP is split by the damage each
     player dealt: damage through **Apply Damage** is counted by itself, other damage with **Add
     Damage**.
3. Tick **Once** for XP a player gets only the first time, kept in their save, or set a **Repeat
   Delay**.
4. For a party, set **Share Radius**: what a player earns is split evenly with the players near
   them. For your game's own parties, make a Blueprint child of the component and override **Find
   Party** to return them.

Use **Can Give** to decide when to show a prompt. The server checks the repeat delay.
**Give** returns the configured XP on success. For a 100 XP source split evenly between
two players, **On XP Given** reports 50 each. A player with a 2× multiplier sees 100
on **On XP Gained**. Use that event for a reward notification.

## Have a character level and separate skills

A player can level up in any number of tracks at once.

1. Make a track for each: `TK_Hero` for the character level, `TK_Farming`, `TK_Combat`.
2. Make a tree for each and set its **Track**. A tree's nodes cost its own track's points.
3. Add every tree to **Default Trees** in the settings, or give one later with **Add Tree** (on
   the server), when the player meets a trainer, say.

The HUD shows a bar for each track the player has, and the tree screen shows the trees side by
side, each under its track's level and points. A track the player has no XP in starts at level 1.

## Grant a Gameplay Ability System ability from a talent

1. In the node's **Rewards**, add one with **Type** **Ability** and pick the ability class.
2. For a passive bonus, add one with **Type** **Effect** and pick a Gameplay Effect.

The skill rank becomes the ability or effect level. Use an Ability System Component on
the PlayerState or its pawn. Unlearning the skill removes the grant. For a bonus that
should disappear on respec, use an ongoing effect. An instant effect has already run.

### Connect a skill to your own Blueprint

Use an **Event** reward when your game decides how to apply a rank. Give the reward a
unique name such as `Fireball`. Bind **On Reward Event** on the Progression Component and
branch on the event name. The new rank is the total, so going from rank 1 to 2 should
leave the player with one rank 2 skill. A rank of 0 means the skill was removed.

For example, to put [GAS Ability & Status Effect System](/docs/ability-status/)’s Fireball
data asset on key <kbd>1</kbd>:

1. Reserve hotbar slot 0 for this skill and remove Fireball from **Starting Abilities**.
2. On the `Fireball` reward event, use **Switch Has Authority**. On the server, get the
   character’s **AS Ability System**.
3. For a positive rank, call **Grant Ability** with `DA_Fireball`, slot `0` and **Level**
   set to the event rank. At rank 0, call **Remove Ability** with the same asset.
4. Learn the skill, cast it and refund it. The icon should appear and then disappear.
   When a pawn is replaced, read the current rank on the new pawn and apply it there too.

Use **Ability** for a Gameplay Ability class. Use this event route for an **AS Ability**
data asset, which also needs its slot and asset reference.

## Make a stat drive movement, damage or health

The [quickstart](quickstart.md#4-use-the-stats) adds `RunBonus` to a base speed of
500 in the character graph. Give Sprint an **Add** reward of 100. One rank gives a
speed of 600 and two give 700.

For an existing movement system, compute speed once when the Stat Component becomes
available, then bind **On Stat Changed**. Recalculate when `RunBonus` changes, including
when a rank is refunded. Bind again if the player gets a new component.

**Multiply** acts on the stat itself. A 10% multiplier on an empty stat still gives zero.
To scale the whole speed, use **Set Base Stat** on the server to set `RunSpeed` to 500,
give the skill a **Multiply** reward of `0.1` on `RunSpeed`, and read that value directly.

| Sprint ranks | Flat bonus to 500 | 10% per rank on 500 |
|---|---|---|
| 0 | 500 | 500 |
| 1 | 600 | 550 |
| 2 | 700 | 600 |

The [stat formula](reference.md#stat-component) also applies to damage and health.

## Lock content behind a level or a skill

| To check | Call |
|---|---|
| a track's level | **Get Level** with the track |
| a node learned | **Get Node Rank** with the tree and node id, above 0 |
| a skill that gives a tag | **Has Tag** with the node's Tag reward |

Tags are the easiest to share: give the node a **Tag** reward `Skill.Lockpicking`, and the door
checks **Has Tag** without knowing which tree gave it. The other way round, **Add Tag** from a quest
or a book lets a node's **Required Tags** ask for it.

A **Level Gate** component does the asking, and says what is missing:

1. In the Blueprint of the door, chest or area, click **Add** and search `Level Gate`.
2. Set what it needs: a **Track** and **Level**, **Tags**, a **Tree** and **Node**, or several.
   **Reason**, if you set it, is said instead of the plugin's own words.
3. Before it opens, call **Try Pass** with the player. **On Refused** gives the reason, "Needs
   Agility 3", to show at the thing; **On Passed** opens it.

For an area, tick **Push Out**: a player who can't pass is pushed back out. **Can Pass** answers
on the player's own machine too, for a prompt shown before they try.

### An item that needs a level to equip

In a custom equip action for [Inventory, Equipment & Crafting](/docs/inventory-crafting/),
keep the level requirement in your game. Checking it before the move avoids granting
equipment stats or changing bag capacity even briefly.

1. Make a map from item definition to **PT Gate**. For a pair of boots, set **Track** to
   `TK_Hero`, **Level** to 2 and **Reason** to “Reach Hero level 2 to wear these boots.”
2. On the server, read **Get Stack At** for the requested slot in the player’s bag. Stop
   on an empty slot. Look up the current item definition in the map.
3. If there is a gate, call **Check Gate** with the player and gate. On failure, return
   the reason to the player and leave the boots where they are.
4. If there is no gate or the check succeeds, continue with the normal equip operation.

This example covers your custom action. The stock Inventory controls don’t consult your
map. To enforce a restriction across the game, apply the same check in every server path
that can equip the item, including drag and drop. A client-side check can show the
requirement in a tooltip.

## Make a node cost gold or pass your own check

- **Cost Stat** and **Cost Stat Amount** on a node take a stat from the player's Stat Component
  with each rank, besides its points: `Gold` and 25. The tree screen lists it with the points, and
  a respec gives the points back but not the gold.
- **Check** runs your own rule. Make a Blueprint whose parent class is **PT Node Check**, override
  **Check** to return whether the player may learn the node now and, if not, a **Reason** ("Only
  at night"), and pick it as the node's **Check**. Its **Label** is the requirement's line in the
  node's checklist. It runs wherever the node's state is asked, on the player's machine for the
  screen and on the server for the learn, so read what both see: replicated state, not the
  server's alone.

## Give a timed buff from a shrine, a potion or a node

1. Make a **Progression Buff** (**Content Browser > Gameplay > Progression Buff**): its name and
   icon, its **Modifiers** (a stat, **Add** or **Multiply** and a value a stack, as a Stat
   reward's), its **Duration** and **Max Stacks**.
2. On the server, call **Add Buff** on **Get Stat Component** with the player and the buff, from
   the shrine or the potion; or give a node or a level a reward of **Type** **Buff**.
3. Your game reads the stats as ever: the buff's modifiers come and go with it.

The HUD shows its icon under the XP bars with its stacks and a ring of its time left. A node can
lengthen it through the buff's **Duration Stat**, or let it stack once more through its **Stacks
Stat**, as the demo's Patience and Devotion do. It saves and replicates with the stats.

## Take XP when the player dies

1. On each track that should cost, set **Death XP Loss**: the share of a level lost, 0.25 for a
   quarter. Tick **Death Delevels** to let it go down levels; it never goes below what the
   player's learned nodes spent.
2. Where your player dies, on the server, call **Apply Death** on **Get Progression Component**.

For a perk that softens it, set the track's **Death Loss Stat** and give a node a Stat reward of
-0.5 on it to halve the loss. **Remove XP** takes an amount of your own, and **On XP Lost** tells
of either; the HUD shows it on the track's bar as −XP.

## Hide a track or a node until it's found

Set its **Reveal Tag**, `Secret.Champion` say. It doesn't show on the screens or the HUD until the
player holds the tag, from **Add Tag**, a reward or their ability system. A hidden track gains XP
meanwhile; a hidden node can't be learned, and once learned it stays shown.

## Let players respec

1. Call **Respec Node** for one node, **Respec Rank** for its last rank, or **Respec Tree** for a
   tree, or for all with none.
2. For a price, set the tree's **Respec Cost Stat** (say `Gold`) and **Respec Cost Per Point**,
   and show **Get Respec Cost** before the player confirms.

For a custom **Respec All** button, call **Get Respec Costs** with no tree and display
every entry. If one tree costs 5 Gold and another costs 2 Tokens, show both amounts.

**Respec All** totals the fees for all trees by stat before removing any learned ranks.
If two trees cost 15 Gold each and the player has 20 base Gold, both builds stay intact.
Show **Get Base Stat** for the balance. A temporary bonus cannot pay the fee.

Refunding a skill returns its points. Gold spent buying the skill stays spent.
[Respec rules](reference.md#progression-component) cover dependent ranks and fees.

On the tree screen, a right-click or **X** on a gamepad takes a point back: a pick for free, else
the node's last learned rank for one rank's cost. <kbd>R</kbd> or **Y** respecs every tree.

## Let players spend attribute points

1. Make an **Attribute Set** (**Content Browser > Gameplay > Attribute Set**): name it, add its
   attributes with an Id, a name, an icon, a **Max Points** and a **Stat** reward or more each,
   such as Vigor giving `Health` +10 a point.
2. Pick its **Tracks**, whose levels give the points, and its **Points Per Level**: your character
   level's track, or every skill track for a point at each skill level.
3. Add it to **Default Attribute Sets** in **Project Settings > Plugins > RPG Skill Tree & XP
   System**.
4. Play and press <kbd>C</kbd>, or **Menu** on a gamepad: points chosen show their stats before
   and after, and **Confirm** spends them together.

Your character reads the stats with **Get Stat**, as with a node's ([how](#make-a-stat-drive-movement-damage-or-health)).
A respec gives the points back, priced by the set's **Respec Cost Stat** and **Respec Cost Per
Point**. For your own screen, the component's pending points ([reference](reference.md#progression-component))
do the choosing and confirming, and **Spend Attribute Points** spends a batch at once.

## Use your own XP curve

A track's XP from each level to the next comes from the first of these it has:

1. **Level XP**: a table, the first entry being level 1 to 2.
2. **Level Curve**: a float curve of the XP from level X to the next.
3. **Base XP** and **Growth**: level X to the next takes Base XP × X ^ Growth.

**Points Per Level** and **Starting Points** set the points; **Level Rewards** give extra points or
rewards at chosen levels. **Get XP To Next Level** on the track asset gives any level's
figure, to check a curve from a Blueprint.

## Offer a choice between two paths

Give the two nodes the same **Exclusive Group** name. Once one is learned, the other is locked,
and its tooltip says why. A respec of the learned one opens the choice again.

## Boost XP for a weekend or a perk

- **Source Multipliers** on the track multiply XP from a source tag: `XP.Kill.Boss` at 2. The most
  specific tag counts.
- **Multiplier Stat** names a stat that multiplies every gain: set its base to 2 for the weekend,
  or give it from a node as a perk. Without a base it counts from 1, so a perk's +0.5 **Add** alone
  is 1.5 times the XP.

## Give the tree screen your own look

1. Make a Widget Blueprint and pick **PTTreeWidget** as its parent class (or **PTHudWidget** for
   the bars).
2. Leave its Designer empty, and under **Look** in its Details change the **Title**, **Blur
   Strength**, **Node Size**, **Column Step**, **Row Step** and zoom limits (the HUD's **Bar
   Width** and **Toast Seconds**).
3. Set it in **Project Settings > Plugins > RPG Skill Tree & XP System**.

A tree's **Theme** gives it one of three looks, **Dark**, **Parchment** or **Neon**, and the
settings' **Tree Theme** gives every tree left at Default its look. `Progress.Theme Neon` in the
console shows each tree in one, to compare. The settings' **Level Up Sound** and **Learn Sound**
change the sounds, or silence them.

{% include figure.html src="demo-themes.jpg" size="wide" alt="The demo's tree screen in the Parchment theme: four trees on cream paper cards with brown ink, each node a dark tile, learned ones checked and framed in gold, Critical Strike selected on the right." caption="Parchment, one of the three themes: `Progress.Theme Parchment`." %}

For a screen entirely your own, lay out its Designer: the plugin's isn't built then. Read the
player's progress with the nodes in the [reference](reference.md#progression-component), and
use the widget's own **Select Node**, **Pick Selected**, **Confirm** and **Close**
([all of them](reference.md#your-own-widgets)).

## Show what the player can use

A **PT Glint** is a small sparkle on whatever the player can pick up, use or train on. The demo's
mushrooms, dummies, orb and respec stone each carry one.

1. In the Blueprint of the item or prop, click **Add** and search `PT Glint`.
2. Move it to where it should shine. Set **Range** to the distance it should show from.
3. When the thing can't be used any more, such as an item picked up, call **Set Glint On** with
   it unticked; tick it again when it can.

To turn glints off, untick the component's **Glint On** for one, or **Glints** in **Project
Settings > Plugins > RPG Skill Tree & XP System** for the whole game. In play, **Set Glints Shown**
on **Get Progression UI** turns them all on or off, for an options menu.

## Save progress with your own save game

1. In your SaveGame Blueprint, add a variable of type **PTSave Data**.
2. Before saving: **Get Progression Component** with the player, **Get Save Data**, and set your
   variable from it.
3. After loading, on the server: **Load Save Data** with your variable.

```cpp
// saving
SaveGame->Progress = UPTLibrary::GetProgressionComponent(PlayerController)->GetSaveData();
// loading, on the server
UPTLibrary::GetProgressionComponent(PlayerController)->LoadSaveData(SaveGame->Progress);
```

To check a rollback, save before awarding Gold. Grant 50 with **Add To Base Stat**,
then reload. A 1.4 save restores the original balance even if Gold didn’t exist yet.
Older saves update the stats they include. Establish your project’s starting balances
before loading those records.

Rewards return with their nodes. The complete list is in the
[reference](reference.md#save). A game without a save game of its own calls **Save Progress To
Slot** and **Load Progress From Slot**.

## Make it work in multiplayer

| Call | Where |
|---|---|
| Add XP, Set Level, Add Points, Add Tree, tags, stats, Load Save Data | the server only; on a client they log a warning and do nothing |
| Learn Node, Confirm Pending Nodes, Respec Node, Respec Tree | either; a client's call asks the server, which checks it |
| Queries, the UI | either; a client sees changes a round trip later |

XP Sources, Level Gates and buffs decide on the server and replicate; a dedicated server needs
nothing more than a listen server does.

To stop clients from learning by themselves, untick **Accept Client Requests** on the
Progression Component. What replicates to whom is in the
[reference](reference.md#multiplayer).
