---
layout: guide
title: "Install · GAS Ability & Status Effect System"
nav: Install
order: 2
permalink: /docs/ability-status/install/
description: "Installing GAS Ability & Status Effect System from Fab into Unreal Engine 5.6 to 5.8, enabling it in a Blueprint or C++ project, updating and removing it."
---

# Install

From Fab to the plugin enabled in your project, in a few minutes. It works the same in a
Blueprint-only project and a C++ one.

## Install it to the engine

1. In the Epic Games Launcher, open **Fab Library** and find **GAS Ability & Status Effect System**.
2. Click **Install to Engine** and pick your engine version (5.6, 5.7 or 5.8).

    The launcher copies the plugin into the engine's `Engine/Plugins/Marketplace` folder, ready
    built. Every project on that engine can now enable it.

## Enable it in your project

1. Open your project and pick **Edit > Plugins**.
2. Search for `Ability & Status` and tick **GAS Ability & Status Effect System**.

    {% include figure.html src="plugins.png" alt="The Plugins window searched for Ability & Status, showing GAS Ability & Status Effect System by heyheythere, enabled." caption="The plugin in **Edit > Plugins**, ticked." %}

3. Click **Restart Now**. The plugin also enables **Gameplay Abilities**, **Enhanced Input**,
   **Niagara**, **StateTree** and **GameplayStateTree**.

Enabling it changes nothing in your game yet: a character casts once it has the **AS Ability
System** component, which the [quickstart](quickstart.md) adds. It brings:

- the **AS Ability System** and **AS Overhead Bar** components, in any Blueprint's **Add** menu;
- **AS Ability** under **Gameplay** in the Content Browser's right-click menu, for abilities of your
  own;
- the Blueprint nodes, under **Abilities** and **Ability System** in the node menu;
- its settings, in **Project Settings > Plugins > Ability & Status Effects**: the statuses the
  bars show, the attributes every component gets, the slots' keys, the HUD class and the damage
  numbers ([every setting](reference.md#settings)).

{% include figure.html src="settings.png" alt="Project Settings, Plugins - Ability and Status Effects: Status Effects, 14 array elements; under Defaults, Attribute Set ASAttributeSet, Slot Mapping IMC_AbilitySlots, Slot Actions, 9 array elements, Lock on Action IA_LockOn, Lock Cycle Action IA_LockCycle and HUDClass ASHUDWidget; under Lock On, Lock on Range 2500 cm, Lock on View Angle 45 degrees, Lock on Lose Seconds 1.5 s, Lock on Camera Speed 8 and Lock on Allies unticked." caption="The plugin's settings, as it ships. A component left on its own defaults uses these." %}

## Find its content

The plugin's abilities, statuses, effects, icons and keys are under **Plugins > GAS Ability &
Status Effect System** in the Content Browser. To see them:

1. In the Content Browser, click **Settings** at the top right.
2. Turn on **Show Engine Content** and **Show Plugin Content**. Installed to the engine, the plugin
   counts as both: with only one on, its folder stays hidden.

Pickers for abilities, statuses, icons and effects show the plugin's assets with these settings off.

## Use it from C++

Blueprint-only projects need nothing more. In a C++ project, add the modules to your game module's
`Build.cs` to call the plugin from your code:

```cpp
PublicDependencyModuleNames.AddRange(new string[] { "AbilityStatus", "GameplayAbilities", "GameplayTags" });
```

Then include what you use: `ASAbilitySystemComponent.h` for the component, `ASLibrary.h` for the
status, damage and save nodes, `ASAbilityAsset.h` for abilities. The [how-tos](how-to.md) give the
C++ beside the Blueprint answers where it helps.

> [!TIP]
> A team or a build machine needs the plugin too. Copy its folder from
> `Engine/Plugins/Marketplace` into your project's own `Plugins` folder and commit it; the
> project then builds it with its own code, so a machine that packages the game needs Visual
> Studio with its C++ tools, as for any code plugin in a project.
>
> In a Blueprint-only project, also open the copied `AbilityStatus.uplugin` in a text editor and add
> the line `"EnabledByDefault": false,` after `"CanContainContent": true,`. Without it the packaged
> game is the engine's ready-built one, without the plugin, and stops as it starts with "Unable to
> load plugin". The project keeps the plugin ticked in **Edit > Plugins** either way.

## Update it

Close Unreal and install the update from the Fab Library. If you copied the plugin
into your project, back up your edits and replace the entire `Plugins/AbilityStatus` folder.
Merging can leave obsolete copies of `ASDemoGameMode.h` and `ASAbilityFactory.h`. Reapply the
`EnabledByDefault` setting above for Blueprint-only copies and rebuild the project
after replacing the folder.

See the [changelog](changelog.md) for version-specific changes.

## Remove it

1. Remove the **AS Ability System** and **AS Overhead Bar** components from your Blueprints, and
   delete your own AS Ability assets and any Blueprint whose parent is one of the plugin's classes
   (a status, an ability, the HUD).
2. Untick it in **Edit > Plugins** and restart the editor.

> [!WARNING]
> Ability assets, and Blueprints holding the plugin's components or made from its classes, don't
> load without the plugin. Remove them before you disable it, or the editor reports them as missing
> classes.
