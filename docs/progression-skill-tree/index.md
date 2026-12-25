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

Build a character level, a set of professions or both. Each track has its own XP curve,
skills and points. The plugin includes C++ source, Blueprint functions and an editable
demo for **Unreal Engine 5.6, 5.7 and 5.8**.

[Get it on Fab](https://www.fab.com/listings/c956d1b0-f24e-4f15-b08c-d874f9409769) ·
[Play the Windows demo](https://github.com/heyheythere-games/progression-skill-tree-demo/releases/latest) ·
[Build a two-skill tree](quickstart.md)

{% include figure.html src="demo-tree.jpg" size="wide" alt="The Skills screen with Agility, Foraging, Combat and Exploration trees and details for the selected skill." caption="Critical Strike shows the change from 15% to 25% before you spend a Combat point. Your Agility points stay available." %}

## What it does

**Try a choice.** Learn Strong Arm twice to raise normal damage from 10 to 18. Refund the
second rank and pick Quick Jab instead. A normal punch now deals 14 and the next punch
is ready 15% sooner.

**Build that choice.** Put both skills on a Skill Tree asset and make Strong Arm a
prerequisite for Quick Jab. One reward adds 4 to `Damage`. The other subtracts 15%
from the interval between punches. [Connect the stats to your game](how-to.md#make-a-stat-drive-movement-damage-or-health).

**Keep the result.** The server checks costs and requirements. The owner gets their
progress, and other players can see stats and buffs. Store it with
[your save data](how-to.md#save-progress-with-your-own-save-game).

| To build | Start with |
|---|---|
| Your first level and skill | [Sprint and High Jump](quickstart.md) in the Third Person template |
| XP from quests, pickups or combat | [Add XP and XP Source](how-to.md#give-xp-for-kills-quests-or-anything-else) |
| Mutually exclusive skills | [Two paths](how-to.md#offer-a-choice-between-two-paths) |
| A reward in an existing game | [GAS and custom events](how-to.md#grant-a-gameplay-ability-system-ability-from-a-talent) |
| Your own skill screen | [Themes and Widget Blueprints](how-to.md#give-the-tree-screen-your-own-look) |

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
([Install](install.md#enable-it-in-your-project)), and runs on Windows and Mac.

## The demo

Extract the Windows demo and run the executable. In Unreal,
[show plugin content](install.md#enable-it-in-your-project), open **Plugins > RPG Skill
Tree & XP System > Demo > L_Demo** and press **Play**.

### Open the chest on the ledge

1. Follow the **Cart Chest** marker and press <kbd>E</kbd> at the chest by the cart.
   You get 20 gold. The first discovery reveals **Exploration**.
2. Every 8 metres on foot earns 20 Agility XP. After 24 metres you’ll have enough
   for level 2. Open **Skills** with <kbd>K</kbd> or <kbd>Tab</kbd>, pick **Swift Feet**
   and **Double Jump**, then confirm with <kbd>Enter</kbd>.
3. Run toward the ledge marked **Agility**. Jump with <kbd>Space</kbd> and jump again
   near the top of your arc. Discovering the ledge earns 90 Exploration XP.
4. In Exploration, choose **Wayfarer**, **Treasure Hunter** and **Lockpick**. Confirm,
   close the tree and press <kbd>E</kbd> by the locked chest. One rank of Treasure Hunter
   raises the reward from 40 to 60 gold. You should now have 80 gold.

{% include figure.html src="demo-chest.jpg" alt="The player beside the open chest on the high ledge." caption="The chest overlooks the foraging field. The first chest is down by the cart." %}

### Try a different build

- **Combat** grows when you land a punch. Face a standing dummy. When **Punch**
  appears, left-click or tap <kbd>RT</kbd>. Your character takes the last step
  automatically. Move away, jump or dash to cancel the step. A normal hit earns
  10 XP. Try the Strong Arm and Quick Jab comparison above.
- **Foraging** starts at 20 XP per mushroom. Gather with <kbd>E</kbd>. Choose faster
  gathering, greater reach or more mushrooms per pick.
- **Attributes** use their own points. Press <kbd>C</kbd> to compare Might, Vigor,
  Swiftness and Luck. The respec stone near the start returns your points for free.

{% include figure.html src="demo-attributes.jpg" alt="The Attributes tab shows four attributes and a preview of the selected points." caption="Two points in Vigor add 20 health and 4 armor. You can still undo them here." %}

| Action | Key |
|---|---|
| Skills or attributes | <kbd>K</kbd> or <kbd>C</kbd>, then <kbd>Q</kbd> or <kbd>E</kbd> to switch tabs |
| Run | <kbd>Shift</kbd> |
| Controls or illustrated guide | <kbd>I</kbd> or <kbd>G</kbd> |
| Save or load | <kbd>F5</kbd> or <kbd>F9</kbd> |
| Start over | <kbd>R</kbd> twice |
| Host or join on the same PC | <kbd>F1</kbd> or <kbd>F2</kbd> |
| Try a max-level build | <kbd>P</kbd> |

The demo uses Quinn when your project includes her Third Person mesh and animations.
In a Blank project you play as the included adventurer. Press <kbd>E</kbd> near a mushroom
or offering stone to take the last step and interact.

If you change the spawn points, keep at least one configured **PT Demo Start**
in the level. It supplies the adventurer and tells Unreal which skills and
guide pictures to package.

To replace the punch, gathering or offering pose, create a Blueprint child of
`PTDemoCharacter` and assign your **Action Montages**. Use a montage slot that your
Animation Blueprint plays. In a Blueprint child of
`PTDemoGameMode`, set **Default Pawn Class** to your new character. Select the new
game mode in the map’s **World Settings**.

{% include figure.html src="demo-levelup.jpg" alt="A level notification appears above the training yard." caption="The trailer and this capture accelerate leveling to show several unlocks. A normal hit gives 10 Combat XP." %}

## Where to go next

- [Concepts](concepts.md) explains how tracks, skills and rewards fit together.
- [Reference](reference.md) lists Blueprint nodes, settings and console commands.
- [Troubleshooting](troubleshooting.md) covers missing trees, points and rewards.

Questions and bug reports are welcome in the listing's comments on Fab, or by email to
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
