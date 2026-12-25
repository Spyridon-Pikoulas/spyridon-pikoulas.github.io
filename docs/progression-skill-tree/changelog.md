---
layout: guide
title: "Changelog · RPG Skill Tree & XP System"
nav: Changelog
order: 9
permalink: /docs/progression-skill-tree/changelog/
description: "Each version of RPG Skill Tree & XP System, newest first: its date, engines, what changed and what to do on updating."
---

# Changelog

Each version, newest first. [Install](install.md#update-it) says how to update.

## 1.5

- Linux is no longer supported. The plugin runs on Windows and Mac.
- The training yard plays in a Blank project, with the included adventurer. Third Person
  projects keep Quinn.
- Face a dummy and punch when **Punch** appears. Your character takes the last step and only
  a hit that lands earns Combat XP. The new posts and mushrooms fit both characters' hands.
- An XP bar leaves room for the gain from the first frame, so it no longer covers the level.
- A fallen dummy blocks the same ground for every player, late joiners included.
- `PTDemoGameMode.h` and `PTFactories.h` are public headers now. If you keep the plugin in
  your project, [replace the whole folder](install.md#update-it).

## 1.4

- The demo now leads from the cart to the locked chest. Learn Double Jump to reach it
  and Lockpick to open it. Running earns Agility XP sooner.
- The skill screen previews direct stat changes. Use **Get Stat With Picks** to show skill
  previews in your own UI and **Get Stat With Pending** for attributes.
- Purchases and respecs check the base balance. **Respec All** checks the total fee
  across all trees before taking points back. **Get Respec Costs** lists fees by currency.
- Loading a new save restores the full base stat list. Money earned after an empty save
  no longer survives a reload. Saves from earlier releases still update individual stats.
- Confirming and then refunding points in quick succession no longer blocks the next
  choice on a client.
- The editor separates skill names in the preview and detects conflicting choices
  further up the prerequisite chain.

**Updating a custom shop** · Use **Get Base Stat** for spendable currency and
**Get Pending Stat Cost** for costs already selected. If you grant currency with a temporary
modifier, switch to **Add To Base Stat** for money the player should be able to spend.

## 1.3 (November 2026)

Unreal Engine 5.6, 5.7 and 5.8, on Windows, Mac and Linux.

- [XP Source](how-to.md#give-xp-for-a-kill-a-pickup-a-use-or-a-place-found), a component that
  gives XP for a kill (split by the damage each player dealt), a pickup, a use or a place found,
  once per player (kept in their save) or each time after a delay, shared with the players near
  them or your game's own party.
- [Level Gate](how-to.md#lock-content-behind-a-level-or-a-skill), a component that locks a door, a
  chest or an area behind a level, tags or a node and says what is missing ("Needs Agility 3"), or
  pushes the player back out; **Check Gate** for a gate of your own, and a recipe for an Inventory
  & Crafting item that needs a level to equip.
- [Timed buffs](how-to.md#give-a-timed-buff-from-a-shrine-a-potion-or-a-node): a **Progression
  Buff** asset of stat modifiers with a duration and stacks, given by **Add Buff** or a node's
  **Buff** reward, its icon and time left on the HUD, replicated and saved with its time left.
- [Costs beyond points](how-to.md#make-a-node-cost-gold-or-pass-your-own-check): a node's **Cost
  Stat**, such as gold, and its **Check**, a Blueprint rule of your own whose reason shows in the
  checklist. **Gamepad Confirm Hold** in the settings makes the gamepad hold the trigger to learn.
- [XP lost on death](how-to.md#take-xp-when-the-player-dies): a track's **Death XP Loss**, taken
  by **Apply Death**, with or without going down levels, softened by a stat; **Remove XP** and
  **On XP Lost**.
- [Hidden tracks and nodes](how-to.md#hide-a-track-or-a-node-until-its-found), shown once the
  player holds their **Reveal Tag**.
- The tree screen in three themes, **Dark**, **Parchment** and **Neon** (the settings' **Tree
  Theme**, or each tree's own), its links glowing as nodes open and its ranks bursting as they are
  learned, with a sound; the level-up toast glows too, and the HUD clears while the screen is open. The `Progress.Theme` and `Progress.FxSpeed`
  commands.
- Tested on a dedicated server as well as a listen server.
- The demo's fourth track, Exploration, hidden until the first chest or place: chests, a locked one
  that says what it needs, a shrine's blessing, thorns that knock you out for some XP, and a hidden
  Champion node that costs gold.
- The tree screen fills the window, over a soft backdrop in its theme: a left drag off the nodes
  moves the trees, the wheel zooms about the cursor, and on a gamepad the right stick moves
  them and zooms with the left trigger held.
- A right-click (**X**) takes a point back from a learned node as well as a pick, a rank at a
  time, for one rank's respec cost: the component's **Respec Rank** and **Can Respec Rank**.
  <kbd>R</kbd> (**Y**) respecs every tree, no longer the selected node, which was refused while
  another node needed it or a pick was pending.
- The demo: the respec stone is free and gives back every tree's and attribute's points,
  <kbd>P</kbd> (the d-pad's left) puts every track at its top level with 100 points more to try
  every node, the Dash darts level, in the air too, and an opened chest shows its gold.

## 1.2 (November 2026)

Unreal Engine 5.6, 5.7 and 5.8, on Windows, Mac and Linux.

- [Attribute points](how-to.md#let-players-spend-attribute-points): an **Attribute Set** asset of
  attributes such as Strength and Vigor, its points from the levels of the tracks you pick, each
  point giving the attribute's rewards. Points are chosen, undone and confirmed together on a new
  attribute screen for mouse, keyboard and gamepad (<kbd>C</kbd>, the gamepad's **Menu**), which
  shows each stat now and after. A respec gives them back, for a price when you set one. They
  replicate and save with the rest.
- The settings' **Default Attribute Sets**, **Attribute Action**, **Attribute Widget** and
  **Percent Stats** (stats such as a crit chance shown as +5%, not +0.05), the
  `Progress.AttributePoints`, `Progress.Attribute` and `Progress.RespecAttributes` commands, and
  the attribute sets in the Gameplay Debugger.
- The demo's Hero set: Might, Vigor, Swiftness and Luck, a point for every level of its three
  tracks. The respec stone gives attribute points back with the trees'.
- One points screen: the trees and the attributes are its two tabs, switched with <kbd>Q</kbd> and
  <kbd>E</kbd> or the bumpers, what is pending kept across.
- Skill picks wait for Confirm, as attribute points do: a click (**A**) picks a rank, a right-click
  (**X**) takes it back for free with the picks that needed it, and <kbd>Enter</kbd> (the right
  trigger) learns them together; on the attribute tab **A** adds a point, **X** takes one back and
  the right trigger confirms. A respec's price is only for what was confirmed. The component's
  **Add Pending Node**, **Remove Pending Node**, **Confirm Pending Nodes** and the rest, and **With
  Picks** on **Get Node State**, **Can Learn Node** and **Get Node Requirements**.
- The tree screen pans with a left drag too. The bumpers change tab, no longer tree; the right
  stick's press zooms, no longer the triggers.
- The tree screen closes on the Tree Action's key also when that key is Tab, which the selected
  node's button took as a move to the next node.
- The demo: <kbd>Shift</kbd> runs, the Dash is on <kbd>Q</kbd>, <kbd>Tab</kbd> opens the trees,
  <kbd>I</kbd> hides the controls card, <kbd>R</kbd> twice starts over and <kbd>G</kbd> opens a guide
  to it, a page on each part. <kbd>E</kbd> gathers whenever a mushroom is in reach, and Quick Hands
  lets the player pick from further off. What the player can gather, use or punch shows its key
  beside it, with the demo's notes; the controls card holds the general keys only. Each field has
  its title over it, and the respec stone is a carved rune stone.

Nothing to change on updating: a save from 1.1 loads as it did, with no attribute points spent.

## 1.1 (November 2026)

Unreal Engine 5.6, 5.7 and 5.8, on Windows, Mac and Linux.

- The [glint](how-to.md#show-what-the-player-can-use), a sparkle on what the player can pick up,
  use or train on: the **PT Glint** component, the **Glints** settings, **Set Glints Shown** and
  `Progress.Glints`. The demo's mushrooms, dummies, orb and respec stone carry one.
- The settings page is named **RPG Skill Tree & XP System**, as the plugin is.
- The demo's player punches, gathers and offers mushrooms to the respec stone in poses of its own,
  walking the last step to what it uses; its **Action Montages** take yours instead.

Nothing to change on updating: glints show only on what you give a PT Glint.

## 1.0 (November 2026)

Unreal Engine 5.6, 5.7 and 5.8, on Windows, Mac and Linux. The first release:

- tracks with their own XP curve, cap, points, level rewards and XP boosts;
- skill trees of ranked nodes, with requirements, exclusive choices, a live preview and checks on
  save;
- tag, stat, Gameplay Ability, Gameplay Effect and event rewards, and a Stat Component;
- respecs, free or for a price;
- XP bars, a level-up toast and a tree screen for mouse, keyboard and gamepad, each replaceable
  by your own Widget Blueprint;
- replication, and save into your save game or a slot;
- the Gameplay Debugger's **Progression** category and the `Progress.*` console commands;
- the demo yard.
