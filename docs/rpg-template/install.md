---
layout: guide
title: "Install · Brookhollow: Cozy Farming RPG Template"
nav: Install
order: 2
permalink: /docs/rpg-template/install/
description: "Enable Brookhollow in a Blank project, keep edits in a project copy and package the menu and game maps."
---

# Install

Brookhollow runs in a Blueprint or C++ project on Unreal Engine 5.6, 5.7 or 5.8.
Start with **Games > Blank** to try the game without changing an existing project.

## Install it to the engine

1. Open **Fab Library** in the Epic Games Launcher. Find **Brookhollow: Cozy Farming RPG Template**.
2. Select **Install to Engine** and choose the version your project uses.

The engine installation includes compiled binaries. You can play in the editor without
installing a C++ toolchain.

## Enable it in a project

1. In **Edit > Plugins**, enable **Brookhollow**. If the project already uses a standalone
   version of one of the systems below, use a fresh project for this test.
2. Restart the editor. In the Content Browser, turn on **Settings > Show Plugin Content**.
3. Under **Plugins > Brookhollow: Cozy Farming RPG Template**, open **Maps > L_MainMenu**.
   Wait for shaders to finish compiling, then press **Play**.

[Play the first day](quickstart.md) or go straight to
[editing a crop and a quest](make-it-yours.md).

## The systems inside

The plugin includes [nine systems](index.md#how-its-built) as C++ modules.
Each map selects its own game mode. The Brookhollow subsystem keeps settings
and the selected save slot between maps, so you can keep your game instance.
The plugin registers gameplay tags and exposes settings under **Project Settings > Brookhollow**.
Changes there go into your project's `Config/DefaultBrookhollow.ini`.

> [!WARNING]
> Use one copy of each system per project. Enabling the standalone plugin alongside
> its bundled module can create duplicate types and stop a C++ build.
> If you see a startup warning, check the plugin it names in **Edit > Plugins**.

## Change it

The engine copy is shared by your projects. A Fab update can overwrite edits there.
Make a project copy before changing the game.

1. Close the editor.
2. Copy the entire `Brookhollow` folder from `Engine/Plugins/Marketplace` into
   your project's `Plugins` folder. The descriptor should be at
   `Plugins/Brookhollow/Brookhollow.uplugin`.
3. Reopen the project and check that **Edit > Plugins** shows Brookhollow under
   **Project**. Put the project copy under version control before editing assets.

To compile the project copy, install the C++ tools for your engine version.
Use Visual Studio with **Desktop development with C++** on Windows or Xcode on Mac.

## Make it packageable

Under **Project Settings > Maps & Modes**, set **Game Default Map** to
`L_MainMenu` before [packaging the game](quickstart.md#package-it).
You can leave this setting alone when testing in the editor.

## Update it

Back up the project and a representative save. Fab Library updates the engine
installation. If you have a project copy, compare it with the updated plugin
and merge the changes you need. See the [changelog](changelog.md) for the
bundled versions.

If you're upgrading from 1.0, keep a backup of `Saved/SaveGames`.
Items from the old hotbar and worn backpack move into the main bag.
Check the bag and your shortcuts before saving again. Start a new game
to try Hale's revised quest sequence. Existing quest progress can put
you past the first lesson.

## Take a system out

The game Blueprints reference all nine systems. [Remove the references](make-it-yours.md#take-a-system-out)
before removing a module.
