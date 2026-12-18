---
layout: guide
title: "Quickstart · RPG Skill Tree & XP System"
nav: Quickstart
order: 3
permalink: /docs/progression-skill-tree/quickstart/
description: "Build Sprint and High Jump in Unreal’s Third Person template. Award XP, spend points and use the new stats on your character."
---

# Build a two-skill tree

Give the Third Person character two upgrades. **Sprint** raises Max Walk Speed from 500 to
600. Spend your next point on **High Jump** to raise Jump Z Velocity from 700 to 900, or
buy another Sprint rank to run at 700 instead.

Start in a **Third Person** project with the [plugin enabled](install.md). You’ll make two
data assets and two short Blueprint graphs. The first graph applies the rewards. The second
gives you XP each time you enter a trigger box.

## 1. Make the track

A track holds the XP curve and determines how many points the player earns.

1. In the Content Browser, right-click an empty spot and pick **Gameplay > Progression Track**.
   Name it `TK_Hero` and double-click it to open it.
2. Set **Display Name** to `Hero` and **Max Level** to `10`.

    {% include figure.html src="track.png" alt="The TK_Hero track open: Display Name Hero, Max Level 10, no Level XP or Level Curve, Base XP 100, Growth 1.5, Starting Points 1 and Points Per Level 1." caption="The track. The rest stays as it is." %}

    Keep **Starting Points** and **Points Per Level** at 1. You can learn Sprint immediately.
    Reaching level 2 costs 100 XP and gives you a second point.

3. Click **Save**.

## 2. Make the tree

[Show the plugin’s content](install.md#enable-it-in-your-project) so the icon picker can find the sample art.

1. Right-click again and pick **Gameplay > Skill Tree**. Name it `ST_Hero` and open it. It starts
   with one node, Id `First`, and the **Preview** at the top draws the tree as you edit it.
2. Set **Display Name** to `Hero` and **Track** to `TK_Hero`.
3. Open **Nodes**, then the node **First**, and fill it in:

    | Field | Value |
    |---|---|
    | Id | `Sprint` |
    | Name | `Sprint` |
    | Icon | `T_Skill_SwiftFeet` |
    | Description | `Run faster.` |
    | Position | `1`, `0` (column 1, the top row) |
    | Max Rank | `3` |

4. Click **+** beside the node's **Rewards**, open the new reward and set **Type** to **Stat**,
   **Stat** to `RunBonus`, **Op** to **Add** and **Value** to `100`.
    {% include figure.html src="sprint-reward.png" alt="The Sprint node has Max Rank 3 and a Stat reward adding 100 to RunBonus." caption="The stat name connects the reward to the character graph in step 4." %}

5. Click **+** beside **Nodes** for a second node, open it, and fill it in the same way:

    | Field | Value |
    |---|---|
    | Id | `HighJump` |
    | Name | `High Jump` |
    | Icon | `T_Skill_HighJump` |
    | Description | `Jump higher.` |
    | Position | `1`, `1` |
    | Required Nodes | click **+**, then type `Sprint` |
    | Required Level | `2` |
    | Rewards | one **Stat** reward with `JumpBonus`, **Add**, `200` |

    {% include figure.html src="high-jump-rule.png" alt="The High Jump node requires Sprint and level 2." caption="Expand Required Nodes and enter Sprint under Index 0." %}

    {% include figure.html src="jump-reward.png" alt="Stat reward with JumpBonus, Add and 200." caption="JumpBonus changes jump velocity in the next graph." %}

    {% include figure.html src="tree.png" alt="The ST_Hero tree open: the preview draws Sprint above High Jump, joined by a line, and the check under it reads Every node can be learned. Below, Display Name Hero, Track TK_Hero, and the High Jump node opened with its fields." caption="The tree, its preview and check at the top, the second node opened." %}

6. Save the tree. Look for **Every node can be learned** under the preview. If High Jump
   is unreachable, check that its required node matches the **Id** `Sprint`, and that its
   track is `TK_Hero`.

The two icons are in the plugin’s **Icons** folder. You can substitute your own textures.

## 3. Give the tree to every player

1. Open **Edit > Project Settings** and pick **RPG Skill Tree & XP System** under **Plugins**.
2. Click **+** beside **Default Trees** and pick `ST_Hero`.

    {% include figure.html src="trees.png" alt="The plugin's settings with Default Trees opened, holding ST_Hero." caption="**Default Trees**: every player starts with these." %}

## 4. Use the stats

The rewards are stats on the player's Stat Component. Your character decides what a stat does:
here, run speed and jump height.

1. In **ThirdPerson > Blueprints**, open `BP_ThirdPersonCharacter` and its **Event Graph**.
2. Right-click, add **Event Tick**, and from it **Is Valid**.
3. Right-click and add **Get Stat Component**; its **Actor** is **Self** when left empty. Connect
   its result to **Is Valid**'s **Input Object**. It finds the component through the player's
   PlayerState, which the character has once a player possesses it.
4. From **Is Valid**, add **Set Max Walk Speed** (from **Character Movement**), and after it
   **Set Jump Z Velocity**.
5. Feed them the stats: from the Stat Component, **Get Stat** with `RunBonus`, plus `500`, into
   **Max Walk Speed**; **Get Stat** with `JumpBonus`, plus `700`, into **Jump Z Velocity**.
6. Click **Compile** and **Save**.

{% include figure.html src="graph-stats.png" size="wide" alt="The Event Graph of BP_ThirdPersonCharacter: Event Tick into Is Valid on Get Stat Component, then Set Max Walk Speed to 500 plus Get Stat RunBonus, then Set Jump Z Velocity to 700 plus Get Stat JumpBonus, both on Character Movement." caption="The character's graph: the stats set its speed and jump every frame." %}

Both bonuses start at zero. This graph writes movement values every frame so you can test
the tree in isolation. If your game already handles sprinting, equipment or slows, include
the bonuses in [your existing movement calculation](how-to.md#make-a-stat-drive-movement-damage-or-health).
That keeps two graphs from overwriting each other.

## 5. Give XP

Use a repeatable trigger so you can test the level threshold. In a multiplayer game, run
**Add XP** on the server.

1. Open **Window > Place Actors**, search for `Trigger Box`, and drag one into the map some way
   from the player start.
2. With the box selected, open the Level Blueprint (**Blueprints > Open Level Blueprint** in the
   toolbar). Right-click and pick **Add Event for TriggerBox > Collision > Add On Actor Begin
   Overlap**.
3. From **Other Actor**, add **Get Progression Component**, and from its result **Add XP**.
4. On **Add XP**, set **Track** to `TK_Hero` and **Amount** to `60`. Connect the event to it.
5. Click **Compile**, then save the map.

{% include figure.html src="graph-xp.png" alt="The Level Blueprint: On Actor Begin Overlap of the Trigger Box into Add XP, whose target is Get Progression Component of Other Actor, with Track TK_Hero and Amount 60." caption="The Level Blueprint: 60 Hero XP for whoever walks into the box." %}

## 6. Play

Press **Play**.

1. Walk through the box twice. The first entry gives you 60 XP. The second takes you
   to level 2 with **20 / 283 XP** toward level 3. You have two points, including the
   starting point. Closely spaced gains appear together as **+120 XP**.

    {% include figure.html src="levelup.jpg" alt="The top left of the game: the Hero XP bar at level 2 with +120 XP, and the level-up toast." caption="Level 2, and the point it gave." %}

2. Press <kbd>K</kbd> and select **Sprint** once. Check the pending rank, then press
   <kbd>Enter</kbd> to confirm it. One point remains. Your character now runs at 600.

    {% include figure.html src="skills.jpg" alt="The tree screen's Hero tree: level 2 at 20 of 283 XP with 1 point left, Sprint picked at rank 1 of 3, and High Jump below it at 0 of 1." caption="Sprint picked: one of its three ranks, learned with Enter." %}

3. Inspect **High Jump**. Both requirements should be met. Pick it to preview the
   jump bonus. Right-click to undo the pick before confirming if you prefer a faster run.

    {% include figure.html src="highjump.jpg" alt="The High Jump panel shows Jump Bonus rising from zero to 200. Sprint and level 2 are met and the cost is one Hero point." caption="High Jump's details: what it gives, what it requires, and its cost." %}

4. Confirm the second skill and close the screen with <kbd>K</kbd> or <kbd>Esc</kbd>.
   Test the jump or run. If the character hasn’t changed, check that the names in
   **Get Stat** match the reward names exactly.

On a gamepad, **View** opens the screen, the left stick moves between nodes, **A** picks, **X**
takes a point back, the right trigger learns what is picked, **Y** respecs every tree and **B**
closes.

To watch it all as you play, press <kbd>'</kbd> (apostrophe) for the Gameplay Debugger: its
**Progression** category lists the player's tracks, nodes, tags and stats as they change. In the
console (<kbd>&#96;</kbd>), `Progress.XP TK_Hero 500` gives XP and `Progress.Why ST_Hero HighJump`
says what a node lacks.

{% include figure.html src="debugger.jpg" alt="The Gameplay Debugger shows Sprint and High Jump on the Hero tree with RunBonus 100 and JumpBonus 200." caption="With both skills learned, look for RunBonus 100 and JumpBonus 200." %}

If something doesn't happen as written, [Troubleshooting](troubleshooting.md) has each step's
usual cause.

## Next

- [Give XP for kills, quests or anything else](how-to.md#give-xp-for-kills-quests-or-anything-else).
- [Grant a Gameplay Ability System ability](how-to.md#grant-a-gameplay-ability-system-ability-from-a-talent)
  from a node.
- [Concepts](concepts.md): how tracks, trees, rewards and stats fit together.
