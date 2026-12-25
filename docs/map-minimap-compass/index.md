---
layout: guide
title: "World Map, Minimap & Compass System"
guide: "World Map, Minimap & Compass System"
nav: Overview
order: 1
permalink: /docs/map-minimap-compass/
description: "The guide to World Map, Minimap & Compass System, an Unreal Engine 5.6 to 5.8 plugin: a world map drawn from your level, a minimap, a compass bar, fog of war, pins and routes, in Blueprint, replicated and saved."
---

# World Map, Minimap & Compass System

Capture a map from your own level, give the player a destination and show the way there.
The plugin supplies a **world map, minimap and compass** for Unreal Engine 5.6–5.8.
You can build the first map entirely in the editor and use Blueprint or C++ for game logic.

[Get it on Fab](https://www.fab.com/listings/03dccdb5-8d65-40b5-881f-183102d4e35f) · [Play the Windows demo](https://github.com/heyheythere-games/map-minimap-compass-demo/releases/latest) · [Map your first level](quickstart.md)

{% include figure.html src="demo-map.jpg" size="wide" alt="The valley map with the village, river, waystones, markers and a route to the notice board." caption="The editor captured this atlas from the same valley you can explore in the demo." %}

## What it does

A **Map Region** sets the bounds. **Capture Map** creates the texture. A **Marker** gives the player a destination. As they explore, **Player Map** remembers the ground they've uncovered, the places they've discovered and the pins they've left.

| In your game | Start here |
|---|---|
| A town where a merchant moves between stalls | [Put a marker on an actor](how-to.md#put-a-marker-on-an-actor) |
| A trail to the next objective | [Track a quest goal](how-to.md#point-the-player-at-a-quests-goal) |
| A quest inside a room that hasn't loaded yet (1.5+) | [Guide the player to an unlocked door](how-to.md#find-the-blacksmith) |
| A secret hidden until the player walks near | [Choose a discovery rule](how-to.md#keep-a-place-secret-till-its-found) |
| Multiple floors with separate fog | [Map a cave or an upper floor](how-to.md#map-a-cave-or-an-upper-floor) |
| A World Partition landscape | [Capture in tiles](how-to.md#map-a-big-world) |
| Your own artwork or existing interface | [Use your own map](how-to.md#change-the-maps-look) or [lay out a HUD](how-to.md#lay-out-your-own-screen) |
| Co-op with private discoveries and shared pins | [Set teams](how-to.md#play-with-a-team) and [save progress](how-to.md#save-the-map-with-your-game) |

## The demo

Unzip the free Windows demo and run the executable. If you have the plugin, open
**Plugins > World Map, Minimap & Compass System > Demo > L_Valley** in the
[Content Browser](install.md#enable-it-in-your-project) and press **Play**.

{% include figure.html src="demo-valley.jpg" size="wide" alt="The valley in play with the compass above the village path and a circular minimap at the top right." caption="Follow the highlighted bearing or trace the same route on the minimap." %}

1. **Start at the notice board.** Follow the survey to the Old Mill and Stone Bridge.
   Toggle the arrows with <kbd>T</kbd> and try navigating with just the compass.
   If the map says **Partial route**, the final stretch is a direct bearing. Follow the road
   to the mill or take the ramp inside the cave.
2. **Take a detour.** Press <kbd>M</kbd> to open the map. Right-click a patch of
   ground and place a flag. Select it to change your route. Close the map and press
   <kbd>V</kbd> to return to the survey.
3. **Go underground.** In The Hollow, descend to Crystal Hall on the lower floor. Open the map and
   press <kbd>F</kbd> to browse known floors. <kbd>Home</kbd> returns to your position.

While walking, use <kbd>F5</kbd> to save and <kbd>F9</kbd> to load. On a controller use **X** and **Y**.
The demo restores discoveries, pins, target and survey progress. Your character stays where you are.
**Forget Map** clears the current map. Pressing <kbd>R</kbd> twice restarts the demo and deletes its local save.

Press <kbd>L</kbd> to compare the Parchment and Clean styles, <kbd>G</kbd> for the
illustrated guide and <kbd>I</kbd> for controls. See [world map controls](reference.md#world-map)
for gamepad equivalents.

{% include figure.html src="cartographers.jpg" size="wide" alt="Two hooded cartographers stand on the valley road with a survey prompt, compass and minimap." caption="The demo uses the Third Person mannequin when its mesh and animation are present. In a Blank project, version 1.4 gives each player the included cartographer." %}

## Playing with a friend

In the valley demo, [start a listen server with two players](how-to.md#play-with-a-team).
Both start on the same team. Open the world map and right-click a free
spot east of the notice board. Turn on sharing with the two-person button
(white figures on blue), then choose a flag. Send the host north to Mirror
Lake and the guest across Stone Bridge and south to Riverside Camp.
Open both maps again.

{% include figure.html src="team-maps.jpg" size="wide" alt="The host has uncovered Mirror Lake and the guest has uncovered Riverside Camp. Both maps show the same red flag by the river." caption="Both players see the flag, but each uncovers different ground. The flag in this example has a custom label, “Meet here”." %}

## What's in the zip

| Folder | What it holds |
|---|---|
| `Source/MapCompass` | The plugin itself: regions, areas, markers, the player's map, the widgets, save and multiplayer. |
| `Source/MapCompassEditor` | The editor's part: the region's **Capture Map** button and **Check Map Setup**. |
| `Source/MapCompassDemo` | The demo's game mode, character and screen. Nothing of yours depends on it. |
| `Content/Icons` | Fourteen marker icons: town, waystone, quest, camp, cave, farm, fish, flag and more. |
| `Content/Styles` | The two HUD Styles, **Parchment** and **Clean**. |
| `Content/Trail` | The trail's material. |
| `Content/Demo` | The demo valley, its buildings and its captured maps. |

The plugin uses the engine's Enhanced Input plugin and navigation system. It supports
Windows and Mac.

## Where to go next

[Install](install.md) and follow the [Third Person quickstart](quickstart.md) for a working
example. [Concepts](concepts.md) explains how the parts fit together. Use the
[reference](reference.md) to look up settings and [troubleshooting](troubleshooting.md)
if a map, route or marker isn't where you expect it.

Questions and bug reports are welcome in the listing's comments on Fab, or by email to
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
