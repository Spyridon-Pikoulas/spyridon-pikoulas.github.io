---
layout: guide
title: "Reference · Save & Load System"
nav: Reference
order: 6
permalink: /docs/save-load/reference/
description: "Every setting, Blueprint node, event, struct and console command of Save & Load System: the settings, the Saveable component and interface, the Save Load subsystem, Save Game and Load Game, slots and reports, migration, storage, the slot menu and its style, the inspector."
---

# Reference

| Task | Reference |
|---|---|
| Choose what persists | [Saveable](#saveable) · [Saveable Interface](#saveable-interface) |
| Write or restore a slot | [Saving and loading](#saving-and-loading) · [Events](#events) |
| Present saved games | [Slot menu](#slot-menu) · [Menu style](#sl-menu-style) · [Slot info](#sl-slot-info) |
| Identify a player or save an object | [Objects and players](#objects-and-players) |
| Update an existing game | [Settings](#settings) · [Migration](#sl-migration) · [Storage](#sl-storage) |
| Diagnose a failed load | [Report](#sl-report) · [Console commands](#console-commands) |

## Settings

**Project Settings > Plugins > Save & Load**, saved in `Config/DefaultGame.ini` under
`[/Script/SaveLoad.SLSettings]`.

| Setting | Default | What it does |
|---|---|---|
| **Game Version** | 1 | Your saves' version. Raise it with a release whose saves an older one's need migrating to; every file keeps the one it was written with. |
| **Class Redirects** | none | A class renamed or moved since saves were written: the **Old Class** path saves hold (`/Game/Props/BP_Chicken.BP_Chicken_C`, `/Script/Module.ClassName`) and the **New Class**. |
| **Property Redirects** | none | A property renamed: its **Class**, **Old Name** and **New Name**. |
| **Map Redirects** | none | A map renamed or moved: the **Old Map** package saves hold (`/Game/Maps/Village`) and the **New Map**. |
| **Migration** | none | An **SL Migration** Blueprint that steps older files' records to the Game Version. |
| **Autosave Interval** | 300 s | Seconds of play between autosaves; 0 for none. |
| **Autosave on Travel** | on | Autosave once the next level has streamed in, 10 s after arriving at the latest. |
| **Autosave Slots** | 3 | Autosaves rotate through this many slots, the oldest written over. |
| **Menu Maps** | none | Maps that aren't play, such as a main menu: they never autosave, and **Continue** passes over a slot saved in one. |
| **Show Saving Mark** | on | The small mark in the corner while a slot is written. |
| **Thumbnails** | on | A picture of the view, without the UI, in each slot. |
| **Thumbnail Size** | 384 × 216 | Its size in pixels. |
| **Backups** | on | Keep each slot's previous whole file beside it, loaded if the slot is damaged. |
| **Folder** | `SaveLoad` | The folder under `Saved/SaveGames` the slots are written in. |
| **Storage** | none | A C++ subclass of **SL Storage** that keeps slots elsewhere; files when empty. |
| **Client Requests** | `None` | Both client and server must allow the requested action. Choose `None`, `Save` or `Save and Load`. |
| **Menu Class** | none | What **Show Slot Menu** makes: a Widget Blueprint of **Slot Menu**, or the built-in one when empty. |
| **Menu Style** | none | An **SL Menu Style** data asset for the slot menu's and saving mark's look; the built-in one when empty. |

## Saveable

The component that marks an actor for saving. Add it to an actor's Blueprint, or to one placed
actor in its **Details**.

| Property | Default | What it does |
|---|---|---|
| **Scope** | `Level` | Where its record lives: `Level` (with its level, streamed level or cell), `Game` (one for the whole game) or `Player` (one per player). |
| **Game Id** | none | For `Game` scope, the record's name; the actor's class name when empty. |
| **Save Transform** | on | Its location, rotation and scale; only for a movable root. |
| **Save Hidden** | on | Whether it is hidden in game. |
| **Save Velocity** | on | For a body simulating physics, its linear and angular velocity. |

| Node or event | What it does |
|---|---|
| **On Loaded** | Fires when its record has applied: before its actor's BeginPlay for `Level` and `Game` scope, as its player takes it for `Player`. |
| **Get Save Id** | Its id within its level: a placed actor's name, or the id given to a spawned one. |
| **Was Spawned** | Whether it was spawned in play rather than placed. |
| **Was Loaded** | Whether its record has applied since it began. |

## Saveable Interface

Optional, on a Saveable actor, one of its components, or an object given to **Save Object**.

| Event | When |
|---|---|
| **On Before Save** | Just before it is read into the slot: put what properties can't hold into SaveGame ones. |
| **On Loaded** | After its record applies. A level's actors get it as they begin play, before their own BeginPlay. |

## Save Load subsystem

Under **Save Load** in any Blueprint's menu; in C++, `USLSubsystem::Get(WorldContext)`.

### Saving and loading

| Node | What it does |
|---|---|
| **Save Game** | Reads the world into the **Slot**, with its **Display Name**, then writes it off the game thread. Waits: **Done** or **Failed** once written. On a client, asks the server if **Client Requests** allows. |
| **Load Game** | Reads the **Slot** and opens its map, where every Saveable takes its record before it begins. Waits: **Done** or **Failed** once the map has begun, heard only by a graph that outlives the travel (the game instance's). Fails, keeping the session, when the map won't open. |
| **Quicksave** | Saves to the slot `Quicksave`. False if it can't start: a save or load is running, or a client may not ask. |
| **Quickload** | Loads the slot `Quicksave`. |
| **Continue** | Loads the newest eligible slot, skipping saves made in a **Menu Map**. |
| **Autosave** | Saves to the next autosave slot, unless autosaves are blocked now or this is a **Menu Map**. |
| **New Game** | Forgets the session and opens the **Level**. |
| **Reset Session** | Forgets the session without travelling. |
| **Is Busy** | A save or load is running. |
| **Wait For Writes** | Holds the game thread until every save started is on the disk; a save still waiting for its picture is written without one. For quitting right after a save; the plugin does it too as the game shuts down. |
| **Has Level Record** | Tests for a record under the actor’s level key. World Partition cells share the map’s key. Use a [per-spawner flag](how-to.md#save-spawned-actors) to track individual spawns. |
| **Block Autosave**, **Unblock Autosave** | No autosave while any **Reason** is held. |
| **Get Play Seconds** | This game's time played, kept in its slots. |
| **Get Last Report** | The last save's or load's **SL Report**. |

### Slots

| Node | What it does |
|---|---|
| **Get Slots** | Every slot's header (**SL Slot Info**), newest first. Reads only the headers, on the game thread. |
| **List Slots** | Reads headers asynchronously on the host and fires **On Slots Listed**. A remote request uses **Get Slots** on the server. The server sends headers without fields or thumbnails if it allows client requests. |
| **Does Slot Exist** | Whether the **Slot** has a file, or only its backup. |
| **Delete Slot** | Deletes the slot and its backup, or the backup alone. |
| **Copy Slot** | Copies **From** into an unused **To** slot as a manual save. |
| **Rename Slot** | Gives the slot a new **Display Name**; its file keeps its name. |
| **New Slot Name** | A slot name not yet in use: `Slot1`, `Slot2` and on. |
| **Get Slot Thumbnail** | The slot's picture as a texture, kept while its header is the same. |
| **Set Slot Field** | Set a string key and value for subsequent saves. The built-in menu displays the `Summary` field. |
| **Get Slot Fields**, **Clear Slot Fields** | Read or clear the fields for this session. Loading restores the saved fields. Starting a new game or resetting the session clears them. |
| **Show Slot Menu** | Open in **Save** or **Load** mode in standalone play or on the host. Enable **Allow Mode Switch** for a combined menu. Returns the widget. |

### Objects and players

| Node | What it does |
|---|---|
| **Save Object** | An object's SaveGame properties under an **Id**: into the session, so the next save keeps them, or with **Global** into the file every slot shares, written now. |
| **Load Object** | Gives the object what **Save Object** kept under the **Id**; false when nothing was. |
| **Set Player Save Id** | Who a player is to their records. Set it before they take their pawn. |
| **Get Player Save Id** | `Local<N>` for a player on this machine and the online id for a remote one, unless set. |

### Events

| Event | Fires |
|---|---|
| **On Save Started** | As a save begins reading the world, with its slot. |
| **On Saved** | Once a save is written, or has failed: the **Slot** and **Ok**. |
| **On Loaded** | Once a loaded map has begun, or the load has failed: the **Slot** and **Ok**. |
| **On Slots Listed** | With **List Slots**' headers. |

## SL Slot Info

A slot's header, read without the rest of the file.

| Field | What it holds |
|---|---|
| **Slot** | The file's name, without folder or extension: letters, digits, `_` and `-`, at most 64. Every node and request refuses any other; the display name is free. |
| **Display Name** | The name the menu shows. |
| **Kind** | `Manual`, `Autosave` or `Quicksave`. |
| **Level**, **Level Path** | The map's short name, and its package. |
| **Play Seconds** | Time played when saved. |
| **Saved** | When, in UTC. |
| **Game Version** | The project's **Game Version** when written. |
| **Fields** | Your own fields from **Set Slot Field**. Not sent to clients. |
| **From Backup** | This entry came from the slot’s backup. |

## SL Report

Read **Get Last Report** after a save or load finishes.

| Field | What to check |
|---|---|
| **Slot**, **Save**, **Ok** | Which slot, whether this was a write and whether it succeeded. |
| **From Backup** | A load recovered an earlier copy. Tell the player if they may have lost recent progress. |
| **Records**, **Bytes** | Number of actor and object records and the size of the file. |
| **Game Thread Ms** | Time spent reading the world or applying migrations. |
| **Worker Ms** | Time spent on compression and storage. |
| **Warnings**, **Error** | Inspect warnings even after success. The error explains a failed operation. |

## SL Migration

A Blueprint of it, set as **Migration**, brings older files to the **Game Version**.

| Event | When |
|---|---|
| **Migrate Record** | Once for every record of a file written with an older Game Version, components after their actor: **From Version** and the **Record**. |
| **Migrate Done** | Once per file, after its records. |

An **SL Record** is one record as the migration sees it:

| Node | What it does |
|---|---|
| **Get Kind** | `Level Actor`, `Game`, `Player`, `Component` or `Global`. |
| **Get Class Path**, **Set Class Path** | The class as saved (`/Game/Village/BP_Chest.BP_Chest_C`), and a new one. |
| **Get Id** | The actor's id in its level, the component's name, or the object's id. |
| **Get Owner Key** | The level record's key (a map's package), or the player's id for a player's actor. |
| **Get Property Names**, **Has Property** | The properties saved. |
| **Rename Property**, **Remove Property** | As they say. |
| **Get Property Text** | The value as the editor writes it (`12`, `(X=1,Y=2,Z=3)`); false if it can't be read. |
| **Set Property Text** | A value, as text, imported into the property of that name when the record applies. |
| **Remove** | Drops the record: the actor or component is as its level or class makes it. |

## SL Storage

The default C++ storage writes `Saved/SaveGames/<Folder>/<Name>.sav`.
It flushes a temporary file before renaming it over the previous one.
Only an intact file becomes the backup.

A subclass implements `Write`, `Read`, `ReadStart` (a prefix for a header),
`Exists`, `Delete`, `Move` and `List`. Support calls from both worker
threads and the game thread. Saving and loading use background file
operations. Enumerating headers with **Get Slots**, copying, renaming
and deleting slots can block the game thread.

## Slot Menu

The widget **Show Slot Menu** makes. A Widget Blueprint of it, set as **Menu Class**, can change
it.

| Member | What it is |
|---|---|
| **Mode** | `Save` or `Load`. |
| **Slots** | The slots shown, newest first. |
| **Open**, **Close** | Shows it and lists the slots; removes it, giving back the input, cursor and focus it found. |
| **On Closed** | Fires as it closes. |
| **Refresh** | Override to lay out **Slots** your own way. |
| **Play Time Text** | Time played as a card shows it: `45 s`, `12 min`, `3 h 5 min`. |

| Action | Keyboard | Gamepad |
|---|---|---|
| Move between cards | Arrow keys | D-pad |
| Choose | Enter | A |
| Switch mode when enabled | Tab | LB / RB |
| Delete | Delete | X |
| Back | Esc | B |

Use the mouse or <kbd>F2</kbd> to rename a slot. Entering a name needs a keyboard.

## SL Menu Style

A data asset for the slot menu's and saving mark's look: the colours **Backdrop**, **Panel**,
**Card**, **Card Focused**, **Accent**, **Text**, **Faint**, **Danger**, **Cap** and **Cap Text**,
the corner **Radius**, and the fonts **Title Font**, **Name Font**, **Body Font** and **Small
Font**.

## Console commands

They run in the editor and in Development builds, not in Shipping.

```console
SaveLoad.Inspect          # shows or hides the session's records over the game
SaveLoad.Inspect Slot1    # ... or a slot's
SaveLoad.Dump             # the same into the log
SaveLoad.Dump Slot1
```
