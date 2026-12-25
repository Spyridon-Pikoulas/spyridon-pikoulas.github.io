---
layout: guide
title: "Install · Inventory, Equipment & Crafting System"
nav: Install
order: 2
permalink: /docs/inventory-crafting/install/
description: "Installing Inventory, Equipment & Crafting System from Fab into Unreal Engine 5.6 to 5.8, enabling it in a Blueprint or C++ project, updating and removing it."
---

# Install

Choose the engine version your project opens in. Both Blueprint and C++ projects use the
same plugin. Only C++ callers need the [module dependencies](#use-it-from-c).

## Install it to the engine

1. In the Epic Games Launcher, open **Fab Library** and find **Inventory, Equipment & Crafting
   System**.
2. Click **Install to Engine** and pick your engine version (5.6, 5.7 or 5.8).

    The launcher copies the plugin into the engine's `Engine/Plugins/Marketplace` folder, ready
    built. Every project on that engine can now enable it.

## Enable it in your project

1. Open your project and pick **Edit > Plugins**.
2. Search for `Inventory` and tick **Inventory, Equipment & Crafting System**.

    {% include figure.html src="plugins.png" alt="The Plugins window searched for Inventory, Equipment, showing Inventory, Equipment & Crafting System by heyheythere, enabled." caption="The plugin in **Edit > Plugins**, ticked." %}

3. Click **Restart Now**. The editor reopens with the plugin on, and the engine's Enhanced Input
   and Gameplay Abilities plugins with it.

Enabling it adds, with nothing else to set up:

- an **Inv Player** component on every player controller as it logs in. It opens the inventory
  on <kbd>I</kbd> or <kbd>Tab</kbd>, picks up and opens with <kbd>E</kbd>, and draws the hotbar and
  prompts on the screen;
- the components **Inv Container**, **Inv Equipment**, **Inv Crafter**, **Inv Station**, **Inv
  Vendor** and **Inv Wallet** for your actors, and **Inv Pickup** in **Place Actors**;
- the `Inventory.*` console commands and the Gameplay Debugger's **Inventory** category.

A player carries nothing until their character has a container: the [quickstart](quickstart.md)
adds one.
Its settings, the look, the screen's widgets, the keys and the character preview, are under
**Project Settings > Plugins > Inventory** ([the settings](reference.md#settings)).

{% include figure.html src="settings.png" alt="Project Settings, Plugins, Inventory: Add Player Component ticked; Style DA_InvStyle, Screen Class and Hud Class empty, Show Hud ticked, Currencies empty; Character Preview ticked, Preview Material M_InvPreview, Preview Resolution 768; Pickup Mesh SM_InvSack, Glint Material M_InvGlint, Pickup Class empty, Interact Range 250; Bind Default Input ticked, and the keys." caption="The plugin's settings page." %}

The plugin's own content (its example items and recipes, the gear, the style and the demo) is
under **Plugins > Inventory, Equipment & Crafting System** in the Content Browser. If you don't
see it, open the Content Browser's **Settings** and turn on **Show Engine Content** and **Show
Plugin Content**: installed to the engine, it counts as both.

## Package the market

If you package only selected maps, include `/InventoryCrafting/Demo/L_InvDemo`
in **Project Settings > Packaging > List of maps to include in a packaged build**.
The plugin includes the guide images and the cast for your project automatically.
Leave the market off the list to keep its demo assets out of your game.

## Use it from C++

Blueprint-only projects need nothing more. In a C++ project, add the module to your game
module's `Build.cs` to call the plugin from your code:

```cpp
PublicDependencyModuleNames.AddRange(new string[] { "InventoryCrafting", "GameplayTags" });
```

Then include what you use, such as `InvContainerComponent.h`, `InvPlayerComponent.h` and
`InvLibrary.h`. For the Gameplay Ability System traits, add `"InventoryCraftingGAS"` too. The
[how-tos](how-to.md) give the C++ beside each Blueprint answer.

> [!TIP]
> A team or a build machine needs the plugin too. Copy its folder from
> `Engine/Plugins/Marketplace` into your project's own `Plugins` folder and commit it; the
> project then builds it with its own code, so a machine that packages the game needs Visual
> Studio with its C++ tools, as for any code plugin in a project.
>
> In a Blueprint-only project, also open the copied `InventoryCrafting.uplugin` in a text editor
> and add the line `"EnabledByDefault": false,` after `"CanContainContent": true,`. Without it the
> packaged game is the engine's ready-built one, without the plugin, and stops as it starts with
> "Unable to load plugin". The project keeps the plugin ticked in **Edit > Plugins** either way.

## Update it

Back up your project and saves. Close Unreal and install the update from the Fab
Library. If your project has its own copy in `Plugins/InventoryCrafting`, back up
local edits and replace that copy too. Reapply the `EnabledByDefault` setting
above for Blueprint-only copies and rebuild after replacing the folder.

See [Updating from 1.0](changelog.md#updating-from-10) before loading a saved inventory.

## Remove it

1. Back up the project and any saves you want to keep. Export any inventory data your
   game still needs while the plugin is enabled.
2. Replace plugin actors, components and references in your maps and Blueprints. Check
   Save Game variables too, including **Inv Save Data** and **Inv World Save**.
3. Disable the plugin in **Edit > Plugins** and restart. Open the affected maps and compile
   the changed Blueprints to check for unresolved references.
