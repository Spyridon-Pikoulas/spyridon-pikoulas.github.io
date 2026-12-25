---
layout: guide
title: "Reference · Time, Weather & Seasons System"
nav: Reference
order: 6
permalink: /docs/time-weather-seasons/reference/
description: "Every Blueprint node, event, struct, asset field, actor and component setting, project setting and console command of Time, Weather & Seasons System."
---

# Reference

Every node, setting and command, by where you find it. C++ names are the Blueprint names without
spaces, on `UTWSSubsystem` (`TWSSubsystem.h`) unless said.

## The subsystem's nodes

**Get Time Weather Seasons** (`UTWSSubsystem::Get(WorldContext)`) gives the subsystem from
anywhere in a world. Changes are the server's: on a client they do nothing.

### Time

| Node | Gives |
|---|---|
| **Get Date** | The date and time as a [Date](#date). |
| **Get Time Of Day** | Hours since midnight, 0 to 24. |
| **Get Seconds** | Game seconds since the calendar's first midnight. |
| **Get Month Name**, **Get Week Day Name**, **Get Season Name** | The profile's names for today. |
| **Get Season** | The season's index in the profile, from 0. |
| **Is Daytime** | Between sunrise and sunset. |
| **Get Sun Times** | Today's sunrise and sunset, in hours. |
| **Get Sun Direction**, **Get Moon Direction** | Unit vectors toward each. |
| **Get Moon Phase** | 0 new, 0.5 full. |
| **Get Time Scale**, **Is Paused** | The clock's pace and whether it's stopped. |

### Weather and what gameplay reads

| Node | Gives |
|---|---|
| **Get Weather** | The weather asset now, or the one being blended to. |
| **Get Weather Mix** | What the weather amounts to now, a [Weather Mix](#weather-mix). |
| **Get Weather Mix At** (Location) | The same at a place: a zone's there. |
| **Get Hours To Next Change** | Game hours until the next pick. Negative if the forecast is disabled. |
| **Get Forecast** (Count) | Up to 24 [upcoming periods](#forecast-entry), starting with the next pick. Defaults to three. Returns an empty array while automatic forecasting is off. |
| **Get Ground** | World wetness, puddles and snow as [Ground](#ground). Check local shelter separately. |
| **Get Wetness**, **Get Puddles**, **Get Snow Cover** | Each of those, 0 to 1. |
| **Get Temperature At** (Location) | Degrees Celsius: season, hour, weather, height and any zone. |
| **Is Sheltered** (Location) | Checks for WorldStatic or WorldDynamic collision up to 50 m overhead, or a zone that stops precipitation. |
| **Get Rain At**, **Get Snowfall At** (Location) | Falling there, 0 under shelter. |
| **Get Wind Direction** | Where the wind blows to, a unit vector. |
| **Get Wind Speed** | Metres a second. |
| **Get Visibility** | Metres one can see through fog, rain and snow. |
| **Get Light Level** | 0 dark to 1 full daylight: sun, moon and how much the weather dims them. |
| **Is Dark** | Light level under 0.2. |

### Changes

| Node | Does |
|---|---|
| **Set Time Of Day** (Hours) | Sets the clock to that hour of today. |
| **Set Date** (Year, Month, Day) | Sets the date, keeping the time of day. |
| **Set Season** (Season) | To the season's first day this year, keeping the time of day. |
| **Skip To Sunrise** | Advances to the next sunrise, including across a season change. |
| **Skip To** (Hours) | Runs on to the next time the clock reads that hour, through every hour between. |
| **Skip Hours** (Hours) | Runs on that many hours, the same way. |
| **Set Time Scale** (Scale) | Times the profile's pace; 0 stops it. |
| **Set Paused** (Paused) | Stops or starts the clock. |
| **Set Weather** (Weather, Blend Minutes, Hold Hours) | Blends to the weather over game minutes; held for Hold Hours, then the forecast goes on. `0` holds it and turns the forecast off. |
| **Set Forecast** (On) | Lets the forecast pick, or not. |
| **Set Ground** (Ground) | Sets wetness, puddles and snow. |

### Saving

| Node | Does |
|---|---|
| **Get State** | The whole state as a [State](#state). |
| **Apply State** (State) | Puts a state back, firing the events for what it changes. |
| **Get Profile** | The world's profile. |
| **Get State Actor** | The actor that holds, saves and replicates the state. |

### Events

Bind on the subsystem. Use the server for gameplay decisions. A client
can receive a single update covering several changes, and a lightning
notification can be missed.

| Event | Gives |
|---|---|
| **On Minute** | The date; once a frame the minute changes, once for a skip. |
| **On Hour** | The hour and the date. |
| **On Sunrise**, **On Sunset** | The date. |
| **On New Day**, **On New Month**, **On New Year** | The date. |
| **On Season Changed** | The season's index and the date. |
| **On Weather Changed** | The new weather and the one before. |
| **On Lightning** | Where it struck. |
| **On Time Set** | The date: the clock was set rather than run (a set time, a load, a client brought back). |

### Waits

Latent nodes, each with **Reached** (the date) and **Cancel**. They fire as the clock passes their
time, by running or by a skip, in order with the events.

| Node | Fires |
|---|---|
| **Wait Until Time** (Hour, Minute) | The next time the clock reads it. |
| **Wait Until Sunrise**, **Wait Until Sunset** | At the next one. |
| **Wait Game Hours** (Hours) | That many game hours on. |

## Structs

### Date

**Year**; **Month** and **Day**, from 1; **Day Of Year**, from 1; **Week Day** and **Season**, from
0; **Hour**, **Minute**; **Time Of Day**, hours 0 to 24; **Day Number**, days since the calendar's
first, from 0.

### Weather Mix

Each 0 to 1 but where said: **Clouds**, **Rain**, **Snow**, **Wind**, **Fog**, **Lightning**
(strikes per game hour), **Temperature** (degrees added), **Darkness**.

### Forecast Entry

**Start** is a game date and time. **Weather** is the preset that starts
then. **Duration Hours** is its scheduled length and **Wind Yaw** gives
the direction the wind blows towards in degrees. Consecutive entries
can use the same preset.

### Ground

**Wetness**, **Puddles** and **Snow**, each 0 to 1.

### State

**Seconds** (the clock), **Time Scale**, **Paused**, **Weather**, **Previous Weather**, **Blend
Start**, **Blend From**, **Interrupted Blend** and **Blend Seconds**, **Forecast** (on or off), **Next Change**, **Changes** and **Seed**
(the forecast's), **Wind Yaw**, **Ground**, **Started**. Every one is `SaveGame`.

## Time Weather Sky

| Setting | What it does |
|---|---|
| **Profile** | The level's calendar, seasons and start. None: the project settings' default. |
| **Look** | The sky's colours, light and exposure, a [Sky Look](#sky-look). |
| **Drive Exposure** | Sets the camera's exposure and white balance from the look; off, the level's post process decides. |
| **Preview Hour**, **Preview Day**, **Preview Weather** | All three affect the editor preview. Only **Preview Hour** changes the running clock in play. |
| **Level Sun**, **Level Sky Light**, **Level Fog** | The level's own, kept and driven; the sky's own are then off. |
| **Sun Step** | Degrees the sun turns before its light and shadows follow. |
| **Rain Drops**, **Snow Flakes**, **Splashes** | How many, at High effects quality and up; Medium draws 60%, Low 35%. |
| **Shelter Area** | Metres across the roofs are found in around the camera. |
| **Shelter Refresh** | Metres the camera moves before they're found again. |
| **Rain Sound**, **Roof Sound**, **Wind Sound**, **Day Sound**, **Night Sound**, **Thunder Sounds**, **Volume** | Its sounds. |

## Profile

| Section | Fields |
|---|---|
| **Calendar** | **Months** (each a name and its days), **Week Days**, **First Year**, **Moon Days** (new moon to new moon). |
| **Seasons** | In the order of their start dates; the last runs on into the next year. Each: **Name**, **Start Month**, **Start Day**, **Sunrise**, **Sunset** (hours), **Noon Sun Height** (degrees), **Night Low** and **Day High** (degrees Celsius), **Forecast** (each a **Weather**, its **Weight** and **Min Hours** to **Max Hours**), **Foliage Tint**, **Ground Tint** and **Light Tint**. **Season Blend Days**: days a season blends in over. |
| **Day** | **Daytime Minutes** and **Nighttime Minutes** (real minutes at time scale 1), **Sunrise Yaw**. |
| **Start** | **Start Year**, **Start Month**, **Start Day**, **Start Hour**, **Start Weather** (none: the forecast's pick), **Forecast**. |
| **Weather** | **Weather Blend Minutes** (a forecast change's blend), **Max Wind Speed** (m/s at Wind 1). |
| **Ground** | **Wet Per Hour**, **Dry Per Hour**, **Puddles Per Hour**, **Puddles Dry Per Hour**, **Snow Per Hour**, **Melt Per Degree Hour**, **Snow Settles Below** (degrees). |
| **Temperature** | **Sea Level Z** (cm) and **Degrees Per Kilometre** above it. |

`DA_TWS_Profile`: the Gregorian months and weekdays, spring from 20 March, summer from 21 June,
autumn from 22 September and winter from 21 December; 16 minutes of daylight and 8 of night;
starting on 1 April at 9:00.

## Weather

**Display Name**, **Clouds**, **Rain**, **Snow**, **Wind**, **Fog** (each 0 to 1), **Lightning**
(strikes per game hour), **Temperature** (degrees added to the season's), **Darkness** (0 to 1:
at 1 the sun casts no shadow and the cloud hangs lower and darker).

The plugin's: `DA_TWS_Clear`, `DA_TWS_Cloudy`, `DA_TWS_Rain`, `DA_TWS_Storm`, `DA_TWS_Snow`,
`DA_TWS_Fog` and `DA_TWS_Windy`.

## Sky Look

| Section | Fields |
|---|---|
| **Phases** | **Night**, **Twilight**, **Golden** and **Day**, each with **Zenith**, **Horizon**, **Sun Glow**, **Cloud Lit**, **Cloud Shade**, **Sky Brightness**, **Sun Color**, **Sun Lux**, **Sky Light Intensity**, **Fog**, **Exposure** (EV100) and **White Balance** (kelvin). The sky blends between them as the sun climbs. |
| **Weather** | **Overcast Sky** and **Overcast Cloud** (what full cloud turns toward), **Fog Clear** and **Fog Full** (height fog density), **Lightning Color**. |
| **Night** | **Moon Color**, **Moon Lux**, **Star Brightness**. |
| **Sky** | **Sun Size**, **Moon Size** (degrees), **Cloud Scale**, **Cloud Speed**. |
| **Exposure** | **Exposure Range** (stops either way), **Overcast Exposure** (stops a grey day is lifted), **Darkness Exposure** (stops a storm takes off). |

## Actors and components

| Name | Settings |
|---|---|
| **Time Weather Zone** (volume) | **Weather** (none keeps the world's), **Stops Rain And Snow**, **Temperature Offset**, **Priority**. |
| **Time Weather Drip Line** | **Length** (cm along its forward), **Spacing** (cm between drips). |
| **Light Switch** (component) | **When** (`Dark` or `Hours`), **On Hour**, **Off Hour**, **Max Delay** (s), **Switch Lights**; **On Switched** (on), **Is On**. |
| **Weather Exposure** (component) | **Soak Seconds**, **Dry Seconds**, **Cold Below**, **Offset**; reads **Sheltered**, **Wetness**, **Wet**, **Temperature**, **Cold**; **On Shelter Changed**, **On Wet Changed**, **On Cold Changed**; **Set Wetness**. |

## Material functions

| Function | In | Out |
|---|---|---|
| `MF_TWS_Ground` | **Base Color**, **Roughness**, **Ground** (0 to 1, default 1), **Specular** (default 0.5) | **Base Color**, **Roughness**, **Normal**, **Specular** |
| `MF_TWS_Foliage` | **Base Color**, **Turn** (0 to 1, default 1) | **Base Color** |

## Settings

**Project Settings > Plugins > Time Weather Seasons**:

| Setting | Default | What it does |
|---|---|---|
| **Default Profile** | `DA_TWS_Profile` | The profile of a level whose sky names none, or that has no sky. |
| **State Class** | `TWSStateActor` | The actor that holds, saves and replicates the state; a Blueprint child can carry a save system's component. |
| **Snapshot Seconds** | 5 | Real seconds between the server's snapshots to clients; a change goes at once. |
| **Snap Game Minutes** | 10 | How far off a client's clock may be before it is set rather than eased. |
| **Lightning Min Metres**, **Lightning Max Metres** | 250, 1500 | How far from a player lightning strikes. |

## Console commands

On the server or in a standalone game.

```console
TWS.Panel                 shows or hides every reading
TWS.Time 18:30            sets the time of day
TWS.Skip 8                runs the clock on 8 hours
TWS.Skip 6:00             runs it on to the next 6:00
TWS.Weather Rain 10 2     the Rain weather over 10 game minutes, held 2 hours (0: held for good)
TWS.Forecast 1            lets the forecast pick again; 0 holds the weather
TWS.Season 2              the third season's first day
TWS.Scale 10              the clock ten times as fast
TWS.Pause                 stops or starts the clock
TWS.Ground 1 0.5 0        sets wetness, puddles and snow
```
