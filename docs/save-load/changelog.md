---
layout: guide
title: "Changelog · Save & Load System"
nav: Changelog
order: 8
permalink: /docs/save-load/changelog/
description: "The versions of Save & Load System and what each one changed."
---

# Changelog

[Update the plugin](install.md#update-it) · [Migrate game data](how-to.md#ship-an-update-that-changes-saves)

## 1.1.2

- Linux is no longer supported. The plugin runs on Windows and Mac.
- C++ projects can include `SLDemoGameMode.h` from the `SaveLoadDemo` module, the village’s game mode.
- The offline quickstart lists the maps and folders to cook when you [package the example](install.md#package-the-playable-example).
- Features and content are the same as in 1.1.1. Existing projects and saves need no changes.

## 1.1.1

- Guests can [rejoin inside the cottage](index.md#when-the-guest-leaves-before-you-save)
  after a host loads a save. The demo confirms when the guest’s pockets are restored.
  Existing 1.1.0 saves work with this update.

## 1.1

- The demo now gives you both **Save** and **Load** in the same slot menu.
  Enable **Allow Mode Switch** to do the same in your project.
- Add a `Summary` to a slot card with **Set Slot Field**. Loading brings back
  that slot’s fields. **Get Slot Fields** reads the active set.
- **Copy Slot** creates a manual copy at an unused destination.
  **Get Last Report** tells you when a backup was used.
- The plugin protects saves from a newer game version, including a newer
  backup behind a damaged primary file.
- If an autosave changes during confirmation, the menu asks you to check
  the new save before acting.
- The demo uses its own Enhanced Input classes in projects with legacy input.

## 1.0 (December 2026)

Unreal Engine 5.6, 5.7 and 5.8, on Windows, Mac and Linux. The first release:

- the **Saveable** component: SaveGame properties of the actor and its components, transform,
  hidden and velocity, with `Level`, `Game` and `Player` scopes, and the **Saveable Interface**
  for what a property can't hold;
- placed actors kept by level and name and destroyed ones kept destroyed, spawned actors made
  again with their ids, and references between saved actors restored;
- records applied before BeginPlay for actors placed in the map, streamed levels and World
  Partition cells, and each level's and cell's state kept in the session through streaming and
  travel;
- slots with a header, thumbnail, play time and your own fields; quicksave, autosave on an interval
  and on travel with blocking and menu maps, continue, copy, rename and delete; writes off the
  game thread, renamed in whole, with a backup;
- the game version, class, property and map redirects and the **SL Migration** Blueprint for saves
  from older versions;
- multiplayer with the server deciding, client requests, and players' records by save id kept
  through leaving and joining;
- the slot menu, the saving mark and the inspector, styled by one data asset; **SL Storage** for
  slots kept elsewhere;
- the demo: a World Partition village and farm, a cottage with a streamed larder, and co-op.
