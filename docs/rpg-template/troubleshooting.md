---
layout: guide
title: "Troubleshooting · Cozy Farming RPG Template"
nav: Troubleshooting
order: 7
permalink: /docs/rpg-template/troubleshooting/
description: "Fixes for the usual problems with Cozy Farming RPG Template: opening it on a Mac, packaging, a quest that doesn't move on, a talk edit that doesn't show, villagers who stand still, an out-of-date map, grey crops, and co-op that won't connect."
---

# Troubleshooting

Each problem as you'd notice it, and the fix. While playing in the editor, `Quest.List` in the
console and the Gameplay Debugger (<kbd>'</kbd>) show most of what the game is doing: the
debugger's categories are the plugins', one each.

## Opening and packaging

- **"The following modules are missing or built with a different engine version"** on a Mac:
  Fab ships the plugins built for Windows only. Click **Yes** with Xcode installed.
- **Packaging fails with "Visual Studio" or "toolchain"** in the log: packaging builds the plugins
  into the game, which needs Visual Studio with **Desktop development with C++** on Windows (Xcode
  on a Mac), even though the editor opens without it.
- **The console doesn't open in the packaged game**: a **Shipping** build has none. Package a
  **Development** build to test with it (**Platforms > Windows > Development**), the default.

## A quest doesn't move on

- **The objective counts a tag nobody reports.** `Quest.List` shows each objective's tag; check the
  game reports that tag. `Quest.Report <Tag>` in the console stands in for the game: if the quest
  moves on then, the report is missing (an item not in the hero's `ReportedItems`, an enemy's
  `KillTag` unset or misspelled).
- **The quest hasn't started.** A talk starts it, and only if its **Required Quests** are complete.
- **The talk you edited didn't change.** A `.qds` edited outside the editor needs a **Reimport**
  (right-click the dialogue asset). One edited in the editor's script pane is saved with the asset.
- **A quest pays nothing.** Its name isn't in `BP_RPGPlayerState`'s `RewardQuests`, or the
  `ItemQuest` or `XPQuest` entry points at another quest's place.
- **The marker points nowhere.** The tag in `GoalTags` is on no actor in the level, or on one that
  isn't loaded.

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

- **Continue is greyed out.** Nothing has been saved yet: the bed and the pause menu's **Save** both
  write the `Continue` slot, which **Continue** loads.
- **A joining player can't save.** Only the host saves, the host's own player; a friend's bag and
  levels last for the session.

## Co-op

- **Join Co-op can't find the host.** Both PCs must reach each other on UDP port 7777: allow the
  game through the host's firewall, forward the port on the host's router for play over the
  internet, or join over a VPN such as one that puts both PCs on one network.
- **Two windows in the editor play separately.** Set **Net Mode** to **Play As Listen Server**, not
  **Play Standalone**, in the menu beside **Play**.
