---
layout: guide
title: "Install · Farming & Fishing System"
nav: Install
order: 2
permalink: /docs/farming-fishing/install/
description: "Installing Farming & Fishing System from Fab into Unreal Engine 5.6 to 5.8, enabling it in a Blueprint or C++ project, updating and removing it."
---

# Install

The engine installation works for Blueprint and C++ projects. Enable **Enhanced Input**
and **Niagara** if your project has disabled them.

## Install it to the engine

1. In the Epic Games Launcher, open **Fab Library** and find **Farming & Fishing System**.
2. Click **Install to Engine** and pick your engine version (5.6, 5.7 or 5.8).

    The launcher copies the plugin into the engine's `Engine/Plugins/Marketplace` folder, ready
    built. Every project on that engine can now enable it.

## Enable it in your project

1. Open your project and pick **Edit > Plugins**.
2. Search for `Farming` and tick **Farming & Fishing System**.

    {% include figure.html src="plugins.png" alt="The Plugins window searched for Farming, showing Farming & Fishing System by heyheythere, enabled." caption="The plugin in **Edit > Plugins**, ticked." %}

3. Click **Restart Now**. The editor reopens with the plugin on.

Enabling it adds, with nothing else to set up:

- a **Farmer Component** and a **Fishing Component** on every player's pawn as it is possessed;
- the keys: <kbd>1</kbd> to <kbd>7</kbd> and the mouse wheel pick a tool, the left mouse button
  uses it, and <kbd>E</kbd> and <kbd>Q</kbd> pick the next and previous seed (on a gamepad, the
  shoulders, the right trigger and the left and top face buttons), all in `IMC_FF_Farming` for a
  player to remap;
- a sound, an effect and a rumble for each thing done, from tilling to a catch;
- the HUD: the date at the top left, the tool bar at the bottom, and what the targeted tile holds;
- the calendar, starting on the first morning of spring at 06:00 and running at 30 real seconds a
  game hour;
- **Farm Area**, **Fishing Water**, **Animal Pen**, **Feeder**, **Farm Animal**, **Sprinkler**
  and **Greenhouse** in the **Place Actors** panel, and **Crop**, **Fish**, **Fish Table** and
  **Animal** as data asset classes.

**Project Settings > Plugins > Farming & Fishing** ([the settings](reference.md#settings)) turns
off the added components, and sets the calendar's start hour and speed and the HUD class. Play
always starts on day 1 of spring. The supplied Enhanced Input mappings support rebinding.
To drive everything with your own actions, [turn off Default Input](how-to.md#use-your-own-character-input-and-hud)
on the Farmer Component and call its nodes directly.

{% include figure.html src="calendar.png" alt="Project Settings, Plugins, Farming and Fishing: Add To Players ticked, Player Seeds with one entry and Player Planters with two, then the calendar's Days Per Season 28, Real Seconds Per Game Hour 30, Start Hour and Wake Hour 6 and Rain Chance 0.15." caption="The top of the plugin's settings: the players and the calendar. Below them, **Look** names the meshes and materials, and **UI** the HUD class." %}

The plugin's own content (its sample crops and fish, meshes and materials) is under **Plugins >
Farming & Fishing System** in the Content Browser. If you don't see it, open the Content Browser's
**Settings** and turn on **Show Engine Content** and **Show Plugin Content**: installed to the
engine, it counts as both.

> [!NOTE]
> The plugin needs **Enhanced Input**, which every project made from Epic's templates already
> uses. A project still on the old input system can enable Enhanced Input under **Edit > Plugins**
> and set it as the default input class in **Project Settings > Input**.

## Use it from C++

Keep your own GameMode for playable farms. The sample `AFFDemoGameMode`
calls `Showcase` at startup. It clears and replants every registered field
and resets the calendar for the seasonal demonstration.

Blueprint-only projects need nothing more. In a C++ project, add the module to your game
module's `Build.cs` to call the plugin from your code:

```cpp
PublicDependencyModuleNames.AddRange(new string[] { "FarmingFishing" });
```

Then include what you use, such as `FFLibrary.h`, `FFFarmerComponent.h` and `FFInventory.h`. The
[how-tos](how-to.md) give the C++ beside the Blueprint answers where it helps.

> [!TIP]
> A team or a build machine needs the plugin too. Copy its folder from
> `Engine/Plugins/Marketplace` into your project's own `Plugins` folder and commit it; the
> project then builds it with its own code, so a machine that packages the game needs Visual
> Studio with its C++ tools, as for any code plugin in a project.
>
> In a Blueprint-only project, also open the copied `FarmingFishing.uplugin` in a text editor and add
> the line `"EnabledByDefault": false,` after `"CanContainContent": true,`. Without it the packaged
> game is the engine's ready-built one, without the plugin, and stops as it starts with "Unable to
> load plugin". The project keeps the plugin ticked in **Edit > Plugins** either way.

## Update it

Close Unreal and install the update from the Fab Library for your engine version.
If you copied the plugin into your project, back up your edits and replace the entire
`Plugins/FarmingFishing` folder. Merging can leave an obsolete copy of
`FFDemoGameMode.h`. For Blueprint-only project copies, reapply the
`EnabledByDefault` setting above. Rebuild the project after replacing a local copy.

Check the [changelog](changelog.md) for changes that affect existing projects.

When upgrading a streamed farm, [keep the saved field IDs](how-to.md#upgrade-an-existing-save).
Test on a copy of the slot before overwriting the original.

## Remove it

1. Delete or move out of `Content` everything made with it: your crop, fish, fish table and animal assets,
   and the plugin's actors in your maps. Remove any Farmer or Fishing Component you
   added to your own Blueprints.
2. Untick it in **Edit > Plugins** and restart the editor.

> [!WARNING]
> Crop, fish and animal assets, and maps and Blueprints holding the plugin's actors or components, don't
> load without the plugin. Remove them before you disable it, or the editor reports them as
> missing classes.
