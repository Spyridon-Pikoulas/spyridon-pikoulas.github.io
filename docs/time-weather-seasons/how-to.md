---
layout: guide
title: "How-tos · Time, Weather & Seasons System"
nav: How-tos
order: 4
permalink: /docs/time-weather-seasons/how-to/
description: "Common tasks with Time, Weather & Seasons System: reading the weather in gameplay, events at an hour, sleeping to morning, your own weathers, calendar and seasons, wet and snowy materials, lamps, zones, saving, multiplayer and the sky's look."
---

# How-tos

Start from **Get Time Weather Seasons** in a Blueprint that belongs to
your world. In C++ use `UTWSSubsystem::Get(this)`.

## Read the weather in gameplay

Get the subsystem and ask it. The ones gameplay asks most:

| Node | Gives |
|---|---|
| **Is Dark** | True when the light level drops below 0.2. A storm can trigger it during the day. |
| **Is Sheltered** (Location) | Checks WorldStatic and WorldDynamic collision up to 50 m above the point and zones that stop precipitation. |
| **Get Rain At**, **Get Snowfall At** (Location) | How hard it falls there, 0 under shelter. |
| **Get Temperature At** (Location) | Degrees Celsius from the season, hour, weather, height and any zone. |
| **Get Wetness**, **Get Puddles**, **Get Snow Cover** | World values from 0 to 1. Check shelter separately for a particular spot. |
| **Get Wind Direction**, **Get Wind Speed** | Where the wind blows to, and metres a second. |
| **Get Weather**, **Get Weather Mix** | The weather asset, and what it amounts to now while one blends into the next. |
| **Get Date**, **Get Time Of Day**, **Get Season** | The calendar. |

For example, a campfire that goes out in the rain: on a timer, **Get Rain At** its location, and if
it's over `0.3`, put the fire out.

```cpp
#include "TWSSubsystem.h"

if (const UTWSSubsystem* Weather = UTWSSubsystem::Get(this))
{
    if (Weather->GetRainAt(GetActorLocation()) > 0.3f)
    {
        PutOut();
    }
}
```

For character wetness and cold, add [Weather Exposure](#give-a-character-its-own-wet-and-cold).

## Do something at an hour

**Bind** to the subsystem's events in **BeginPlay**: **On Hour** (the hour and date), **On
Sunrise**, **On Sunset**, **On New Day**, **On New Month**, **On New Year**, **On Season
Changed**, **On Weather Changed** and **On Lightning** (where it struck). Use the server to count elapsed
hours or award items. Clients may see just the final state after a skip.

To wait for one moment instead, use the latent nodes: **Wait Until Time** (Hour, Minute), **Wait
Until Sunrise**, **Wait Until Sunset** and **Wait Game Hours**. **Reached** fires when the clock
gets there, by running or by a skip; **Cancel** stops it.

For a shop open from 8 am to 7 pm, make a **Refresh Shop** event.
Read **Get Time Of Day** and open the shutters if the result is at least
`8` and less than `19`. Call it on **BeginPlay** and bind it through
**On Hour** and **On Time Set** so a midday load opens the shop too.

## Sleep until morning

Call **Skip To Sunrise** on the server when the player uses a bed. The
clock advances through the intervening hours, so a forecast can bring
snow overnight. The wake-up time follows the new day’s season.

```cpp
if (UTWSSubsystem* Clock = UTWSSubsystem::Get(this))
{
    Clock->SkipToSunrise();
}
```

For a fixed wake-up time use **Skip To** with `6` for six in the morning.
For an eight-hour rest use **Skip Hours** with `8`. **Set Time Of Day**
jumps straight to a time without advancing the simulation.

## Set the weather, or let the forecast decide

To put a forecast on a notice board, call **Get Forecast** with **Count**
set to `3`. Loop over the array and break each **TWS Forecast Entry**.
Display **Start**, the weather asset’s **Display Name** and **Duration
Hours**. Use **Wind Yaw** to rotate an arrow. Show the current conditions
separately with **Get Weather Mix**.

- Repeated calls leave the forecast unchanged. Two periods in a row can
  both be rain.
- For a two-hour storm call **Set Weather** with **Weather** =
  `DA_TWS_Storm`, **Blend Minutes** = `20` and **Hold Hours** = `2`.
  The forecast resumes after the hold.
- **Hold Hours** = `0` keeps the override indefinitely. **Get Forecast**
  then returns an empty list. Call **Set Forecast** with **On** checked
  to resume.

```cpp
#include "TWSSubsystem.h"
#include "TWSWeather.h"

if (UTWSSubsystem* Clock = UTWSSubsystem::Get(this))
{
    if (UTWSWeather* Storm = LoadObject<UTWSWeather>(nullptr,
        TEXT("/TimeWeatherSeasons/Weathers/DA_TWS_Storm.DA_TWS_Storm")))
    {
        Clock->SetWeather(Storm, 20.f, 2.f);
    }
}
```

For a packaged game, reference the storm asset in a cooked profile or
another asset your game loads.

## Make your own weather

1. In **Plugins > Time, Weather & Seasons System > Weathers**, duplicate the weather nearest to
   yours, such as `DA_TWS_Rain`, into your own content.
2. Open it and set its **Clouds**, **Rain**, **Snow**, **Wind**, **Fog**, **Lightning** (strikes
   per game hour), **Temperature** (degrees added to the season's) and **Darkness** (how much it
   dims the day: at `1` the sun casts no shadow).
3. Add it to a season's **Forecast** in your profile, or set it with **Set Weather**.

`TWS.Weather` in the console finds it by its asset name, with or without `DA_TWS_`.

## Make your own calendar and seasons

The calendar, the seasons, how long a day lasts and how fast the ground wets and dries are a
**profile**.

1. Duplicate `DA_TWS_Profile` (at the plugin content's top) into your own content and open it.
2. Under **Calendar**, name your **Months** and their days, your **Week Days** and the **First
   Year**. Under **Seasons**, each has its start date, sunrise and sunset, noon sun height,
   temperatures, forecast and tints.
3. Under **Day**, set **Daytime Minutes** and **Nighttime Minutes**: real minutes from sunrise to
   sunset and back at time scale 1. Under **Start**, the date, hour and weather a new game begins
   with.
4. Select your level's **Time Weather Sky** and set its **Profile** to yours. For every level at
   once, set **Default Profile** in **Project Settings > Plugins > Time Weather Seasons** instead.

A season blends in from the one before over the profile's **Season Blend Days**.

## Make your materials wet and snowy

Two material functions take your materials into the weather:

- **MF_TWS_Ground**: takes your **Base Color**, **Roughness** and **Specular** and gives them back
  wet, puddled and snowed as the ground is, dry under a roof, with a **Normal** of rain's rings on
  the puddles. Its **Ground** input says how much the surface is ground: `1` for a street (puddles
  form over `0.7`), about `0.4` for grass, `0` for walls, roofs and leaves, which still wet and
  take snow on their up-facing sides.
- **MF_TWS_Foliage**: turns a **Base Color** toward the season's foliage tint, each tree a little
  its own way. **Turn** is how far: `1` for leaves, less for grass.

1. Open your material, right-click the graph and search `MF_TWS_Ground`.
2. Plug your base colour, roughness and specular into it, and its outputs into the material's
   pins.
3. Save. Rain now darkens and puddles it; snow settles on it in the cold.

## Light lamps at dusk

Add a **Light Switch** component to the lamp's Blueprint. With **When** at `Dark`, it shows the
actor's light components when it gets dark (at dusk, or under a black storm) and hides them at
day; each lamp waits up to **Max Delay** seconds, so a street lights one lamp at a time. With
`Hours`, it's on from **On Hour** to **Off Hour**. **On Switched** is for the rest: an emissive
window, a flame.

## Give a character its own wet and cold

Add a **Weather Exposure** component to it. It reads, where the actor stands, whether it's
**Sheltered**, how **Wet** it is (soaked through after **Soak Seconds** of full rain, dry after
**Dry Seconds** out of it), the **Temperature**, and whether it's **Cold** (under **Cold
Below**). **On Shelter Changed**, **On Wet Changed** and **On Cold Changed** fire as each turns;
**Set Wetness** is a fire's or a towel's.

## Give a place its own weather

Place a **Time Weather Zone** volume over it. Its **Weather** replaces the world's inside it (none
keeps the world's), **Stops Rain And Snow** keeps a cave dry, and **Temperature Offset** makes a
peak colder. Readings inside it and the sky seen from it take the zone's; where zones overlap, the
higher **Priority** wins.

## Drip water off an eave

Place a **Time Weather Drip Line** just under a roof's edge, its forward along the edge, and set
its **Length**. While it rains, water drips from it to whatever is under each drip, and thins out
as the roof dries.

## Save the time and weather

Call **Get State** on the server when saving. Keep the returned **TWS
State** in your own save object. After loading, call **Apply State** in
the new world using the same profile. This restores the clock, forecast,
weather transition, wind and ground values. Save individual characters’
exposure separately if your game tracks it.

To check the result, save during a shower and note the first **Get
Forecast** entry and the puddle reading. Skip several hours, load and
compare them with the saved values.

If your save framework captures **SaveGame** properties, the state actor
already marks its state for saving. Configure a custom **State Class**
under **Project Settings > Plugins > Time Weather Seasons** if it needs
your save component.

## Play it in multiplayer

The server changes time and weather. Have an owning player controller
request a change through a **Run on Server** event. Check permission on
the server before applying it.

Clients advance the clock between snapshots. Rebuild displays from the
current state on join, skip or load. Multiple weather changes can arrive
as one update and lightning events can be missed. Run rewards, crop
growth and other persistent changes on the server.

## Keep your own lights and fog

Leave your **Directional Light**, **Sky Light** or **Exponential Height Fog** in the level and name
it in the sky's **Keep the Level's** section. The sky then drives that one (its direction, colour
and intensity) and turns its own off. Untick the sky's **Drive Exposure** to let your own post
process decide the exposure; a post process volume set unbound at a priority over `-1` overrides
it anyway.

## Change the sky's look

The sky's colours, light and exposure at each height of the sun are a **look**. Duplicate
`DA_TWS_Look` (in **Sky**), set the sky's **Look** to it, and change its **Night**, **Twilight**,
**Golden** and **Day** phases, the overcast colours, fog, moon and stars, and the clouds' scale and
speed. The viewport shows each change at the sky's **Preview Hour**.

## Key the time of day in Sequencer

Add **Time Weather Sky** to a Level Sequence and key **Preview Hour**. Scrub the
sequence to see the light change. In play, this track sets the clock.

**Preview Day** and **Preview Weather** only affect the editor preview. To change
the calendar or weather during play, call **Set Date**, **Set Season** or **Set Weather**
on the server.

## Run it lighter on low-end machines

It follows the engine's scalability with nothing to set: at **Low** material quality the clouds
take one cheaper layer, and at **Medium** effects quality the sky draws 60% of its rain, snow and
splashes, at **Low** 35%. For a fixed lighter sky, lower the sky's **Rain Drops**, **Snow Flakes**
and **Splashes** under **Cost**, or raise **Sun Step** so the sun's shadows update less often.
