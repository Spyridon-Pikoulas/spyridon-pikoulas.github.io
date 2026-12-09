---
layout: guide
title: "Install · Brookhollow: Cozy Farming RPG Template"
nav: Install
order: 2
permalink: /docs/rpg-template/install/
description: "Installing Brookhollow: Cozy Farming RPG Template from Fab into Unreal Engine 5.6 to 5.8 on Windows and Mac, enabling it in a Blueprint or C++ project, making it packageable, updating it and changing its content."
---

# Install

From Fab to Brookhollow playing in the editor takes a few minutes. Brookhollow is one code plugin.
You add it to a project, a new blank one or your own, Blueprint or C++, and nothing in that
project changes.

## Install it to the engine

1. In the Epic Games Launcher, open **Fab Library** and find **Brookhollow: Cozy Farming RPG
   Template**.
2. Click **Install to Engine** and pick your engine version (5.6, 5.7 or 5.8).

Fab builds the plugin for each engine, on Windows and on Mac, so neither needs Visual Studio or Xcode
to open it.

## Enable it in a project

1. Open a project, or make one: **Games > Blank** works, with **Blueprint** or **C++**.
2. Open **Edit > Plugins**, search for `Brookhollow`, tick it and click **Restart Now**.
3. In the Content Browser, open **Settings** and tick **Show Plugin Content**. The game is
   under **Plugins > Brookhollow: Cozy Farming RPG Template**.

The first opening compiles shaders for a few minutes; the openings after it are quick.
[Quickstart](quickstart.md) plays it.

Brookhollow sets nothing in your project:

- The game's state (the save slot, the settings, the map **New Game** opens) is a game instance
  subsystem, so your game instance stays yours.
- Each of its maps names its own game mode.
- Its gameplay tags are added to your project's.
- The systems' settings are under **Project Settings > Plugins**. A change you make there is saved
  to your project's `Config/DefaultBrookhollow.ini`.

## Make it packageable

A packaged game opens the project's **Game Default Map**. To ship Brookhollow, set it to the title
screen: **Project Settings > Maps & Modes > Game Default Map**, `L_MainMenu`. This is the one
setting the game needs, and you only need it to package. [Quickstart](quickstart.md#package-it)
packages the game.

## The systems inside

Brookhollow holds nine heyheythere systems as modules of its own, with their source. Each is also
sold as a plugin of its own, and each has its own guide (the
[overview](index.md#how-its-built) links them).

> [!WARNING]
> Don't enable a system's own plugin in the same project as Brookhollow. Both would run: a C++
> project doesn't build, and a Blueprint project has the system twice. When one is enabled, the
> editor warns as it opens and names it. Turn that plugin off in **Edit > Plugins**.

## Change it

The engine's copy is shared by all your projects, and an update replaces it. Before you change
Brookhollow's content, copy the plugin into your project:

1. Copy the `Brookhollow` folder from the engine's `Engine/Plugins/Marketplace` into your
   project's `Plugins` folder.
2. Reopen the project. The project's copy is now the one it loads: **Edit > Plugins** shows it
   under **Project**.

A project with its own copy builds the plugin the first time it opens. A Blueprint project needs
Visual Studio for that on Windows, Xcode on a Mac. [Make it yours](make-it-yours.md) adds a quest, a
crop, an enemy, a villager and a place.

## Update it

A new version comes through the Fab Library, which replaces the engine's copy. A project with its
own copy keeps it: bring over what you need from the new version. The [changelog](changelog.md)
names what changed.

## Take a system out

The game uses all nine systems, so its Blueprints call each of them. To build your own game
without one, see [Make it yours](make-it-yours.md#take-a-system-out).
