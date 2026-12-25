---
layout: guide
title: "Troubleshooting · Brookhollow: Cozy Farming RPG Template"
nav: Troubleshooting
order: 8
permalink: /docs/rpg-template/troubleshooting/
description: "Fixes for the usual problems with Brookhollow: Cozy Farming RPG Template: a system enabled twice, packaging, a quest that doesn't move on, a talk edit that doesn't show, villagers who stand still, an out-of-date map, grey crops, and co-op that won't connect."
---

# Troubleshooting

Each problem as you'd notice it, and the fix. While playing in the editor, `Quest.List` in the
console and the Gameplay Debugger (<kbd>'</kbd>) show most of what the game is doing: the
debugger's categories are the systems', one each.

## Opening and packaging

- **"Brookhollow holds ... disable ... in this project"** as the editor opens: one of the nine
  systems is also enabled as its own plugin. Turn that plugin off in **Edit > Plugins** and restart
  ([Install](install.md#the-systems-inside)).
- **The packaged game opens on an empty map**: its **Game Default Map** isn't `L_MainMenu`. Set it
  in **Project Settings > Maps & Modes** ([Install](install.md#make-it-packageable)).
- **Packaging fails with "Visual Studio" or "toolchain"** in the log: packaging builds the plugin
  into the game, which needs Visual Studio with **Desktop development with C++** on Windows (Xcode
  on a Mac), even though the editor opens without it.
- **"The following modules are missing or built with a different engine version"**: the project
  has its own copy of Brookhollow in `Plugins`, which it builds. Click **Yes** with Visual Studio
  (Xcode on a Mac) installed.
- **The console doesn't open in the packaged game**: a **Shipping** build has none. Package a
  **Development** build to test with it (**Platforms > Windows > Development**), the default.

## A quest doesn't move on

- **The objective counts a tag nobody reports.** `Quest.List` shows each objective's tag; check the
  game reports that tag. `Quest.Report <Tag>` in the console stands in for the game: if the quest
  moves on then, the report is missing (an item not in the hero's `ReportedItems`, an enemy's
  `KillTag` unset or misspelled).
- **The quest hasn't started.** Check **Required Quests** and the conditions
  that start it. The first row starts automatically. Some later quests
  start in conversation.
- **The talk you edited didn't change.** A `.qds` edited outside the editor needs a **Reimport**
  (right-click the dialogue asset). In **Script**, click **Apply** and then save the
  asset. If the graph is locked, apply the draft or use **Revert** to discard it.
- **A quest pays nothing.** Its name isn't in `BP_RPGPlayerState`'s `RewardQuests`, or the
  `ItemQuest` or `XPQuest` entry points at another quest's place.
- **The marker points nowhere.** The tag in `GoalTags` is on no actor in the level, or on one that
  isn't loaded.

## First harvest

- **The marker stays at the field.** Check all three counters under the minimap.
  Till, sow and water three tiles. One watered plant will grow, but it does
  not finish the whole order.
- **The lesson is still active.** Confirm Bountiful on the Farming tree.
  Highlighting the node alone leaves the point unspent.
- **Hale won't take the turnips.** Check the quantity in the bag. If you
  [changed the order](make-it-yours.md#change-hales-order), match the
  condition in `Hale.qds` to `TakeCounts` in `BP_Hero`. Keep the
  `Quest.Gave.Turnip` objective at one delivery.
- **Seeds Before Closing is still active.** Buy a different crop from Wren.
  Try carrot or potato seeds. Restocking turnip seeds does not count.
- **Loading takes you back to the field.** The bed saves at dawn.
  Use the pause menu to save again after the delivery.

## The world

- **Villagers or enemies stand still.** The navmesh doesn't reach where they are, or where their day
  sends them. After moving buildings or spots, **Build > Build Paths**, and press <kbd>P</kbd> in
  the editor's viewport to see the green navmesh.
- **A villager never goes to their spot.** The spot's **Only For** isn't their role, or its kind
  isn't one their role's day asks for. `Npc.Why <name>` says what they chose instead.
- **A shop won't open.** Its keeper's talk opens it only in their working hours (`if Hour >= 9` in
  their `.qds`), and the **Vendor** needs goods.
- **The map shows the world as it was.** Select `MapRegion_Brookhollow` and click **Capture Map**
  after changing the ground, buildings or water.
- **A new crop is grey in the packaged game.** Its meshes' materials need **Used with Instanced
  Static Meshes** ticked under **Details > Usage**.
- **An enemy doesn't come back.** It returns `RespawnSeconds` after it fell; with `NightOnly` it
  waits for dusk.

## Saving

- **Continue is greyed out.** Choose **Load** to check the numbered slots.
  Saving from the pause menu or sleeping in the bed records which slot
  **Continue** and **Host Co-op** should open.
- **A joining player can't save.** The host saves the world and their own
  character. A guest's bag and levels last for the session.

## Co-op

- **Join Co-op can't find the host.** Both PCs must reach each other on UDP port 7777: allow the
  game through the host's firewall, forward the port on the host's router for play over the
  internet, or join over a VPN such as one that puts both PCs on one network.
- **Two windows in the editor play separately.** Set **Net Mode** to **Play As Listen Server**, not
  **Play Standalone**, in the menu beside **Play**.
