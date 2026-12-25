---
layout: guide
title: "Install · Building & Housing System"
nav: Install
order: 2
permalink: /docs/building-housing/install/
description: "Installing Building & Housing System from Fab into Unreal Engine 5.6 to 5.8, enabling it in a Blueprint or C++ project, updating and removing it."
---

# Install

Choose the engine version your project uses. The same plugin works in Blueprint
and C++ projects.

## Install it to the engine

1. In the Epic Games Launcher, open **Fab Library** and find **Building & Housing System**.
2. Click **Install to Engine** and pick your engine version (5.6, 5.7 or 5.8).

    The launcher copies the plugin into the engine's `Engine/Plugins/Marketplace` folder, ready
    built. Every project on that engine can now enable it.

## Enable it in your project

1. Open your project and pick **Edit > Plugins**.
2. Search for `Building` and tick **Building & Housing System**.

    {% include figure.html src="plugins.png" alt="Building & Housing System by heyheythere enabled in the Plugins window." caption="Enable **Building & Housing System** in **Edit > Plugins**." %}

3. Click **Restart Now**. The editor reopens with the plugin on, and the engine's Enhanced Input
   plugin with it.

After the restart you’ll find these tools in the editor.

- The [quickstart](quickstart.md) adds **Bld Builder** to your character.
- **Bld Prefab Spawner** and **Bld Zone** in **Place Actors**.
- The data asset classes **Bld Piece Definition**, **Bld Catalog** and **Bld Prefab**.

Its settings, the grid, support, costs, the build menu's widgets and the keys, are under **Project
Settings > Plugins > Building & Housing** ([the settings](reference.md#settings)).

{% include figure.html src="settings.png" alt="Project Settings, Plugins, Building & Housing: Grid with Cell Size 200, Storey Height 280, Foundation Depth 150, Foundation Lift 20 and Join Distance 300; Support with Max Overhang 1, Max Roof Reach 2 and Fall Unsupported unticked; Costs with Refund Share 1; Rules with Require Zone unticked and Reach 1000; Pieces with Catalogs empty; Look with Ghost Material M_Bld_Ghost; View, UI and Input below." caption="The plugin's settings page." %}

The plugin's own content (the pieces, their catalog, the cottage prefab, the meshes and the demo)
is under **Plugins > Building & Housing System** in the Content Browser. If you don't see it,
open the Content Browser's **Settings** and turn on **Show Engine Content** and **Show Plugin
Content**: installed to the engine, it counts as both.

## Use it from C++

Blueprint-only projects need nothing more. In a C++ project, add the module to your game
module's `Build.cs` to call the plugin from your code:

```cpp
PublicDependencyModuleNames.Add("BuildingHousing");
```

Then include what you use, such as `BldBuilderComponent.h`, `BldBuilding.h` and `BldWorld.h`. The
[how-tos](how-to.md) include C++ examples for payments and saves.

> [!TIP]
> A team or a build machine needs the plugin too. Copy its folder from
> `Engine/Plugins/Marketplace` into your project's own `Plugins` folder and commit it; the
> project then builds it with its own code, so a machine that packages the game needs Visual
> Studio with its C++ tools, as for any code plugin in a project.
>
> In a Blueprint-only project, also open the copied `BuildingHousing.uplugin` in a text editor
> and add the line `"EnabledByDefault": false,` after `"CanContainContent": true,`. Without it the
> packaged game is the engine's ready-built one, without the plugin, and stops as it starts with
> "Unable to load plugin". The project keeps the plugin ticked in **Edit > Plugins** either way.

## Ship without the example

If you want only the building system, add `"TargetConfigurationDenyList": ["Shipping"]`
to the **BuildingHousingDemo** module in the project copy of
`BuildingHousing.uplugin`. In **Project Settings > Packaging**, add
`/BuildingHousing/Demo` under **Directories to never cook**. Keep the
**BuildingHousing** runtime module and any kit assets your game uses.

## Update it

When a new version is out, the Fab Library offers it. Close the editor, install it to the engine
again, and open your project. Your pieces, catalogs, prefabs and save games carry over; the
[changelog](changelog.md) says if a version needs anything of you.

## Remove it

1. Delete the Bld Prefab Spawners and Bld Zones from your levels, the Bld Builder from your
   characters, your pieces, catalogs and prefabs, and the Blueprints that call its nodes.
2. Untick it in **Edit > Plugins** and restart the editor.

> [!WARNING]
> Levels holding its actors, and Blueprints using its nodes or assets, don't load or compile
> cleanly without the plugin. Remove them before you disable it. A save game holding the
> buildings' bytes keeps them, but nothing reads them.
