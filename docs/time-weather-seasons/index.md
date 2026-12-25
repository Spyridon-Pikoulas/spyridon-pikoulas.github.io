---
layout: guide
title: "Time, Weather & Seasons System"
guide: "Time, Weather & Seasons System"
nav: Overview
order: 1
permalink: /docs/time-weather-seasons/
description: "Build a day and night cycle, read a forecast and connect gameplay to shelter, rain, snow and the seasons in Unreal Engine 5.6–5.8."
---

# Time, Weather & Seasons System

Stand in the rain at the market and watch your character get wet. Step
inside a cottage. The rain keeps falling outside, its sound changes and
your character starts to dry. In Blueprint, **Get Rain At** tells you
whether that same storm reaches a campfire or a garden.

[Get it on Fab](https://www.fab.com/listings/de4f7a4e-2258-42b0-9e59-e9f30fd04ca0) ·
[Try the Windows demo](https://github.com/heyheythere-games/time-weather-seasons-demo/releases/latest) ·
[Install the plugin](install.md) · [Add a sky to Third Person](quickstart.md)

{% include figure.html src="demo-town.jpg" size="wide" alt="The village street seen from above the cottages." caption="The village runs on a shared clock. Follow the market, street lamps and changing light through the day." %}

## The demo

Unzip the Windows download and run **WeatherTryout.exe**. In the editor,
[show plugin content](install.md#enable-it-in-your-project), open
**Plugins > Time, Weather & Seasons System > Demo > L_Town** and press **Play**.

In a Blank project you play as a hooded traveller. The demo uses Quinn if
your project has her mesh and animation. The **% wet** reading shows how wet your
character is. Quinn’s tint follows that reading. The traveller’s coat
follows the weather on the town surfaces, even under cover.

1. Press <kbd>1</kbd> or **B** for a storm. Open the readings with
   <kbd>P</kbd> or **D-pad up**. Watch wetness and puddles build at different rates.
2. Walk through the garden gate. Open the cottage door with <kbd>E</kbd>
   or **X**. Step inside,
   listen for rain on the roof and check the shelter reading.
3. Press <kbd>F5</kbd> to save. Try <kbd>2</kbd> or **right stick click**
   for winter. Press <kbd>T</kbd> or **RB** and check the snow on the
   roof three hours later. Load with <kbd>F9</kbd> to restore the
   earlier clock, weather, position and character wetness.
4. Press <kbd>F</kbd> or **Y** to let the forecast choose the next weather.
   Skip three hours with <kbd>T</kbd> or **RB**. At dusk the market shuts
   and the lamps come on. Try the bed in the cottage to sleep until sunrise.

<div class="gallery">
{% include figure.html src="demo-puddles.jpg" alt="Puddles reflecting the houses beside a wet street." caption="Puddles can remain after the rain stops." %}
{% include figure.html src="demo-indoors.jpg" alt="Looking out from a dry cottage into a rainy street." caption="A roof shelters the character from precipitation." %}
{% include figure.html src="demo-winter.jpg" alt="Snow on cottage roofs in winter." caption="Snow settles in the cold and melts as the air warms." %}
{% include figure.html src="demo-night.jpg" alt="A closed market and glowing windows after sunset." caption="The village after closing time." %}
</div>

On the keyboard, use <kbd>Y</kbd> for the next weather, <kbd>U</kbd>
for the next season, <kbd>I</kbd> for controls and <kbd>G</kbd> for the
in-game guide. Pressing <kbd>R</kbd> or **Menu** twice starts over and
**deletes the demo save**.

## What to build first

| If you want to… | Start here |
|---|---|
| Replace the template sky and trigger rain | [Quickstart](quickstart.md) |
| Predict the next rain or plan a storm | [Forecast and weather overrides](how-to.md#set-the-weather-or-let-the-forecast-decide) |
| Run a shop on opening hours | [Time events](how-to.md#do-something-at-an-hour) |
| Keep a campfire dry | [Read the weather at a location](how-to.md#read-the-weather-in-gameplay) |
| Paint wet streets and snowy roofs | [Material functions](how-to.md#make-your-materials-wet-and-snowy) |
| Keep the world consistent between sessions | [Save the state](how-to.md#save-the-time-and-weather) · [Multiplayer](how-to.md#play-it-in-multiplayer) |

## What's in the zip

- **TimeWeatherSeasons** contains the C++ runtime, Blueprint nodes, sky,
  calendar, forecast, events, components and network state.
- **TimeWeatherSeasonsDemo** contains the playable example. Its level is
  `Content/Demo/L_Town`.
- **Content** includes the default profile, seven weather presets, a sky
  look, sounds and material functions for ground and foliage.
- **Docs/README.md** includes an offline quickstart.

Supports **Unreal Engine 5.6, 5.7 and 5.8** on Windows and Mac.

[Concepts](concepts.md) · [Blueprint reference](reference.md) ·
[Troubleshooting](troubleshooting.md) · [Changes](changelog.md) ·
[Email support](mailto:spyridwn.pd@gmail.com)
