---
layout: guide
title: "Install · Save & Load System"
nav: Install
order: 2
permalink: /docs/save-load/install/
description: "Installing Save & Load System from Fab into Unreal Engine 5.6 to 5.8, enabling it in a Blueprint or C++ project, updating and removing it."
---

# Install

From Fab to the plugin enabled in your project, in a few minutes. It works the same in a
Blueprint-only project and a C++ one.

## Install it to the engine

1. In the Epic Games Launcher, open **Fab Library** and find **Save & Load System**.
2. Click **Install to Engine** and pick your engine version (5.6, 5.7 or 5.8).

    The launcher copies the plugin into the engine's `Engine/Plugins/Marketplace` folder, ready
    built. Every project on that engine can now enable it.

## Enable it in your project

1. Open your project and pick **Edit > Plugins**.
2. Search for `Save & Load System` and tick the plugin by heyheythere.

    {% include figure.html src="plugins.png" alt="Save & Load System by heyheythere enabled in the Plugins window." caption="Open **Edit > Plugins** and look for the tick next to **Save & Load System**." %}

3. Click **Restart Now**. The editor reopens with the plugin on, and the engine's Enhanced Input
   plugin with it.

The demo controller uses its own Enhanced Input classes. Your project can
keep its existing input defaults.

- Find the **Save Load** subsystem nodes under **Save Load** in Blueprint.
- Add **Saveable** to the actors you want to keep. The [quickstart](quickstart.md)
  covers a character and a cube.
- Implement the **Saveable Interface** for custom events before a save
  and after a load.

Choose autosave, slot, version and menu options under **Project Settings >
Plugins > Save & Load** ([settings reference](reference.md#settings)).

{% include figure.html src="settings.png" alt="Project Settings, Plugins, Save & Load: Versions with Game Version 1, Class Redirects and Property Redirects empty and Migration None; Autosave with Autosave Interval 300 s, Autosave on Travel ticked and Autosave Slots 3; Slots with Show Saving Mark, Thumbnails ticked, Thumbnail Size 384 by 216, Backups ticked, Folder SaveLoad, Storage, Menu Class and Menu Style empty; Multiplayer with Client Requests None." caption="The plugin's settings page." %}

The plugin's own content (the demo's maps, meshes and materials) is under **Plugins > Save & Load
System** in the Content Browser. If you don't see it, open the Content Browser's **Settings** and
turn on **Show Engine Content** and **Show Plugin Content**: installed to the engine, it counts as
both.

## Use it from C++

Blueprint-only projects need nothing more. In a C++ project, add the module to your game
module's `Build.cs` to call the plugin from your code:

```cpp
PublicDependencyModuleNames.Add("SaveLoad");
```

Then include what you use, such as `SLSubsystem.h`, `SLSaveableComponent.h` and `SLSaveable.h`.
The [how-tos](how-to.md) give the C++ beside each Blueprint answer.

> [!TIP]
> A team or a build machine needs the plugin too. Copy its folder from
> `Engine/Plugins/Marketplace` into your project's own `Plugins` folder and commit it; the
> project then builds it with its own code, so a machine that packages the game needs Visual
> Studio with its C++ tools, as for any code plugin in a project.
>
> In a Blueprint-only project, also open the copied `SaveLoad.uplugin` in a text editor and add
> the line `"EnabledByDefault": false,` after `"CanContainContent": true,`. Without it the
> packaged game is the engine's ready-built one, without the plugin, and stops as it starts with
> "Unable to load plugin". The project keeps the plugin ticked in **Edit > Plugins** either way.

## Package the playable example

In **Project Settings > Maps & Modes**, set **Game Default Map** to
`/SaveLoad/Demo/L_Village`. Under **Packaging**, show the advanced settings.

- Add `/SaveLoad/Demo/L_Village` and `/SaveLoad/Demo/L_Cottage` to **List of maps to include in a packaged build**.
- Under **Additional Asset Directories to Cook**, add `/SaveLoad/Demo` for the traveller and guide pictures and `/SaveLoad/Meshes/Demo` for the chest lid.

If your build command specifies maps, include both there too. A build
with only the village can show the traveller but leave the cottage out.

## Ship without the example

In a project copy of `SaveLoad.uplugin`, add
`"TargetConfigurationDenyList": ["Shipping"]` to **SaveLoadDemo**.
Add `/SaveLoad/Demo` under **Project Settings > Packaging > Directories to
never cook**. Keep the **SaveLoad** runtime module and any assets your UI uses.

## Update it

Close the editor and use **Fab Library** to install the update for your
engine. Test a copy of an existing save in the updated project. The
[changelog](changelog.md) describes changes to the plugin. If your game
renames maps, actors or variables, review [redirects and migrations](how-to.md#ship-an-update-that-changes-saves).

## Remove it

1. Remove the Saveable components from your actors and Blueprints, and the nodes that call the
   plugin.
2. Untick it in **Edit > Plugins** and restart the editor.

> [!WARNING]
> Blueprints with its components or nodes don't compile cleanly without the plugin, and levels
> whose actors carry a Saveable lose it with a warning. Remove them before you disable it. Your
> players' slot files stay in `Saved/SaveGames/SaveLoad`, but nothing reads them.
