---
layout: guide
title: "Concepts · Save & Load System"
nav: Concepts
order: 5
permalink: /docs/save-load/concepts/
description: "How Save & Load System fits together: Saveables and their records, the three scopes, the session and its levels and cells, when a record applies, slots, versions, and the server and clients."
---

# Concepts

A **record** is the saved state of one object. The **session** holds records
while you play, including records from maps and cells you left behind.
A **slot** is a snapshot you can open again after quitting.

## Saveables and records

Add **Saveable** to actors you want the system to track automatically.
Each actor’s record contains these values.

- its class, and its **id**: a placed actor's name in its level, or the id a spawned one was
  given;
- its transform, if its root is movable (**Save Transform**), whether it is hidden (**Save
  Hidden**) and, for a body simulating physics, its velocity (**Save Velocity**);
- every property of the actor and of its components ticked **SaveGame**, by name. A struct is kept
  whole, its members whatever their own flags; arrays, sets and maps too.

A property that points at another saved actor is kept as that actor's level and id, and points at
it again after a load, even at one spawned again. One that points at an asset keeps its path. One
that points at something that can't be found again, a spawned actor without a Saveable, is saved
empty, and the save's report says so.

What a property can't hold (a timer, a material you made at runtime) goes through the **Saveable
Interface**: its **On Before Save** puts it into SaveGame properties, and its **On Loaded** makes
it again from them.

## Scopes

Choose a scope based on where the state should follow the player.

| Scope | For | Its record |
|---|---|---|
| `Level` | Things in a level: doors, chests, pickups, enemies, anything spawned there. | With its level, streamed level or World Partition cell. Destroyed there, it stays destroyed. |
| `Game` | One of a kind for the whole game: a game state, a quest log, the weather. | One per slot, carried across levels, found by its **Game Id** (its class name when empty). |
| `Player` | The player's pawn, controller and player state. | One per player, by their save id, carried across levels. |

Objects that aren't actors (settings, unlocks) save with **Save Object**, into the slot or into
one **global** file every slot shares.

## The session

Break a crate in the village. When you visit the farm and the village streams
out, the session remembers that the crate was destroyed. Returning to the
village won’t bring it back. You can try this without writing a slot.

Save while you’re at the farm and quit. On load, the session comes back
from disk. The game opens the saved map and applies the village’s records
when you get close enough for its cells to load.

Use **Open Level** to travel within this session. Use **New Game** to clear
it and open a starting map.

A level's records are under its **level key**: the map's package for the map and its World
Partition cells, the streamed level's own package for a streamed level.

## When a record applies

Choose the event you use to update visuals and gameplay based on the scope.

- **A placed actor**, in the map, a streamed level or a World Partition cell, takes its record, or
  is destroyed, as its components initialize: before any actor of its level begins play. Your
  BeginPlay sees the loaded values.
- **A spawned actor** is spawned again, deferred, with its record before its own BeginPlay. In the
  map, that is before any actor begins; in a streamed level, just after its placed actors have
  begun, and their references to it are set then.
- **Game scope** applies as for a placed actor.
- **Player scope** applies as the player possesses their first pawn, by the game mode, Auto
  Possess or a Blueprint's Possess, which is after the pawn's BeginPlay: the pawn starts at its
  player start and is moved to where it was.

Each Saveable's **On Loaded** event fires at that moment, and the **Saveable Interface**'s **On
Loaded** on the actor and its components with it. **Was Loaded** says afterwards whether it did.

## Slots

A **slot** is one file under `Saved/SaveGames/SaveLoad/`. It starts with a small header the menu
reads without the rest: the slot's display name, its kind (`Manual`, `Autosave` or `Quicksave`),
the level, the time played, the date, the game's version, your own fields (**Set Slot Field**) and
a thumbnail of the view taken without the UI.

- **Quicksave** writes the slot `Quicksave`; **Quickload** loads it.
- **Autosave** writes the next of the autosave slots (`Autosave1`, `Autosave2`...), the oldest
  written over, on the interval, once a new level has streamed in, and when you call it, unless the game
  has blocked autosaves for now (**Block Autosave**).
- **Continue** loads the newest slot of any kind, passing over one saved in a **Menu Map**, where
  no autosave is written either.

The default storage writes a temporary file before replacing the slot.
With backups enabled, it keeps the previous valid copy. A damaged slot can
recover from that copy, which may be one save behind. Check **From Backup**
on the [report](reference.md#sl-report) to tell the player what happened.

## Versions

Every file holds two versions: the plugin's format, which the plugin reads in all its released
forms, and your **Game Version** from Project Settings. Properties are saved by name, so a property
you add takes its default and one you remove is dropped, with no version needed. For the rest,
raise the Game Version with the release:

- a class you renamed or moved goes in **Class Redirects**, a property you renamed in **Property
  Redirects**;
- anything else, such as a value whose meaning changed, is a **Migration** Blueprint: its
  **Migrate Record** sees each record of an older file, can rename, change or drop its properties,
  or drop it whole, before it applies.

## The server and clients

Only the server saves and loads the world. The slots are on its disk.
**Client Requests** defaults to **None**. A guest can request an operation
only when both client and server allow it. The built-in menu runs in
standalone games and on the host. A custom client menu can request
headers with **List Slots** when the server allows client requests.

The host keeps a departing player’s record in the session under their
[player save ID](how-to.md#play-it-in-multiplayer). On rejoining, they get their
saved belongings back. Their position also returns if they rejoin on the same map.

## The slot menu, the mark and the inspector

The **slot menu** is a widget the plugin makes on **Show Slot Menu**: cards for the slots with
their thumbnails, a new slot when saving, overwrite and delete asked first, rename, for mouse,
keys or a gamepad. Its look is a **Menu Style** data asset, and **Menu Class** takes your own
subclass of it. The **saving mark** shows at the screen's corner while a slot is written. The
**inspector** (`SaveLoad.Inspect` in the console) lists the session's records, or a slot's, over
the game.
