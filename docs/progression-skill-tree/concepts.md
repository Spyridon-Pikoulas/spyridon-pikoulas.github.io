---
layout: guide
title: "Concepts · RPG Skill Tree & XP System"
nav: Concepts
order: 5
permalink: /docs/progression-skill-tree/concepts/
description: "How RPG Skill Tree & XP System's parts fit together: tracks and XP, skill trees and nodes, rewards, stats, attributes, the two components, respecs, multiplayer and save."
---

# Concepts

How the parts fit together, and the words the other pages use. Read it once you have played the
[quickstart](quickstart.md)'s Hero track and want to plan your own.

## Tracks: XP, levels and points

A **track** is a data asset for one thing a player levels up in: a character level, a class, a
craft. A player can be in any number of tracks at once, each with its own level and XP. A player
is in a track, at level 1, from the first XP given in it or as soon as they have a tree on it: the
Default Trees' tracks show their bars from the start.

```text
Add XP (Track, Amount) ──> the track's XP, multiplied by its boosts
    each time the XP reaches the next level's figure, the level goes up
        each level up gives the track's Points Per Level, and its Level Rewards
```

**Points** belong to their track: Hero points are spent in trees on the Hero track, Farming points
in Farming's. What's left unspent is the track's **Points**; **Get Points** reads it.

XP comes from **Add XP**, or from an **XP Source** component on the thing a player kills, picks
up, uses or finds. It can also go: a track's **Death XP Loss** is taken on **Apply Death**, down to
the start of the level or below, but never below what the player has spent in its trees. A track
with a **Reveal Tag** stays hidden until the player holds the tag.

## Skill trees and nodes

A **skill tree** is a data asset of **nodes**, tied to one track. Several trees can share a track
(a warrior's three branches), and they then share its points.

A node can be learned up to its **Max Rank** times, each rank for its **Cost** in points. It can
ask for **Required Nodes** in its tree, a **Required Level** of its track, **Required Tags**, and
none of its **Exclusive Group** learned. From the player's side every node is **Locked**,
**Available**, **Owned** or **Maxed** ([the states](reference.md#skill-trees)).

Beyond points, a rank can cost a stat such as gold (**Cost Stat**) and ask a rule of your own
(**Check**). A node with a **Reveal Tag** stays off the screen until the player holds the tag.

A node's **Id** is its name for good: saves, requirements and your Blueprints use it. Its
**Position** (column, row) places it on the tree screen only.

A **Level Gate** asks the same questions of the player outside the trees, a level, tags or a node,
for a door, a chest or an area, and says what is missing.

## Rewards

What a node's ranks, or a track's levels, give. A reward is held while its rank or level is, and
taken back when it isn't (a respec, a level set lower).

| Type | Gives | For |
|---|---|---|
| Tag | a gameplay tag | requirements, doors, dialogue: anything that asks **Has Tag** |
| Stat | a modifier on a stat | numbers your Blueprints read: speed, damage, gold found |
| Ability, Effect | a Gameplay Ability or Gameplay Effect | projects on the Gameplay Ability System |
| Event | a call to **On Reward Event** with the rank | anything else your game does |
| Buff | a timed buff, each time it's gained | a blessing that comes with a level |

## Stats

A **stat** is a named number on the player's **Stat Component**, for a game without the Gameplay
Ability System, or beside it. It has a **base**, your game's own value (gold, health at level 1),
and **modifiers**, from rewards or your own calls; **Get Stat** reads the base with its
modifiers on it ([how](reference.md#stat-component)). A stat nobody has set reads 0.

Use **Get Base Stat** to show the spendable balance for node purchases and respec fees.
For example, 20 base Gold with a +10 modifier displays 30 via **Get Stat**, but the
player has only 20 to spend. The modifier can expire without changing the balance.

A **buff** is a set of modifiers for a while: a **Progression Buff** asset with a duration and
stacks, held by the Stat Component, shown on the HUD and saved with its time left.

## Attributes

An **attribute set** is a data asset of attributes a player puts points into, such as Strength,
Vigor and Luck. Its points come from the levels of the tracks it names, each level past the first
giving its **Points Per Level**: one track for a character level, or several for a point at every
skill level gained. They are the set's own, apart from the tracks' points for trees.

Each point in an attribute gives that attribute's rewards once, as a node's rank does, up to its
**Max Points**. On the attribute screen the points chosen wait as **pending**, shown with the stats
they would give, until the player confirms them together or undoes them. Ranks picked on the tree
screen wait the same way: a pick costs nothing to undo, and a respec only touches what was
confirmed.

### Show a purchase before committing it

In the demo a normal punch starts at 10 damage. Queue two ranks of Strong Arm.
**Get Stat** on the Stat Component still returns 10 for `Damage`. **Get Stat With Picks**
on the Progression Component returns 18. Remove a pick and the preview falls to 14.
Confirm that last rank and the normal hit now deals 14.

{% include figure.html src="demo-preview.jpg" size="wide" alt="Swift Feet with the final rank queued. Run Speed changes from 887.4 to 948.6." caption="The current speed includes two ranks of Swift Feet. With Picks includes the third." %}

For a custom skill tooltip, supply **Extra Tree** and **Extra Node** to include the next
rank. Check the requirements separately. The preview does arithmetic even if the player
cannot afford the rank. It covers direct stat rewards and costs. Blueprint events,
temporary buffs and GAS effects can change other systems when applied.

## The two components

| Component | Holds | Replicates to |
|---|---|---|
| **Progression Component** | the player's tracks, trees, learned nodes, attributes and tags | the player who owns it |
| **Stat Component** | the player's stats and buffs | every machine |

The plugin adds both to each player's **PlayerState** as it is made, which outlives the pawn: dying
and respawning keeps everything. **Get Progression Component** and **Get Stat Component** find
them from the player's pawn, controller or PlayerState, so you rarely need to know where they are.

## Respecs

A **respec** unlearns nodes, or takes an attribute set's points back: the points come back to be
spent again, and the rewards go. A tree or set can put a price on it, paid from a stat such as
`Gold`. The nodes and rules are in the
[reference](reference.md#progression-component).

## Multiplayer

The server owns progress. Learning, attribute points and respecs asked for on a client go to the server, which
checks them as it would its own and replicates the result back a round trip later. The UI runs on
each player's own machine. The details are in the reference's
[Multiplayer](reference.md#multiplayer).

## Save

**Get Save Data** returns what matters across sessions, and **Load Save Data** puts it back on
the server, the rewards with their nodes. What a save holds, and how edits since it are met, is in
the reference's [Save](reference.md#save).
