---
layout: guide
title: "Troubleshooting · Save & Load System"
nav: Troubleshooting
order: 7
permalink: /docs/save-load/troubleshooting/
description: "Fixes for the usual problems with Save & Load System: values that don't come back, a second character after loading, a player back at the start, saves lost after an update, loads that do nothing, multiplayer, autosave, packaging, and questions on slots, platforms and storage."
---

# Troubleshooting

Each problem as you'd notice it, why it happens and the fix. Most are answered by the inspector:
`SaveLoad.Inspect` in the console shows what the session holds for each actor, and **Get Last
Report** or the log (`LogSaveLoad`) says what a save or load couldn't do
([How-tos](how-to.md#find-what-didnt-save)).

## The plugin isn't in the Plugins window

It isn't installed to that engine version. In the Epic Games Launcher's **Fab Library**, click
**Install to Engine** for the version your project uses, then restart the editor.

## A value doesn't come back after a load

- **It isn't marked.** Only variables ticked **SaveGame** save, on an actor with a **Saveable**.
  A component's variables are ticked in the component's own Blueprint.
- **BeginPlay sets it again.** The record applies before BeginPlay, so a BeginPlay that sets
  `Health` to `MaxHealth` writes over the loaded value. Skip that setup when **Was Loaded** is true.
- **It's on the pawn.** A pawn's record applies after its BeginPlay
  ([Concepts](concepts.md#when-a-record-applies)): set up from saved values in **On Loaded** too.
- **It shows the old state.** The variable came back but nothing showed it: a door with `bOpen`
  true needs its BeginPlay or **On Loaded** to swing it open, as for a door placed open.

## An actor doesn't keep its place

Its root component isn't **Movable**. Only a movable root's transform is saved; a static or
stationary one stays where the level puts it. Spawned actors always keep theirs.

## A second character appears after loading

The pawn's **Saveable** has **Scope** `Level`, so the level spawns it again beside the one the game
mode gives the player. Set it to `Player`, as on the controller and player state.

## The player is back at the player start

- The pawn has no **Saveable** with **Scope** `Player`.
- The save was made in another level: the pawn comes back where it was only in the level it was
  saved in, and at the level's player start in any other.

## A placed actor lost its state after an update

A placed actor is known by its name in its level. Renaming it in the editor, or deleting it and
placing it again, gives saves an actor they can't find. Its label (the name the Outliner shows)
can change freely. A Blueprint renamed or moved needs a **Class Redirects** row, and a variable
renamed a **Property Redirects** row ([How-tos](how-to.md#ship-an-update-that-changes-saves)).

## Spawned actors are doubled after a load

Check whether **BeginPlay** creates a fresh group alongside restored actors.
[Save a flag on each spawner](how-to.md#save-spawned-actors). In World
Partition, **Has Level Record** covers the whole map, so testing it can
also skip the first group in a cell you haven’t visited.

## A reference is empty after a load

It pointed at a spawned actor that has no **Saveable**, so nothing could find it again: the
report's warning names it. Give that class a Saveable with **Scope** `Level`.

## Load does nothing

**Load Game** fails, with **Failed** and a warning in the log, when:

- another save or load is running (**Is Busy**);
- the slot doesn't exist: **Quickload** before any **Quicksave**, or a slot name misspelled;
- the slot name has more than letters, digits, `_` and `-`, or over 64 of them;
- the slot's map won't open: renamed or moved since (add a **Map Redirects** row), or not packaged.
  The session stays as it was;
- it's called on a client and **Client Requests** isn't `Save and Load`.

If it loads but **Done** never fires, the node is in a graph the travel ends: the level's or an
actor's. Call it from the game instance, or listen to the subsystem's **On Loaded** there.

## A client can't save or load

The built-in menu is for standalone games and the host. A client can request
an operation from your own Blueprint. Check **Client Requests** on both
the client and the server. Both must allow the requested operation.
A load affects everyone. See [multiplayer setup](how-to.md#play-it-in-multiplayer).

## Players don't get their own back in multiplayer

Records are kept by save id, a remote player's online id. Without an online subsystem (the Null
one, the default for a LAN game or the editor) that id is new on every launch, and the log warns
`changes each launch` as the player joins. Call **Set Player Save Id** with your own account id in
the game mode's **On Post Login** ([How-tos](how-to.md#play-it-in-multiplayer)).

## A client sees the old value after a load

The value or the actor isn't replicated: the server loaded it, and nothing sends it on. A saved
variable shows on clients only when it's replicated, and a destroyed actor disappears from them
only when it replicates.

## Autosaves don't happen

- **Autosave Interval** is 0, which turns the timer off.
- A **Block Autosave** reason is still held: each needs an **Unblock Autosave** with the same reason.
- The game is paused: the timer counts play only.
- On a client: autosaves are the server's.
- The map is in **Menu Maps**.

## The game recovered an earlier save

Check **Get Last Report > From Backup**. If true, the current slot couldn’t
be read and the system recovered the previous valid snapshot. Some recent
progress may be missing. Save to a **new slot** to keep both copies while
you check the result.

Without a usable backup, a damaged slot can’t be loaded. Keep the affected
files if you need to investigate the failure.

## The save comes from a newer build

Check the slot’s **Game Version** against **Project Settings > Plugins >
Save & Load**. Open the save in the version that created it or a later
compatible build. If the file format itself is newer, update the plugin
as well. Avoid replacing the player’s only copy while diagnosing a version
mismatch. The plugin refuses to load or overwrite a slot saved with
a higher **Game Version**.

## Spawned actors are missing in the packaged game

The log says the class "won't load: not made again": nothing the cook followed referred to it, so
it wasn't packaged. Add its folder to **Additional Asset Directories to Cook** (Project Settings,
Packaging). The assets the plugin's settings name (the migration, the slot menu's class and style)
are added to the cook for you.

## "Unable to load plugin" in a packaged Blueprint project

The plugin is in the project's `Plugins` folder without `"EnabledByDefault": false,`. See the tip
in [Install](install.md#use-it-from-c).

## Questions

**Where are the save files?** In the editor, in the project's `Saved/SaveGames/SaveLoad`. In a
packaged game on Windows, in `%LOCALAPPDATA%\<YourProject>\Saved\SaveGames\SaveLoad`.

**Do I have to stop using Save Game objects?** No. The plugin doesn't use them, so your own
**Save Game to Slot** code keeps working beside it.

**Which platforms?** Windows, Mac and Linux, for Blueprint and C++ projects.

**Can I encrypt slots or keep them in a cloud?** Yes, with a C++ subclass of **SL Storage**
([How-tos](how-to.md#keep-slots-somewhere-else)).

**How do I leave the demo out of my game?** See [Ship without the example](install.md#ship-without-the-example).

Something else? Ask in the listing's comments on Fab, or write to
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com) with your engine version, what you did and
what happened.
