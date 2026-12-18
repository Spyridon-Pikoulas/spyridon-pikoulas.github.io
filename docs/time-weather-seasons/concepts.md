---
layout: guide
title: "Concepts · Time, Weather & Seasons System"
nav: Concepts
order: 5
permalink: /docs/time-weather-seasons/concepts/
description: "How the clock, sky, forecast and saved state interact, including the difference between setting a time and skipping ahead."
---

# How the world changes

Open the market at eight. If the player sleeps until ten, the shop
should be open. If the player loads a save at ten, it should still be
open. The clock reaches the same time by two different routes.

## The clock

| Action | What happens along the way | Example |
|---|---|---|
| **Skip Hours**, **Skip To**, **Skip To Sunrise** | Advances through the intervening hours, changes the ground and forecast, and runs scheduled events. | Sleep until morning. |
| **Set Time Of Day**, **Set Date**, **Set Season** | Jumps to the new time and fires **On Time Set**. | Start a scene at sunset. |
| **Apply State** | Restores an earlier snapshot. | Load yesterday’s game. |

Use [time events](how-to.md#do-something-at-an-hour) for opening hours.
Calculate a shop’s current state when it first appears and whenever the
clock jumps. That also handles joining another player halfway through
the day.

## The subsystem and the sky

**Get Time Weather Seasons** gives you the subsystem for the current
world. It keeps time and answers gameplay queries even in a level
without a sky. The **Time Weather Sky** actor draws the sun, moon,
clouds and precipitation. It also controls light, fog and sound.

The server creates a state actor that holds what changes as you play.
It replicates the current state to clients.

## The profile

Duplicate `DA_TWS_Profile` to change the calendar, weekdays, length of
daylight and night, start date or weather. The sky can select a profile
for a particular level. Worlds without a sky use **Default Profile**.

Seasons run from one start date to the next. Each has a sunrise, sunset,
temperature range, sunlight and foliage tints and a list of possible
weather. **Season Blend Days** controls how gradually the scene changes.

## Weather, blends and the forecast

**Get Weather** identifies the destination preset. **Get Weather Mix**
tells you how hard it’s raining or how thick the fog is right now. During
a transition those answers can differ.

**Get Forecast** previews upcoming periods using the same seed as the
clock. The preview leaves the clock and its next choices alone. A preset
can appear twice in succession. A [manual override](how-to.md#set-the-weather-or-let-the-forecast-decide)
can change the sequence.

## The ground

**Get Ground** gives three world values from zero to one. Wetness rises
in rain. Puddles build more slowly and can last after the rain stops.
Snow settles in cold weather and melts as temperatures rise.

The sky sends these values to `MPC_TWS`. [Connect the material functions](how-to.md#make-your-materials-wet-and-snowy)
to show their effects on surfaces. A character’s wetness belongs to its
**Weather Exposure** component and can differ from the ground reading.

## Shelter

**Is Sheltered** tests collision up to 50 metres above a point. Rain and
snow queries also respect zones that block precipitation. The sky uses
a separate view from above the camera to stop visible drops under roofs.
These two checks explain why [missing collision or roof geometry](troubleshooting.md#rain-falls-inside-a-building)
can produce different results.

## What runs where

The server changes time and weather. Each client runs a local clock
between snapshots, corrects small differences gradually and snaps after
large changes. Several transitions can arrive together. Drive lasting
gameplay changes on the server and use client events for local feedback.

## What is saved

**Get State** captures the clock, pace, pause state, weather transition,
forecast, wind and ground. Store this struct in your own save and use
**Apply State** to restore it. Profiles and sky looks remain assets in
your project. [Save and restore an example](how-to.md#save-the-time-and-weather).
