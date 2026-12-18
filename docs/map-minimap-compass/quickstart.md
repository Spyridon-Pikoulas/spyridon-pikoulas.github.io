---
layout: guide
title: "Quickstart · World Map, Minimap & Compass System"
nav: Quickstart
order: 3
permalink: /docs/map-minimap-compass/quickstart/
description: "Capture the Third Person arena in Unreal Engine, mark a lookout, reveal a named area and follow a route using the world map, minimap and compass."
---

# Map your first level

Open `Lvl_ThirdPerson` in the Third Person template with [the plugin enabled](install.md).
You'll give the player a destination on one side of the arena and a place to discover on the other.
You can do this entirely in **Place Actors** and **Details**.

{% include figure.html src="map.jpg" size="wide" alt="The player at North Steps is tracking the Lookout across the arena. A flag marks a separate point." caption="The finished map. The Lookout stays visible through fog, the North Steps appear on discovery, and the player places the flag." %}

Using another level? Keep the three actors and change their positions and sizes to fit your world.
Unreal measures these distances in centimetres. The top of the map is **+X** and the right edge is **+Y**.

## 1. Place a Map Region

The region defines the bounds of the picture. The player must be inside the box for this map to appear.

1. Open **Window > Place Actors**, search for `Map`, and drag **Map Region** into the level.

    {% include figure.html src="place.png" alt="The Place Actors panel searched for Map, listing Map Area, Map Marker and Map Region." caption="The plugin's three actors in **Place Actors**." %}

2. Give the region these values in **Details**.

    | Field | Value |
    |---|---|
    | Location | `0`, `0`, `0` |
    | Box Extent (under **Shape**) | `2000`, `2000`, `500` |
    | Id | `Arena` |
    | Title | `The Arena` |
    | Reveal Radius (under **Discovery**) | `800` |

    **Box Extent** is half the size along each axis. These values cover a 40 × 40 m floor.
    The capture starts 5 m above the origin. As you move, you uncover the map within 8 m.

## 2. Capture its map

1. Click **Capture Map** at the top of the region's **Map** settings. It takes a few seconds.

    {% include figure.html src="region.png" alt="The Map Region's Details: Location 0, 0, 0, Box Extent 2000, 2000, 500, then the Map settings with the Capture Map button, Id Arena, Title The Arena, Source Captured, Style Atlas and Resolution 2048." caption="The region's **Details**: its box, and **Capture Map** over its settings." %}

2. Save the level (<kbd>Ctrl</kbd>+<kbd>S</kbd>).

Look under **Captured > Image** for `T_Map_Arena`, saved in
`ThirdPerson/Lvl_ThirdPerson_Map`. For a quick preview, press **Play**, open the map
with <kbd>M</kbd> and enter `Map.Reveal` in the console. Stop Play before adding the next two actors.

If the view cuts through a roof or wall, raise the top of the box and capture again.
To use the lighting from the level, change **Style** from **Atlas** to **Photo** and recapture.

## 3. Mark the Lookout

1. From **Place Actors**, drag a **Map Marker** onto the block in the north-west corner, and set
   its **Location** to `1650`, `-1500`, `200`: the block's top.
2. Select the **Marker** component and fill in these fields.

    | Field | Value |
    |---|---|
    | Icon | `T_Icon_Tower` |
    | Label | `Lookout` |
    | Category | `Places` |
    | On Screen | ticked, under **Show** |
    | Show Through Fog | ticked, under **Show** |

    {% include figure.html src="marker.png" alt="The Map Marker's Details: Location 1650, -1500, 200, Icon T_Icon_Tower, Label Lookout, Category Places, Show Through Fog and On Screen enabled." caption="The marker, shown on the maps, the compass and the screen." %}

**Show Through Fog** keeps the tower selectable across the arena before you've explored its corner.
**On Screen** also draws it over the block in the game view.

The plugin includes fourteen icons. For your own icon, use a white shape on a transparent background.

## 4. Name the North Steps

The marker gives the player a target. A **Map Area** announces a place when they enter it.

1. Drag **Map Area** into the north-east corner. Enter these values in **Details**.

    | Field | Value |
    |---|---|
    | Location | `1500`, `1500`, `200` |
    | Box Extent (under **Shape**) | `500`, `500`, `300` |
    | Id | `NorthSteps` |
    | Display Name | `North Steps` |

    {% include figure.html src="area.png" alt="The Map Area's Details: Location 1500, 1500, 200, Box Extent 500, 500, 300, Id NorthSteps, Display Name North Steps, and Reveal Whole Area and Name on Map ticked." caption="The area: its whole box is revealed when it is found." %}

2. Save the level.

## 5. Follow the route

1. Press **Play**. Turn the camera and watch the minimap rotate with it.
2. Walk up the steps in the north-east corner. When **North Steps** appears, face west.
   The tower icon should be about 30 m away, both on the compass and over the opposite block.

    {% include figure.html src="toast.jpg" size="wide" alt="The game: the compass bar at the top with the Lookout's tower icon and its distance, the North Steps toast under it, the minimap at the top right, and the Lookout's marker over its block." caption="The compass, the minimap, the Lookout on screen, and the area discovered." %}

    {% include figure.html src="compass.jpg" size="wide" alt="The compass bar up close: SW, W and NW along it, the Lookout's tower icon at W with 30 m under it, and the notch at the top marking where the camera faces." caption="The compass bar up close: the Lookout to the west, 30 m away." %}

3. Press <kbd>M</kbd> or **Menu** on a gamepad and zoom out until you see the whole arena.
   The steps are visible. Unexplored ground is still blank. If the tower is missing,
   check **Show Through Fog** on the marker and **Places** in the legend.
4. Select **Lookout** to track it. A dashed line runs from your arrow to the tower. **Direct bearing** means the line points straight there. [Add navigation](troubleshooting.md#the-route-is-a-straight-line) for a route around obstacles.
5. Right-click a separate spot and choose **Flag**. Close the map with <kbd>M</kbd>
   or <kbd>Esc</kbd> and follow the compass towards the tower.

On a gamepad, move the cursor with the left stick, pan with the right and zoom with the triggers.
Use **A** to select, **X** to place a pin and **B** to close.

## Inspect the result

Press the apostrophe key to open the Gameplay Debugger. The **Map** category shows the
current region, discovery, pins and tracked destination. Enter `Map.Reveal` in the console
to compare the explored view with the full map.

{% include figure.html src="debugger.jpg" alt="The Gameplay Debugger shows 100% of the Arena revealed, North Steps discovered and the flag tracked." caption="Here the player selected the flag before entering `Map.Reveal`." %}

If something doesn't happen as written, **Tools > Check Map Setup** lists what the level is
missing, and [Troubleshooting](troubleshooting.md) has each step's usual cause.

## Next

- [Point the player at a quest's goal](how-to.md#point-the-player-at-a-quests-goal).
- [Save the map with your game](how-to.md#save-the-map-with-your-game).
- [Concepts](concepts.md): regions, floors, areas, markers and each player's map.
