---
layout: guide
title: "RPG Skill Tree & XP System"
guide: "RPG Skill Tree & XP System"
nav: Overview
order: 1
permalink: /docs/progression-skill-tree/
description: "The guide to RPG Skill Tree & XP System, an Unreal Engine 5.6 to 5.8 plugin for XP, levels, skill trees and attribute points, usable from Blueprint, replicated and saved."
---

# RPG Skill Tree & XP System

XP, levels and skill trees for Unreal Engine 5.6 to 5.8, as one C++ plugin with all of it usable
from Blueprint. Tracks and trees are data assets, the screens come ready, and progress works in
multiplayer and saves into your own save game.

**Get it on Fab:** [RPG Skill Tree & XP System](https://www.fab.com/listings/c956d1b0-f24e-4f15-b08c-d874f9409769).

**Try it first:** the [playable Windows demo](https://github.com/heyheythere-games/progression-skill-tree-demo/releases/latest) is free, about 300 MB; unzip it and run the exe.

{% include figure.html src="demo-tree.jpg" size="wide" alt="The demo's points screen over the whole window on its Skills tab, the Attributes tab beside it: four trees side by side over a soft backdrop, Agility, Foraging, Combat and Exploration, each under its track's level, XP and points, learned nodes checked in gold; on the right Critical Strike at rank 2 of 3, one rank of it waiting, what its ranks add, its requirement met, its cost, and the Take a point back, Rank up, Confirm 1 point and Respec all buttons." caption="The plugin's tree screen in its demo: four tracks, each with its own tree." %}

## What it does

- **Tracks** level a player up by XP: a character level, or Farming, Fishing and Combat apart.
  Each has its own XP curve, cap and points per level, and can boost XP by source. XP comes
  from your calls or from an XP Source on what's killed, picked up, used or found, shared with a
  party; it can be lost on death, and a track can stay hidden until found.
- **Skill trees** are made of ranked nodes, each costing its track's points. A node can require
  other nodes, a level, gameplay tags or a check of your own, cost gold besides points, stay
  hidden until found, or be one of an exclusive choice. The tree asset draws a preview as you edit
  it and checks that every node can be learned.
- **Level gates** lock a door, a chest or an area behind a level, tags or a node, and say what is
  missing: "Needs Agility 3".
- **Timed buffs** change stats for a while, from a shrine, a potion or a node, with their icons and
  time left on the HUD.
- **Attribute points** come with levels, for the player to put in Strength, Vigor or attributes of
  your own, chosen and confirmed together on a screen that shows each stat before and after.
- **Rewards** come with each rank, level or attribute point: a gameplay tag, a stat, a buff, a Gameplay Ability System
  ability or effect, or an event for your own Blueprints.
- **Ready-made UI**: XP bars, a level-up toast, and one points screen for mouse, keyboard and
  gamepad, its tabs the skill trees and the attributes, picks undone freely until confirmed,
  in three looks, each replaceable by your own Widget Blueprint.
- **A glint** on what the player can pick up, use or train on, a small sparkle each item or prop
  can carry and a game can turn off.
- **Multiplayer**: the server owns progress; learning, attribute points and respecs asked for on a
  client are checked there, on a listen or a dedicated server.
- **Save**: one node writes all progress into your save game, and one reads it back.

## What's in the zip

| Folder | What it holds |
|---|---|
| `Source/ProgressionTree` | The plugin itself: tracks, trees, the components, rewards, UI, save and multiplayer. |
| `Source/ProgressionTreeEditor` | The editor's part: the asset types, the tree preview and the checks on save. |
| `Source/ProgressionTreeDemo` | The demo's game mode and characters. Nothing of yours depends on it. |
| `Content/Input` | The input actions and the mapping context for the tree and attribute screens. |
| `Content/Icons`, `Content/UI` | The demo's skill icons and the screens' icon material. |
| `Content/Glint` | The glint's material, `M_PTGlint`. |
| `Content/Audio` | The level-up and learn sounds. |
| `Content/Demo` | The demo yard map and its tracks, trees and buff. |

It turns on the engine's **Enhanced Input** and **Gameplay Abilities** plugins with it
([Install](install.md#enable-it-in-your-project)), and runs on Windows, Mac and Linux.

## The demo

The tree screen above is from the plugin's own map, `Demo/L_Demo`: a yard with four tracks to
level up.

1. Show the plugin's content in the Content Browser ([how](install.md#enable-it-in-your-project)).
2. Open **Plugins > RPG Skill Tree & XP System > Demo > L_Demo** and press **Play**.

| Track | Its XP | Its tree |
|---|---|---|
| Agility | running, and the orb on the high ledge | a faster run, a double jump, a dash |
| Foraging | picking mushrooms (<kbd>E</kbd>) | faster gathering, from further, two at a time |
| Combat | punching the training dummies (left click) | harder hits, more often critical, and a hidden Champion for gold |
| Exploration, hidden till found | the chests and places about the yard | more gold, a lockpick, longer blessings, less XP lost when knocked out |

<kbd>Tab</kbd> or <kbd>K</kbd> opens the points screen on the trees, and <kbd>C</kbd> on the Hero attributes, Might,
Vigor, Swiftness and Luck, with a point for every level in any track; <kbd>Q</kbd> and <kbd>E</kbd> switch. The respec stone by the start gives back the
trees' and the attributes' points, free, and <kbd>P</kbd> puts every track at its top level with 100
points more, to try every node. The locked chest on the high ledge says
what it needs to open, the shrine gives a blessing for 30 seconds, and the thorns knock you out
for some of your XP. A glint marks each mushroom, dummy, orb and the stone near enough to reach, and its key shows beside it. <kbd>Shift</kbd> runs; <kbd>I</kbd> hides the card of
controls and <kbd>G</kbd> opens a guide to the demo; <kbd>F5</kbd> saves, <kbd>F9</kbd> loads and <kbd>R</kbd> twice starts over. Its World Settings use the demo's own game
mode, so it plays the same in any project; <kbd>F1</kbd> hosts a listen server and <kbd>F2</kbd>
joins one on the same PC, to try multiplayer.

{% include figure.html src="demo-attributes.jpg" alt="The demo's points screen on its Attributes tab, the Skills tab beside it: the Hero set's Might, Vigor, Swiftness and Luck, each with five pips and minus and plus buttons; Vigor selected with two points chosen, +2 in purple, its details on the right showing Health +0 to +20 and Armor +0 to +4, and Undo a point, Add a point to Vigor and Confirm 2 points buttons; 18 attribute points, 2 to confirm, at the top right; the keyboard and gamepad keys along the bottom." caption="<kbd>C</kbd>: points chosen show what they give before they are confirmed." %}

The player is the Third Person template's mannequin when your project has it, a capsule otherwise.
<kbd>E</kbd> walks the last step to the mushroom or stone in reach. Its punch, gather and offering
to the stone are poses of the demo's own; its **Action Montages** play your Anim Montages instead
(set on a Blueprint child of `PTDemoCharacter`, the **Default Pawn Class** of a Blueprint child of
`PTDemoGameMode` in the map's World Settings).

{% include figure.html src="demo-levelup.jpg" alt="The demo's fenced training ground in play: the character among the training dummies, the four XP bars at the top left with +610 XP on Combat, a Combat 6 level-up toast at the top and the field's COMBAT title beside it." caption="The training ground, where punching the dummies earns Combat XP." %}

## Where to go next

- [Install](install.md): from Fab to the plugin enabled in your project.
- [Quickstart](quickstart.md): a track and a tree in your own map, in fifteen minutes.
- [How-tos](how-to.md): XP from kills and quests, abilities, stats, respecs, attribute points, your
  own UI, glints, save,
  multiplayer.
- [Concepts](concepts.md): how tracks, trees, rewards and stats fit together.
- [Reference](reference.md): every Blueprint node, setting and console command.
- [Troubleshooting](troubleshooting.md): when something doesn't happen as it should.

Questions and bug reports are welcome in the listing's comments on Fab, or by email to
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
