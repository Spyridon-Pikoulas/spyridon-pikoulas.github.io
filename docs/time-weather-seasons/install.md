---
layout: guide
title: "Install · Time, Weather & Seasons System"
nav: Install
order: 2
permalink: /docs/time-weather-seasons/install/
description: "Installing Time, Weather & Seasons System from Fab into Unreal Engine 5.6 to 5.8, enabling it in a Blueprint or C++ project, updating and removing it."
---

# Install

Use the same plugin package for Blueprint and C++ projects.

## Install it to the engine

1. In the Epic Games Launcher, open **Fab Library** and find **Time, Weather & Seasons System**.
2. Click **Install to Engine** and pick your engine version (5.6, 5.7 or 5.8).

    The launcher copies the plugin into the engine's `Engine/Plugins/Marketplace` folder, ready
    built. Every project on that engine can now enable it.

## Enable it in your project

1. Open your project and pick **Edit > Plugins**.
2. Search for `Time, Weather` and tick **Time, Weather & Seasons System**.

    {% include figure.html src="plugins.png" alt="Time, Weather & Seasons System enabled in the Plugins window." caption="The plugin in **Edit > Plugins**, ticked." %}

3. Click **Restart Now**. The editor reopens with the plugin on, and the engine's Enhanced Input
   plugin with it.

To check the installation, open a Blueprint graph and search for
**Get Time Weather Seasons**. A level can use the clock, weather and
events before you add a sky.

**Project Settings > Plugins > Time Weather Seasons** holds the
[default profile and network settings](reference.md#settings).

{% include figure.html src="settings.png" alt="Project Settings, Plugins, Time Weather Seasons: Default Profile DA_TWS_Profile and State Class TWSStateActor; Multiplayer with Snapshot Seconds 5 and Snap Game Minutes 10; Weather with Lightning Min Metres 250 and Lightning Max Metres 1500." caption="The plugin's settings page." %}

The plugin's own content (the weathers, the sky's look, the material functions and the demo) is
under **Plugins > Time, Weather & Seasons System** in the Content Browser. If you don't see it,
open the Content Browser's **Settings** and turn on **Show Engine Content** and **Show Plugin
Content**: installed to the engine, it counts as both.

## Use it from C++

Blueprint-only projects need nothing more. In a C++ project, add the module to your game
module's `Build.cs` to call the plugin from your code:

```cpp
PublicDependencyModuleNames.Add("TimeWeatherSeasons");
```

Include the headers you use, such as `TWSSubsystem.h`, `TWSWeather.h`
and `TWSSky.h`. See [examples](how-to.md) for a campfire and a shop.

> [!TIP]
> A team or a build machine needs the plugin too. Copy its folder from
> `Engine/Plugins/Marketplace` into your project's own `Plugins` folder and commit it; the
> project then builds it with its own code, so a machine that packages the game needs Visual
> Studio with its C++ tools, as for any code plugin in a project.
>
> In a Blueprint-only project, also open the copied `TimeWeatherSeasons.uplugin` in a text editor
> and add the line `"EnabledByDefault": false,` after `"CanContainContent": true,`. Without it the
> packaged game is the engine's ready-built one, without the plugin, and stops as it starts with
> "Unable to load plugin". The project keeps the plugin ticked in **Edit > Plugins** either way.

## Ship without the example town

Keep `TimeWeatherSeasons` and the content your sky uses. For a project
copy of the plugin, exclude the **TimeWeatherSeasonsDemo** module from
Shipping with `"TargetConfigurationDenyList": ["Shipping"]` in its
module entry. Add `/TimeWeatherSeasons/Demo` to **Directories to never
cook** in **Project Settings > Packaging** after removing references to
the demo from your own maps.

The plugin includes **Audio**, **Sky**, **Weather**, **Weathers** and the configured
**Default Profile** in the cook. Town meshes, textures and materials follow asset
references. If you reuse a cottage or a lamp, its dependencies travel with it.

## Update it

Back up your project and a representative save. Close the editor and
update the plugin through Fab Library, or replace the project copy if
you build from source. Reopen your level, check the profile and load
the saved state. [Changelog](changelog.md) lists the changes.

## Remove it

1. Delete the Time Weather Sky and any Time Weather Zones from your levels, remove the Light Switch and
   Weather Exposure components and the nodes that call the plugin, and take `MF_TWS_Ground` and
   `MF_TWS_Foliage` out of your materials.
2. Put your own sun, sky light, atmosphere and fog back in the levels that had the sky.
3. Untick it in **Edit > Plugins** and restart the editor.

> [!WARNING]
> Blueprints with its components or nodes don't compile cleanly without the plugin, and
> materials using its functions lose them. Remove them before you disable it.
