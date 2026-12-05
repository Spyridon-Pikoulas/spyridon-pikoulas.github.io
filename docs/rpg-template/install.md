---
layout: guide
title: "Install · Cozy Farming RPG Template"
nav: Install
order: 2
permalink: /docs/rpg-template/install/
description: "Making a project from Cozy Farming RPG Template on Fab, opening it in Unreal Engine 5.6 to 5.8 on Windows and Mac, updating it and using its plugins elsewhere."
---

# Install

From Fab to Brookhollow open in the editor, in a few minutes. The template is a whole project:
you make a new project from it rather than adding it to one.

## Make a project from it

1. In the Epic Games Launcher, open **Fab Library** and find **Cozy Farming RPG Template**.
2. Click **Create Project**, pick a folder and a name, and your engine version (5.6, 5.7 or 5.8).

    The launcher downloads the project into that folder: `Content`, `Config`, `Plugins`, `Source`,
    `Binaries` and the `.uproject` file.

3. Open the project: from the launcher's **Library** tab, or by double-clicking its `.uproject`.

On Windows it opens straight away: its module and the eight plugins in its `Plugins` folder carry
their editor binaries, so it needs no Visual Studio. The first opening compiles shaders for a few minutes; the
next ones are quick.

> [!NOTE]
> On a Mac, Fab doesn't ship built modules, so the editor asks to build them the first time
> ("The following modules are missing or built with a different engine version"). Click **Yes**
> with Xcode installed; it builds them once, in a few minutes.

The editor opens on `L_Brookhollow`, the game's map. [Quickstart](quickstart.md) plays it.

## Several projects from it

Make as many projects as you like: each **Create Project** is a fresh copy, so one can stay as it
came while you change another. Keep the template's copy you change in source control from the
start; the `.uproject`, `Config`, `Content`, `Source`, `Plugins` and `Binaries` are what to commit
(not `Saved`, `Intermediate` or `DerivedDataCache`): the binaries open it without Visual Studio.

## Update it

A new version of the template comes in the Fab Library as a new download. It is a new project,
not a patch: make a project from it beside yours and bring over what you need. The
[changelog](changelog.md) names what changed and each plugin's version inside, so you can also
copy a plugin's folder from the new project's `Plugins` into yours.

Each plugin's own fixes come first to its standalone listing on Fab; the template takes them in
at most once a month.

## The plugins inside

The eight plugins are full copies with their source, under the license tier you bought: use them
in this project or in your others. They are the versions the [changelog](changelog.md) lists, and
each has its own guide (the [overview](index.md#how-its-built) links them).

> [!TIP]
> If you also own a plugin on its own and installed it to the engine, the project's copy in
> `Plugins` is the one this project loads. **Edit > Plugins** shows it under **Project**, with its
> version.

To use a plugin in another project, copy its folder from this project's `Plugins` into that
project's `Plugins`. A C++ project builds it with its own code; a Blueprint-only project on
Windows uses the binaries that came with it, for the same engine version.

## Remove a plugin

The game uses all eight, so a plugin can't be turned off in Brookhollow without changing the
Blueprints that call it. To build your own game without one, see
[Make it yours](make-it-yours.md#take-a-system-out).
