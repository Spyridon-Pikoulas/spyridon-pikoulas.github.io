---
layout: guide
title: "Quickstart · Time, Weather & Seasons System"
nav: Quickstart
order: 3
permalink: /docs/time-weather-seasons/quickstart/
description: "In the Third Person template, replace the sky, skip three hours and start a rain shower with two Blueprint key events."
---

# Make it rain in Third Person

[Enable the plugin](install.md) in a fresh **Third Person** project.
You’ll add one actor, then bind <kbd>T</kbd> to skip three hours and
<kbd>Y</kbd> to bring in rain.

## 1. Put the sky in the level

1. Open **Content > ThirdPerson > Lvl_ThirdPerson**. Save a copy of the
   level if you want to compare the original lighting.
2. In the Outliner, remove **DirectionalLight**, **SkyLight**, **SkyAtmosphere**,
   **ExponentialHeightFog** and **VolumetricCloud** from the example level.
   The new actor supplies these effects.
3. Open **Window > Place Actors**, search for `Time Weather Sky` and drag
   **Time Weather Sky** into the level. Save the level.

{% include figure.html src="place.png" alt="Time Weather Sky in the Place Actors search results." caption="Place one sky actor anywhere in the level." %}

Select the sky. Adjust **Preview Hour** in **Details** and watch the
shadows move. **Preview Weather** lets you try a storm. The profile
determines the starting hour and weather when you press Play.

{% include figure.html src="sky.png" alt="Sky details filtered to Preview Hour, Preview Day and Preview Weather." caption="Search for Preview in Details to find the three controls." %}

Already have lighting you want to keep? [Connect your own lights and fog](how-to.md#keep-your-own-lights-and-fog).

## 2. Bind the keys in the Level Blueprint

Open **Blueprints > Open Level Blueprint**. Right-click the graph to add
**Get Time Weather Seasons** and the **T** and **Y** keyboard events.
Connect the subsystem output to **Target** on both calls.

| Pressed pin | Connect to | Set these inputs |
|---|---|---|
| T | **Skip Hours** | **Hours** = `3` |
| Y | **Set Weather** | **Weather** = `DA_TWS_Rain`, **Blend Minutes** = `5`, **Hold Hours** = `0` |

{% include figure.html src="graph.png" size="wide" alt="T connects to Skip Hours and Y to Set Weather, both targeting Get Time Weather Seasons." caption="Compile and save the Level Blueprint." %}

**Hold Hours** at zero keeps the rain going. Choose a positive duration
to let the forecast take over later.

## 3. Play

Start the game and compare the direction and length of the shadows before
and after pressing <kbd>T</kbd>. The default profile starts on 1 April
at 9 am. A day takes 24 real minutes at normal speed.

<div class="gallery">
{% include figure.html src="start.jpg" alt="Morning light in the Third Person level." caption="The starting hour." %}
{% include figure.html src="skipped.jpg" alt="The same level after skipping three hours." caption="Three game hours later." %}
</div>

Press <kbd>Y</kbd>. The blend takes five **game minutes**. When the rain
arrives, walk under a solid roof and look back out.

{% include figure.html src="rain.jpg" size="wide" alt="Rain falling around the character in the Third Person level." caption="The rain preset running in the template." %}

Open the console with the backtick key, type `TWS.Panel` and press
<kbd>Enter</kbd>. Check the weather, temperature and ground readings.

{% include figure.html src="panel.jpg" size="wide" alt="Live clock, weather and ground readings in the template level." caption="Use TWS.Panel again to close the panel." %}

## Next

- Ground wetness changes even when the floor looks dry. [Connect the ground function](how-to.md#make-your-materials-wet-and-snowy)
  to show wet surfaces, puddles and snow.
- [Check whether rain reaches a campfire](how-to.md#read-the-weather-in-gameplay).
- [Make a calendar and set the seasons](how-to.md#make-your-own-calendar-and-seasons).
- For duplicate lighting or missing rain, see [Troubleshooting](troubleshooting.md).
