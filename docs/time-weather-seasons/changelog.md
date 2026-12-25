---
layout: guide
title: "Changelog · Time, Weather & Seasons System"
nav: Changelog
order: 8
permalink: /docs/time-weather-seasons/changelog/
description: "The versions of Time, Weather & Seasons System and what each one changed."
---

# Changelog

[Update the plugin](install.md#update-it)

## 1.1.1

- Linux is no longer supported. The plugin runs on Windows and Mac.
- C++ projects can include `TWSDemoGameMode.h` from the `TimeWeatherSeasonsDemo` module, the town’s game mode.
- The **Documentation** link in the Plugins window opens the online guide.
- Features and content are the same as in 1.1.0. Existing projects and saves need no changes.

## 1.1

- **Get Forecast** previews up to 24 future periods without changing the weather.
- A timed override hands control back to the forecast. Replacing a
  transition midway blends from the visible conditions.
- **Skip To Sunrise** finds the next dawn even when a season changes overnight.
- Clock changes preserve time remaining on duration waits. Replicated
  resets update the client clock.
- Weather zones work in packaged maps. Rain and wind fade as you take shelter
  and rain on the roof takes over.
- Town artwork follows asset references when you package your game.
- The village adds a shelter exercise, a live forecast, storm and winter
  controls and saved character wetness.

## 1.0

The original build includes the calendar, seasonal forecasts, stylized
sky, weather zones, ground and foliage materials, exposure and lighting
components, save state and multiplayer replication.
