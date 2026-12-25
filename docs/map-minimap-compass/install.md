---
layout: guide
title: "Install · World Map, Minimap & Compass System"
nav: Install
order: 2
permalink: /docs/map-minimap-compass/install/
description: "Installing World Map, Minimap & Compass System from Fab into Unreal Engine 5.6 to 5.8, enabling it in a Blueprint or C++ project, updating and removing it."
---

# Install

Use the engine installation for Blueprint and C++ projects. Enable the plugin in each project that needs maps.

## Install it to the engine

1. In the Epic Games Launcher, open **Fab Library** and find **World Map, Minimap & Compass
   System**.
2. Click **Install to Engine** and pick your engine version (5.6, 5.7 or 5.8).

    The launcher copies the plugin into the engine's `Engine/Plugins/Marketplace` folder, ready
    built. Every project on that engine can now enable it.

## Enable it in your project

1. Open your project and pick **Edit > Plugins**.
2. Search for `Minimap` and tick **World Map, Minimap & Compass System**.

    {% include figure.html src="plugins.png" alt="The Plugins window searched for Minimap, showing World Map, Minimap & Compass System by heyheythere, enabled." caption="The plugin in **Edit > Plugins**, ticked." %}

3. Click **Restart Now**. The editor reopens with the plugin on.

Open **Window > Place Actors** and search for `Map`. You should see **Map Region**, **Map Area** and **Map Marker**. The plugin also adds a **Marker** component for existing actors.

By default, each player gets a **Player Map** on their controller and a **Map HUD**. To use your own HUD or change the key that opens the map, go to [Project Settings > Plugins > Map, Minimap & Compass](reference.md#settings).

{% include figure.html src="settings.png" alt="Project Settings, Plugins, Map, Minimap and Compass: Show HUD ticked, HUD Class empty, HUD Z Order 0, Map Keys holding two keys, Manage Input Mode ticked." caption="The plugin's settings page." %}

For a first look, open **Plugins > World Map, Minimap & Compass System > Demo > L_Valley** in the Content Browser. If you can't find the folder, turn on both **Show Engine Content** and **Show Plugin Content** under **Settings**.

Ready to map your own level? [Capture a map in Third Person](quickstart.md).

## Package the valley demo

If you're shipping a test build of **L_Valley**, include that map in your maps to cook.
Under **Project Settings > Packaging > Additional Asset Directories to Cook**, add
`/MapCompass`. The demo loads the cartographer, guide pictures and map styles at runtime.
Your own game can omit the demo content.

Keep your own GameMode in your levels. The valley's `AMCDemoGameMode`
replaces a static navigation mesh with a dynamic one at play time so the
sample can draw a route. The map components work with your existing navigation.

## Use it from C++

Blueprint-only projects need nothing more. In a C++ project, add the module to your game
module's `Build.cs` to call the plugin from your code:

```cpp
PublicDependencyModuleNames.AddRange(new string[] { "MapCompass" });
```

Then include what you use, such as `MCPlayerMapComponent.h` and `MCMarkerComponent.h`. The
[how-tos](how-to.md) give the C++ beside each Blueprint answer.

> [!TIP]
> A team or a build machine needs the plugin too. Copy its folder from
> `Engine/Plugins/Marketplace` into your project's own `Plugins` folder and commit it; the
> project then builds it with its own code, so a machine that packages the game needs Visual
> Studio with its C++ tools, as for any code plugin in a project.
>
> In a Blueprint-only project, also open the copied `MapCompass.uplugin` in a text editor and add
> the line `"EnabledByDefault": false,` after `"CanContainContent": true,`. Without it the packaged
> game is the engine's ready-built one, without the plugin, and stops as it starts with "Unable to
> load plugin". The project keeps the plugin ticked in **Edit > Plugins** either way.

## Update it

Close Unreal and install the update from the Fab Library. If your project has
its own copy in `Plugins/MapCompass`, back up your edits and replace that copy
too. Reapply the `EnabledByDefault` setting above for Blueprint-only copies
and rebuild after replacing the folder.

Your regions, markers and save games carry over. See the [changelog](changelog.md)
for version-specific changes.

## Remove it

1. Delete the Map Regions, Map Areas and Map Markers from your levels, the Marker components from
   your actors, and the Blueprints that call its nodes.
2. Untick it in **Edit > Plugins** and restart the editor.

> [!WARNING]
> Levels holding its actors, and Blueprints using its nodes, don't load or compile cleanly without
> the plugin. Remove them before you disable it.
