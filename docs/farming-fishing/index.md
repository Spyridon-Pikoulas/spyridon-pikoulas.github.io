---
layout: guide
title: "Farming & Fishing System"
guide: "Farming & Fishing System"
nav: Overview
order: 1
permalink: /docs/farming-fishing/
description: "The guide to Farming & Fishing System, an Unreal Engine 5.6 to 5.8 plugin for crops, fishing and a calendar of seasons, usable from Blueprint, replicated and saved."
---

# Farming & Fishing System

Grow a turnip on your own landscape and catch a bluegill in a pond. The [quickstart](quickstart.md)
uses Unreal’s Third Person template, a field and a water volume. You can play both activities
without writing any code. The plugin includes C++ source and a Blueprint API for UE 5.6–5.8.

[Get it on Fab](https://www.fab.com/listings/20a5eea9-9b37-48d9-8a10-efdd5a2dbd58) · [Download the Windows demo](https://github.com/heyheythere-games/farming-fishing-demo/releases/latest) · [Install the plugin](install.md)

{% include figure.html src="demo-farm.jpg" size="wide" alt="A small farm from above: a fenced field of crops at different stages, a hen house and a cow in their pens beside it, a wooden bin by a path to a pond with a wooden dock, and trees around." caption="A farm made with the plugin's crops, tools and props." %}

## Try a day on the farm

Unzip the Windows demo and run **FarmingDemo.exe**, or [open the included map](quickstart.md#play-the-demo)
in the editor. Pick the ripe crop in front of you, plant a seed and water it. At the pond, hold
the rod’s use button to aim and release to cast. Hook the fish when it bites. The reel shows when
to hold and when to let go.

Press <kbd>I</kbd> for controls, <kbd>G</kbd> for the in-game guide and <kbd>Tab</kbd> for
the basket and fish book.

<div class="gallery">
{% include figure.html src="demo-field.jpg" alt="A tilled field with seedlings, tomatoes, wheat, corn and sunflowers at different heights, the farmer with a basket by a cottage behind the fence, a greenhouse beyond." caption="Crops from seed to ready, each stage its own mesh." %}
{% include figure.html src="demo-pond.jpg" alt="The farmer on a wooden dock at the edge of the pond, her bobber's ring and a glint on the water, lily pads, reeds and cattails." caption="Fishing from the dock." %}
{% include figure.html src="demo-greenhouse.jpg" alt="A glass greenhouse with tomato plants inside, behind a fence and a field of cabbages, wheat and corn, a hen house to the right." caption="A greenhouse grows in its own season." %}
{% include figure.html src="demo-yard.jpg" alt="A hen house with a ramp in a fenced pen, two hens by a feeder, and a cow grazing in the pasture beside it." caption="Hens and a cow, fed and petted." %}
</div>

## Build it into your game

| I want to… | Start here |
|---|---|
| Put a field and a pond in my map | [Quickstart](quickstart.md) shows the default tools, planting, watering and reeling. |
| Fish from a dock on a curved shore | [Fit the fishing area](how-to.md#fish-from-a-dock) with an optional Unreal Editor script. |
| Keep each player’s harvest in their own bag | [One seed in co-op](inventory.md) connects two Blueprint graphs to the separately sold Inventory plugin. |
| Change what grows or bites | [Crops and fish](crops-and-fish.md) lists the 13 crops, 10 fish and two catch tables. Make a [new crop](how-to.md#grow-a-crop-of-your-own) or [a new fish](how-to.md#add-fish-of-your-own). |
| Set up a working farm | Add [animals](how-to.md#keep-animals), [sprinklers and greenhouses](how-to.md#water-with-sprinklers-grow-under-glass) or [pots and raised beds](how-to.md#set-down-planters). |
| Use my own systems | Connect [an inventory](how-to.md#hand-the-harvest-to-your-inventory), [a clock](how-to.md#follow-your-own-day-and-night) or [custom input and UI](how-to.md#use-your-own-character-input-and-hud). |
| Come home to ripe turnips | [Grow crops while indoors](how-to.md#grow-crops-while-indoors) with the outdoor level unloaded. |
| Keep a farm between sessions | Check [what the farm saves](concepts.md#what-is-saved), then [save and restore](how-to.md#save-and-load-the-farm). |
| Share a world | See [which events fire on each machine](concepts.md#who-runs-what) and [play in multiplayer](how-to.md#play-it-in-multiplayer). |

## What's in the zip

- **Source/FarmingFishing** contains the runtime, Blueprint API, inventory interface, HUD and debug tools.
- **Content/Data** holds editable crops, fish, catch tables, animals and planters. Their artwork
  lives in **Content/Meshes**, **Content/Materials** and **Content/Textures**.
- **Content/Demo** holds the playable **L_Farm** map. **Source/FarmingFishingDemo** shows how
  the farm connects to the player, basket and day and night cycle.

The plugin uses Enhanced Input and Niagara. It supports Blueprint and C++ projects on
Windows and Mac. See the [node reference](reference.md), [troubleshooting](troubleshooting.md)
or [version history](changelog.md) for details.

Questions and bug reports are welcome in the listing's comments on Fab, or by email to
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
