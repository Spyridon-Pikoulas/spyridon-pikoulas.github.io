---
layout: guide
title: "How-tos · Save & Load System"
nav: How-tos
order: 4
permalink: /docs/save-load/how-to/
description: "Answers to the common tasks in Save & Load System: saving your own and spawned actors, the player and the game, a save and load screen, autosave, World Partition and streamed levels, multiplayer, updates and migration, and finding what didn't save."
---

# How-tos

Start from the [two-object quickstart](quickstart.md) or go straight to
[slot menus](#make-a-save-and-load-screen), [autosave](#autosave),
[updates](#ship-an-update-that-changes-saves) or [multiplayer](#play-it-in-multiplayer).

## Save your own actors

Try a chest with a hinged lid. Save the fact that someone opened it so you
can rebuild its appearance without giving out the contents a second time.

1. Add **Saveable** to the chest Blueprint. Leave **Scope** at **Level**.
2. Select your Boolean `Open` and integer `Coins`. Enable **SaveGame** under
   **Advanced** in each variable’s **Details**. Do the same in a component’s
   own Blueprint for variables it owns.
3. When a player takes the coins, grant the reward once, set `Coins` to
   zero and set `Open` to true. Use one function to pose the lid from `Open`.
4. Call that visual function on **BeginPlay** or from the saveable interface’s
   **On Loaded**. Keep the reward logic in the interaction.
5. Save with the chest open and reload. The lid should be up and the chest
   empty. Check that the player’s saved balance has not increased again.

For a C++ chest, declare the component and the fields on the actor.

```cpp
UPROPERTY(VisibleAnywhere)
TObjectPtr<class USLSaveableComponent> Saveable;

UPROPERTY(SaveGame, EditAnywhere, BlueprintReadWrite, Category="Chest")
bool bOpen = false;

UPROPERTY(SaveGame, EditAnywhere, BlueprintReadWrite, Category="Chest")
int32 Coins = 12;
```

Create the component in the constructor.

```cpp
#include "SLSaveableComponent.h"

AMyChest::AMyChest()
{
    Saveable = CreateDefaultSubobject<USLSaveableComponent>(TEXT("Saveable"));
}
```

> [!NOTE]
> A placed actor is known by its name in its level. Renaming a placed actor in the editor after
> release loses its saved state for players' existing saves; its label can change freely.

## Save what a property can't hold

Some state isn't a property: a timer's time left, a material made at runtime, a value worked out
from others. Add the **Saveable Interface** to the actor (**Class Settings > Interfaces > Add**)
or to one of its components, then:

1. In **On Before Save**, put the state into SaveGame variables: the timer's time left into a
   `float`.
2. In **On Loaded**, make the state again from them: start the timer with that time.

On Before Save runs just before the actor is read into the slot; On Loaded right after its record
applies, before its BeginPlay for a level's actors.

## Save spawned actors

Give the class a **Saveable** with **Scope** `Level`, and spawn it as you do now. It is saved with
the level it was spawned into, and after a load it is spawned again as its class, with its id, its
transform and its SaveGame variables, before its BeginPlay. Destroy it in play and it's gone from
the next save.

References between saved actors come back too: a hen's `Coop` variable, saved, points at the same
coop after a load, whether the coop was placed or spawned. A reference in a set or a map's key to
an actor made later in the load stays empty; arrays, structs and map values wait for it.

**Spawn the first group once.** Give the placed spawner its own **Saveable**
with **Level** scope. Add a Boolean `HasSpawned`, default false, and mark it
**SaveGame**. In **BeginPlay** on the server, spawn the starting group only
if the flag is false. Set it to true when the group is in place.

On return, the flag is already set and the save restores only the survivors.
This also works in a new World Partition cell. **Has Level Record** alone
can be true after a save elsewhere on the same map.

## Keep a destroyed placed actor destroyed

For a crate or a key placed in the level, add **Saveable** before play.
Destroy it through normal gameplay. Its level record keeps track of the
destruction across a load or a streaming round trip.

For an object you intend to reveal again, use **Set Actor Hidden In Game**
and enable **Save Hidden** on its Saveable.

## Save the player and the game

- **The player**: put a **Saveable** with **Scope** `Player` on the pawn's Blueprint, and on the
  player controller and player state if they hold anything to keep, such as an inventory. Their
  records are per player and travel with them from level to level; the pawn comes back where it
  was when the save was in this level, and at the level's player start otherwise.
- **The game**: a **Saveable** with **Scope** `Game` on a game state, a quest manager or a weather
  actor keeps one record for the whole game, found by **Game Id** (its class name when empty), in
  whatever level it's in.
- **An object that isn't an actor**: call **Save Object** with an id to keep its SaveGame variables
  in the session, so the next save writes them, and **Load Object** with the same id to give them
  back. With **Global** ticked, the object is written at once into one file every slot shares:
  settings, unlocks, a new game plus.

## Save and load from your own Blueprints

**Save and quit.** Connect the menu button to **Save Game**. Use `Slot1` for
**Slot** and `Chapter 2` for **Display Name**. A slot ID accepts letters,
digits, underscores and hyphens up to 64 characters. Use the display name for
the text a player sees.

- **Done** means the write succeeded. Close the menu or quit here.
- **Failed** should leave the player in the game with an option to retry.
  Read the [report](reference.md#sl-report) to explain the failure.

**Load and travel.** Call **Load Game** with the same slot ID. To handle
**Done** after travel, put the callback in a Blueprint that survives the
map change, such as your game instance. A widget or level Blueprint may
already have been destroyed.

**Quick actions.** **Quicksave**, **Quickload**, **Continue** and **Autosave**
return whether a request could start. Use **On Saved** and **On Loaded** on
the subsystem for completion. **Is Busy** lets you disable another request
during a write or load.

**New playthrough.** **New Game** clears the session and opens the starting
map. Use **Open Level** when the current player should carry on in another map.

In C++, declare a handler on your HUD.

```cpp
UFUNCTION()
void HandleSaved(const FString& Slot, bool bOk);
```

Bind it before requesting a save. Filter by slot in the handler because the
subsystem also reports autosaves. A false return means the request did
not start.

```cpp
#include "SLSubsystem.h"

if (USLSubsystem* Saves = USLSubsystem::Get(this))
{
    Saves->OnSaved.AddUniqueDynamic(this, &AMyHUD::HandleSaved);
    const bool bStarted = Saves->SaveGame(
        TEXT("Slot1"), NSLOCTEXT("MyGame", "Chapter2", "Chapter 2"));
    if (!bStarted)
    {
        UE_LOG(LogTemp, Warning, TEXT("Slot1 save could not start"));
    }
}
```

## Make a save and load screen

Call **Show Slot Menu** with your player controller and choose **Save**
or **Load** as the opening mode. For a title screen, keep **Allow Mode Switch**
off so the player can only load. Enable it in a pause menu to let players
switch tabs. The demo uses this combined menu.

### Put progress on the card

1. Call **Set Slot Field** with **Key** `Summary` and **Value** `Day 5 · Orchard restored`.
   Call it before **Save Game** so it’s included in the header.
2. Save to a new slot. Check the summary in the menu alongside the thumbnail.
3. Change the summary and save to another slot. Load the first slot and check
   **Get Slot Fields** for the orchard text. **New Game** clears those fields.

Use a separate key such as `Chapter` to store data for a custom menu. Use
**SaveGame** variables for the underlying game state.

### Change the menu

- **Style.** Create an **SL Menu Style** data asset for colours, corner radius
  and fonts. Assign **Menu Style** in **Project Settings > Plugins > Save & Load**.
  The saving indicator uses the same style.
- **Layout.** Create a Widget Blueprint derived from **Slot Menu** and override
  **Refresh** to arrange **Slots**. Assign it as **Menu Class**.
- **Custom screen.** Call **List Slots** and populate your list on
  **On Slots Listed**. Read **Display Name**, **Level**, **Play Seconds**,
  **Saved** and **Fields** from each header. **Get Slot Thumbnail** supplies
  the picture. Pass the slot ID to **Load Game** when the user confirms.

To duplicate a save, pass **Copy Slot** an unused destination from
**New Slot Name**. Give the copy a readable title with **Rename Slot**.
The copy is a manual save, even when the source was an autosave.

## Autosave

By default the game rotates through three autosave slots. It saves every
300 seconds of play and after travel. Change **Autosave Slots**, **Autosave
Interval** and **Autosave on Travel** in **Project Settings > Plugins > Save & Load**.
An interval of zero disables the timer. You can also call **Autosave** when
a player reaches a checkpoint.

Add the title screen to **Menu Maps** to exclude it from autosaves and
**Continue**. During a cutscene, call **Block Autosave** with `Cutscene`.
On completion or skip, call **Unblock Autosave** with the same reason.
Use a separate reason for each system that can pause autosaving.

## Save in World Partition and streamed levels

Nothing to set up. An actor placed in a World Partition cell or a streamed level saves like one
placed in the map, under its level's key, and takes its record before it begins play each time its
cell or level loads. While a cell is unloaded its record waits in the session: saved with it, and
given back when the cell streams in, so a crate broken in a far cell stays broken.

Spawned actors in a World Partition map belong to the map itself, so they save and load with it
wherever the player is. One spawned into a cell, given an **Owner** placed in it, is moved out of
the cell as the cell unloads and stays in the world; with physics on, it falls if the ground under
it unloads.

## Ship an update that changes saves

Adding and removing SaveGame variables needs nothing: new ones take their defaults, removed ones
are dropped. For the rest, raise **Game Version** in Project Settings > Plugins > Save & Load with the
release, then:

1. A **renamed or moved Blueprint**: add a **Class Redirects** row, the old path as saved
   (`/Game/Props/BP_Chicken.BP_Chicken_C`) and the class it is now. A map renamed or moved takes
   a **Map Redirects** row the same way.
2. A **renamed variable**: add a **Property Redirects** row, the class, its old name and its new
   one.
3. **Anything else**: make a Blueprint of **SL Migration**, set it as **Migration**, and override
   **Migrate Record**. It is called for every record of a file older than the Game Version, with
   the version it was written in. Read a value with **Get Property Text**, write one with **Set
   Property Text**, rename or remove properties, change the record's class path, or **Remove** the
   record to drop it.

The demo does all three: its **Before the update** save was written when a hen was an
`SLDemoChicken` with a `bPenned` flag and a lantern's flag was `bOn`.

## Play it in multiplayer

In the [two-player demo](index.md#when-the-guest-leaves-before-you-save), the
host keeps the departing player’s record in the session. A later host save
writes that record too. The demo uses fixed IDs `Local0` and `Guest` for one PC.

The server owns the slots. The built-in menu runs on the host. To let a
guest request a save, provide a custom control and set **Client Requests**
to **Save** on both the client and the server. **Save and Load** on both
lets a guest request a load that affects everyone. Leave the server at
**None** for host-only control.

For a custom client menu use **List Slots** and handle **On Slots Listed**.
With **Client Requests** set to **None** on the server, it withholds slot
headers too. When requests are enabled the guest receives headers without
custom **Fields** or thumbnails. A load uses the destination map supplied
by the server.

The host uses `Local0`. Remote players use their online ID. The default
Null subsystem can issue a different ID on each launch. For progress
across launches, use an account provider such as Steam or EOS, or call
**Set Player Save Id** with your game’s stable account ID in **On Post Login**
before the player takes a pawn. Returning players with the same ID get
their **SaveGame** variables back. Their saved pawn position applies only
when they return to the same map.

Replicate the actors and properties that clients need to see. **SaveGame**
controls persistence. Replication controls what reaches other players.

## Keep slots somewhere else

Slots are files under `Saved/SaveGames/<Folder>/`, **Folder** being `SaveLoad` in Project
Settings. To keep them elsewhere (a platform's storage, a cloud), subclass **USLStorage** in C++,
override `Write`, `Read`, `ReadStart`, `Exists`, `Delete`, `Move` and `List`, and set the class as
**Storage**. Support calls from both worker threads and the game thread.
**Save Game** writes in the background. **Get Slots**, **Copy Slot** and
**Rename Slot** can block play while they access storage. Keep synchronous
operations fast and replace files atomically in `Write` and `Move`.

## Find what didn't save

- Open the inspector: `SaveLoad.Inspect` in the console lists the session's records over the game,
  each actor with its saved values; `SaveLoad.Inspect Slot1` lists a slot's. `SaveLoad.Dump` writes
  the same into the log.
- **Get Last Report** gives the last save's or load's records, bytes, milliseconds and **Warnings**.
  A warning names the actor and the cause: a reference to a spawned actor that has no Saveable, a
  class that no longer loads, a variable whose type changed.
- Each warning is also in the log, under `LogSaveLoad` and `LogSaveLoadValues`.
