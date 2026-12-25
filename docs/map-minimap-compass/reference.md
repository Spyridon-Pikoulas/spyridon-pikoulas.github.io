---
layout: guide
title: "Reference · World Map, Minimap & Compass System"
nav: Reference
order: 7
permalink: /docs/map-minimap-compass/reference/
description: "Every Blueprint node, event and setting of World Map, Minimap & Compass System: regions, areas, markers, pins, the player's map, the widgets, the Map HUD, save, multiplayer and debugging."
---

# Reference

Every Blueprint node, event and setting of World Map, Minimap & Compass System. The
[quickstart](quickstart.md) walks through a first map, and the [how-tos](how-to.md) answer the
common tasks. Distances are in centimetres, as everywhere in Unreal.

## Settings

**Project Settings > Plugins > Map, Minimap & Compass**.

| Setting | Default | What it does |
|---|---|---|
| Show HUD | on | Puts the [Map HUD](#map-hud) on every local player's screen as they get a controller. Turn it off if you lay out your own widgets. |
| HUD Class | the plugin's own | A Widget Blueprint made from **Map HUD**, put up instead. |
| HUD Z Order | 0 | Its place among your other widgets on screen. |
| Map Keys | <kbd>M</kbd>, gamepad **Menu** | Open and close the world map. Empty if your game calls **Show World Map** itself. |
| Show Glints | on | A [glint](#glints) over each thing the player can use, till the game's **Set Glints Shown** says otherwise. |
| Manage Input Mode | on | While the world map is open it takes the mouse and gamepad, shows the cursor and holds the player still; on closing, the game gets its input back. Turn it off if your game sets input modes itself. |
| Style | none | The [HUD Style](#hud-style) every view is drawn in; none for Parchment. |
| Team Colors | teal, orange, purple, green | Each team's colour for its players on each other's maps: the first team 0's, and round again past the last. |
| Show Trail | off | Every Player Map's **Show Trail** to start with: the tracked route also laid along the ground. |
| Trail Look | Arrows | Every Player Map's **Trail Look** to start with. |
| Trail Material | `Trail/M_RouteTrail` | What the [trail](#tracking-and-fast-travel) on the ground is drawn with, a ribbon: U is metres back from the route's end, V runs across. Its **Colour** parameter gets the HUD Style's **Trail**, **Length** the route's metres from the player, **Player** the player's location, **Here** the U the player stands at, **Band** 1 for **Arrows On Band**. |

## Map Region

An actor: **Place Actors > Map Region**. Its box is what the map covers ([regions](concepts.md#regions-what-a-map-covers)).

| Field | Default | What it is |
|---|---|---|
| Id | the actor's name | The name its discovery is saved under. Keep it once players have saved. |
| Title | none | The heading on the world map. |
| Source | Captured | Captured, At Play, Live or Own Image. |
| Style | Atlas | Atlas or Photo. |
| Atlas | | The atlas look, [below](#atlas). |
| Resolution | 2048 | The map's side in pixels; a multiple of 1024 when captured or drawn at play. |
| Detail Levels | 1 | For a [big world](how-to.md#map-a-big-world): the levels **Capture Map** makes, the map itself the first. Each level over it is twice the last's resolution, in tiles of 2048 pixels the views load as they zoom in. Each takes four times the last's disk. |
| Live Interval | 0.5 s | Between a Live map's captures; 0 for every frame. |
| Minimap Reach | 0 | The minimap's **Reach** while the player is here, in cm, kept between its **Min Reach** and **Max Reach**; 0 leaves it as it is. Outside, the minimap's own reach comes back. A cave or a house wants it closer. |
| Fog | Hidden | What the maps show where the player hasn't been: **Off** (all of it), **Dimmed** or **Hidden** (blank paper). |
| Reveal Radius | 0 | How far round a player walking here the map is revealed, in cm; 0 for their Player Map's **Reveal Radius**. A small level or a cave wants less. |
| Fog Cells | 128 | The discovery grid's side: finer reveals rounder edges and saves more. |
| Image | | The texture **Capture Map** made, or your own for **Own Image**: square, over the region's square, north up. |
| Tiles | | The finer levels' tiles **Capture Map** made, with **Detail Levels** over 1: a **Map Tiles** asset, `MapTiles_<Id>`, naming the textures in `<Id>_Tiles`. |

| Node | What it does |
|---|---|
| **Capture Map** | The button in its Details: shoots the region from above and saves the texture as `<Level>_Map/T_Map_<Id>`, and with **Detail Levels** over 1 its tiles beside it. In a World Partition level it loads each part of the level as it shoots it. For **Own Image** it leaves **Image** be and saves the shot as a PNG in `Saved/MapCompass`, to paint over. Editor only, also from editor scripts and Editor Utility Blueprints. |
| **Draw Map** (Style) | Draws the map again at play, in the style given, until play ends. The first draw of a session takes a while. |
| **Capture Map As** (Style, Look) | Captures the map in another style beside the region's own, as `T_Map_<Id>_<Look>` with its tiles, for **Set Map Image**. Editor only. |
| **Set Map Image** (Picture, Picture Tiles) | Shows this picture as the map, over the same square, until play ends, with its tiles if it has them; none brings the region's own back. |
| **Get Map Tiles**, **Get Loaded Tile Count** | The tiles the maps draw from, and how many are loaded now with the memory they hold. |
| **Get Map Texture** | The picture the maps draw. |
| **World To Map**, **Map To World** | Between a place and its map point, 0 to 1 each way: U east (world +Y), V south (world -X). |
| **Encompasses** (Location) | Inside its box. |
| **Get Box**, **Get Region Id** | Its square, and its Id. |

### Atlas

Colours are sRGB; strengths run 0 to 1.

| Field | Default | What it is |
|---|---|---|
| Paper, Ink | cream, brown | The paper and the lines. |
| Shallows, Deeps | | The water's colours at the shore and in the middle. |
| Parchment | 0.5 | How old the paper looks: 0 clean, 1 old parchment gone sepia. |
| Colour | 0.7 | How much of the level's own colour shows through. |
| Hillshade | 0.55 | The ground's relief, lit from the north-west. |
| Contour Interval | 200 | Height between contour lines; 0 for none. |
| Major Contour Every | 5 | Every how many contours one is heavier. |
| Contours | 0.35 | The contour lines' strength. |
| Outlines | 0.8 | Ink round buildings, trees, rocks and water. |
| Shadows | 0.35 | What stands on the ground casts a shadow to the south-east. |
| Cliffs | 0.7 | Rock faces steeper than about 60 degrees: a rock tone, hatching and an inked edge. |
| Underground | off | A cave or cellar: no sun, and what's past its floor drawn as rock. |
| Walkable | 1 | Underground, how plainly the floor a player can walk stands apart from what's blocked: light, inked round its edge, steps across its ramps; rock, pits and what stands in the way dark. The floor is the navmesh's where there is one. 0 draws them alike. |
| Floor Grid | 0 | Underground, a faint grid over the walkable floor this far apart, in cm; 0 for none. |
| Shore Ripples | 3 | Rings drawn out from the shore. |

## Map Area

An actor: **Place Actors > Map Area**. A named place discovered by walking into its box.

| Field | Default | What it is |
|---|---|---|
| Id | the actor's name | Its discovery is saved under it. |
| Display Name | none | Shown by the toast and on the world map. |
| Reveal Whole Area | on | Discovering it reveals its whole box. |
| Name On Map | on | Its name written on the world map once discovered. |
| Name Scale | 1 | Its name's size against the other areas' on the world map, 0.5 to 2: a lake larger, a hamlet smaller. |

**Get Area Id** and **Encompasses** (Location) read it.

## Markers

The **Marker** component goes on any actor (**+ Add > Marker**); the **Map Marker** actor
(**Place Actors > Map Marker**) is one standing alone. Both have:

| Field | Default | What it is |
|---|---|---|
| Icon | none | A white glyph on transparency, drawn on the badge. The plugin's are in `Content/Icons`. |
| Label | none | Its name on the world map, in tooltips and on screen. |
| Description | none | A line more in the world map's tooltip. |
| Category | none | What the legend groups and filters it under. |
| Color | amber | The badge's colour. |
| Scale | 1 | The badge's size everywhere, 0.25 to 4. |
| Priority | 0 | Drawn over lower ones, its label placed first. |
| Save Id | none | A unique, stable key for discovery and tracking. With no ID, saves use the actor and component names. |
| Entrance For | none | Save Id of a destination reached through this marker. An entrance appears on the compass only while guiding the player there. [Workshop example](how-to.md#find-the-blacksmith). |
| Additional Destinations | empty | Other destination IDs reached via this approach. |
| Entrance Locked | off | Excludes the approach when tracking any of its destinations on this machine. A player can still select the door directly if it appears on the world map. |
| Show Through Fog | off | Keeps the world map badge visible over unexplored ground. A Hidden marker must still be discovered. |
| Fast Travel | off | Clicked on the world map, it fires the player's **On Fast Travel**. |
| On World Map, On Minimap, On Compass | on | Which views show it. |
| On Screen | off | Shown over its place in the view, or at the screen's edge. |
| Hold At Minimap Rim | off | Out of the minimap's reach, held at its rim with an arrow. The tracked marker always is. |
| Minimap Range, Compass Range, Screen Range | 0 | The view shows it only this close; 0 for any distance. |
| Animation | None | How it moves on the views, to be seen: **Pulse** (rings spread from it), **Flash**, **Spin** (a dashed ring turns round it) or **Bounce**. |
| Discovery | Known | **Known** is shown from the start; **Unknown** is a ? with no name or icon till the player finds it; **Hidden** isn't shown till then. |
| Discover Radius | 1500 | How near a player comes to find an Unknown or Hidden marker. |

| Node | What it does |
|---|---|
| **Flash Marker** (Seconds) | Flashes it on every view for a while, 3 s by default, on this machine: a quest just updated there. |

## Glints

A small sparkle over something the player can use: a waystone, a chest, a door. The **Glint**
component goes on its actor (**+ Add > Glint**), placed where the sparkle should be; the **Glint**
actor (**Place Actors > Glint**) is one standing alone, attached to what it marks. The
[Glints](#glints-widget) widget draws them, hidden behind walls.

| Field | Default | What it is |
|---|---|---|
| Shown | on | Off while the thing can't be used: the chest emptied, the door locked. |
| Range | 1500 | Seen only this close. |
| Color | gold | The sparkle's colour; its heart is always white. |
| Scale | 1 | Its size, 0.25 to 4. |

## Pins

A **Pin** is a marker that is only data.

| Field | Default | What it is |
|---|---|---|
| Id | given when added | Its name, for **Remove Pin**, **Track Pin** and saves. |
| Location | | Where it is in the world. |
| Label, Icon, Category, Color, Scale, Animation | Category `Pin`, red | As a marker's. |
| Shared | off | A player's pin seen by their team too. |
| On Minimap, On Compass | on | Which views show it; the world map always does. |

A **Pin Kind** is what the world map offers a player who right-clicks: a **Label**, an **Icon**,
a **Color** and a **Category**.

## Map subsystem

The world's map, on every machine: **Get Map Subsystem**, a world subsystem.

| Node | What it does |
|---|---|
| **Find Region** (Location) | The region a place is in: the smallest holding it. |
| **Get Regions** | Every region, the outermost first. |
| **Find Region By Id**, **Find Area By Id** | By Id. |
| **Get Areas**, **Get Markers** | Every area, every marker. |
| **Find Marker By Label** (Text) | The marker labelled so, else the first whose label holds the text; case ignored. |
| **Add Pin** (Pin) | A world pin on this machine's maps; returns its Id. Thousands cost little. |
| **Remove Pin** (Id), **Clear Pins**, **Get Pins** | World pins. |
| **Set Glints Shown** (Show), **Are Glints Shown** | Every [glint](#glints) drawn, or none; **Show Glints** in the settings to begin with. |

| Event | When |
|---|---|
| **On Map Drawn** (Region) | A map was drawn at play, or again by **Draw Map** or `Map.Capture`. |
| **On Pins Changed** | A world pin was added or removed. |

## Player Map

A player's map: a component on their controller, added as they join. **Get Player Map** finds it
from the controller, its pawn or its PlayerState.

| Field | Default | What it is |
|---|---|---|
| Reveal Radius | 3000 | How far round the player the map is revealed as they walk, in cm, where the region has no **Reveal Radius** of its own. |
| Allow Client Load | off | Lets a trusted client restore its own map on the server. Leave off when the server manages saves. |
| Team | 0 | Players of a team see each other's shared pins and pings. Set it on the server. |
| Ping Life | 6 s | How long a ping shows. |
| Max Pins | 64 | The most pins a player may place. |
| Find Route | on | A route on the navmesh to what is tracked, or to the ground under it, standing off the corners it turns; a straight line where none is found. |
| Route Filter | none | The navigation query filter the route is found with. One that makes the open ground's nav area dearer than your roads' keeps the route to them ([how](how-to.md#keep-the-route-to-your-roads)). None for the navmesh's own. |
| Show Trail | the settings' (off) | The route also laid along the ground as a trail of arrows, for this player alone. |
| Trail Look | the settings' (Arrows) | The trail's arrows alone (**Arrows**), or on a band of the HUD Style's **Trail** colour (**Arrows On Band**). |
| Trail Style | none | The HUD Style the trail takes its colour from; the Map HUD's **Set Style** sets it. None for the settings' **Style**. |
| Show Teammates | on | The other players of the **Team** on the minimap, the world map and the compass, in the team's colour. |

### Discovery

| Node | Runs on | What it does |
|---|---|---|
| **Is Revealed** (Location) | any | The player has seen that place. |
| **Get Revealed Fraction** (Region) | any | How much of the region is discovered, 0 to 1. |
| **Is Region Known** (Region) | any | True for a region with discovered cells or fog turned off. |
| **Reveal At** (Location, Radius) | server | Reveals a disc round a place, in every region it is in. |
| **Reveal Region** (Region) | server | Reveals the whole region, or every region when none is given. |
| **Discover Area** (Area) | server | As if the player had walked in. |
| **Reset Discovery** | server | Forgets every discovery. |
| **Is Area Discovered** (Area), **Get Discovered Areas** | any | The areas found. |
| **Discover Marker** (Marker) | server | An Unknown or Hidden marker found, as if the player had come near it. |
| **Is Marker Found** (Marker) | any | The player has found it; a Known one always. |
| **Get Current Region** | local player | The region containing the local pawn. On the server, use **Find Region** with the remote pawn’s location. |

| Event | When |
|---|---|
| **On Area Discovered** (Area) | The player found an area; on the server and on their own machine. |
| **On Marker Discovered** (Marker) | The player found an Unknown or Hidden marker; on the server and on their own machine. |
| **On Region Changed** (Region) | The player went into another region, a floor or out of it; on their own machine. |

### Pins and pings

| Node | What it does |
|---|---|
| **Add Pin** (Pin) | A pin of the player's own, kept on the server and saved with their map. Returns its Id; none past **Max Pins**. |
| **Update Pin** (Pin) | The pin with the same Id, changed. |
| **Remove Pin** (Id), **Get Pins**, **Find Pin** (Id) | The player's own pins. |
| **Get Team Pins** | The team's shared pins, as this machine has them. |
| **Ping** (Location) | Points a place out to the team for **Ping Life** seconds. |
| **Get Pings** | The pings showing now. |

| Event | When |
|---|---|
| **On Pins Changed** | The player's pins changed. |
| **On Ping** (Ping) | A ping from the team, or the player, arrived. |

### Tracking and fast travel

| Node | What it does |
|---|---|
| **Track Marker** (Marker) | Select a loaded marker. Pass none to stop. |
| **Track Marker by Id** (Id) | Select a destination by Save Id. While it is absent, guide the player to its nearest unlocked entrance if available. |
| **Is Tracking Marker Id** (Id) | True while that destination is selected, even without an available route. |
| **Track Pin** (Id) | One of the player's pins, a world pin or a team pin. |
| **Stop Tracking** | Nothing tracked. |
| **Get Tracked Marker**, **Get Tracked Pin** | The selected destination marker if present, or the selected pin's ID. |
| **Get Guidance Marker** | The current marker for directions, which may be an entrance. Returns none for pins or missing guidance. |
| **Get Tracked Location** | Position of the guidance marker or selected pin. Returns false if neither is available. |
| **Get Route Status** | **None**, **Direction Only** (pending or no path), **Partial** (a straight last leg) or **Complete**. |
| **Get Route** | The route's points from the player. |
| **Request Fast Travel** (Marker) | What the world map does on a click on a **Fast Travel** marker: fires **On Fast Travel**. |

| Event | When |
|---|---|
| **On Tracking Changed** | Tracking starts, stops or changes, including a switch between entrances or to the destination. |
| **On Fast Travel** (Marker) | The player asked to travel there. Move them in your Blueprint: the plugin doesn't. |

### Save

| Node | What it does |
|---|---|
| **Save Map** | Returns a **Map Save** with fog, discovered areas and markers, pins and the calling machine’s tracked destination. |
| **Load Map** (Save) | Restores a snapshot, including an empty tracking selection. Call on the server unless **Allow Client Load** is enabled. |

## Widgets

Each is a UMG widget in the **Map** section of the Widget Blueprint palette. Each has a **Style**,
the [HUD Style](#hud-style) it is drawn in; none for the settings' **Style**.

### Minimap

| Field | Default | What it is |
|---|---|---|
| Shape | Round | Round or Square. |
| Turn With Camera | on | The camera's way is up; off keeps north up and turns the player's arrow. |
| Reach | 5000 | How far from the player its edge reaches: its zoom, eased to as it changes. A region's **Minimap Reach** sets it while the player is in the region. |
| Min Reach, Max Reach | 1500, 20000 | **Zoom In** and **Zoom Out** keep the reach between them. |
| Show Route | on | Draws the route to what is tracked. |
| Edge Arrows | on | Holds markers out of reach that ask for it, and the tracked one, at the rim. |

**Zoom In** and **Zoom Out** change the reach by a step.

### Compass Bar

| Field | Default | What it is |
|---|---|---|
| Span | 160° | The bearings shown across its width. |
| Show Distances | on | Each marker's distance under it. |

### World Map

| Field | Default | What it is |
|---|---|---|
| Zoom | 1 | 1 shows the whole map, up to 16. |
| Centre | 0.5, 0.5 | The map point at the view's middle (east, south). |
| Open Zoom | 2 | Opened again after a while, the map centres on the player at this zoom; 0 keeps the view. |
| Show Labels | on | Markers' labels, placed where they fit. |
| One Name Per Place | on | A marker inside a named area and called as it is (but for a leading "The", in any case) shows its icon without a label: the area's name says it once, or the marker's label does if the name finds no room. |
| Show Navigation | on | Displays the destination, distance and route status where space permits. |
| Browse Regions | on | Players can browse known regions unless **Region** is set to a fixed map. |
| Show Legend, Legend Open | on, off | The legend's tab, and the legend itself. |
| Hidden Categories | none | Categories the legend has switched off. |
| Allow Pins | on | The player may place, edit and remove pins. |
| Pin Kinds | Flag, Star, Treasure, Camp | What a right-click offers. |
| Region | none | The region shown; none for the player's own. |

| Node or event | What it does |
|---|---|
| **Focus On Player** (Zoom) | Centres the view on the player. |
| **Set Category Shown** (Category, Shown), **Is Category Shown** | The legend's filter. |
| **Point At** (Location) | Glides the map's cursor to a place and holds it there, its marker's tooltip shown, as a gamepad's cursor would: a tutorial pointing the way. The mouse or gamepad takes it back, and closing the map lets it go. |
| **On Close Requested** | <kbd>Esc</kbd> or the gamepad's **B** was pressed on it. |

The world map must have focus for keyboard and controller input.

| Action | Mouse and keyboard | Gamepad |
|---|---|---|
| Move the cursor | Mouse or arrow keys | Left stick |
| Pan and zoom | Drag and scroll, or + and − to zoom | Right stick and triggers, or D-pad up and down to zoom |
| Previous or next destination | Q or E | Left or right bumper |
| Track or request fast travel | Click or Enter | A |
| Place or edit a pin | Right-click or P | X |
| Ping | Middle button or H | Press right stick |
| Return to player | Home | Press left stick |
| Browse known floors | F | D-pad right |
| Legend | Click the tab or press Y | Y |
| Back | Esc | B |

Use left and right to choose a pin. In the legend, move up and down and confirm to toggle a category.

### Screen Markers

Lay it over the whole screen. In a Map HUD, a marker held at the screen's edge under the compass bar
is left to the bar, which already shows it.

| Field | Default | What it is |
|---|---|---|
| Size | 16 | The badge's radius. |
| Lift | 150 | How far above its place a marker floats. |
| Hide Within | 400 | Closer than this a marker fades out. |
| Edge Margin | 0.06 | The screen edge's margin, as a part of the screen. |

### Glints widget

Lay it over the whole screen.

| Field | Default | What it is |
|---|---|---|
| Size | 48 | A star's reach at its brightest; half that between twinkles. |
| Period | 2.4 s | From one twinkle to the next; each glint keeps its own beat. |
| Hide Behind Walls | on | A trace on the Visibility channel from the camera; off draws them through walls. |

### Area Toast

| Field | Default | What it is |
|---|---|---|
| Duration | 4 s | How long the name shows. |
| Heading | Discovered | The line over the name: an area's, or a found marker's. |

## Map HUD

The plugin's screen, put up for each local player when **Show HUD** is on.

| Node or event | What it does |
|---|---|
| **Get Map HUD** (Player) | The player's Map HUD, if the plugin put one up. |
| **Show World Map** (Show) | Opens or closes the world map; the input mode follows (**Manage Input Mode**). |
| **Toggle World Map**, **Is World Map Shown** | Switches map visibility or reads its current state. |
| **On World Map Shown** (Shown) | The map opened or closed. |
| **Get Close Keys** | Override: the keys the line under the map says close it, if your game opens the map on keys of its own. By default the first keyboard **Map Key**. |
| **Set HUD Class** (Class) | On the local player's **Map HUD Subsystem**: this player's HUD made again from your class. |
| **Set Style** (Style), **Get Style** | Every view of this HUD, and the player's trail, drawn in this [HUD Style](#hud-style); none for the settings' **Style**. |

A Widget Blueprint derived from **Map HUD** binds children by their exact names.
The map key needs a panel named `MapScreen` with a `WorldMap` widget inside.
The panel starts **Collapsed**. A separate `Walking` panel can contain `Minimap`,
`CompassBar`, `Glints`, `ScreenMarkers` and `AreaToast`.
[Custom layout](how-to.md#lay-out-your-own-screen)

## HUD Style

An asset (**Add > Miscellaneous > Data Asset > HUD Style**): how the views are drawn. The plugin's
two are in `Styles`: **Parchment**, the class's defaults and what none means, and **Clean**. Duplicate
one to start your own. Colours are linear.

| Field | What it is |
|---|---|
| Paper, Ink | The ground of cards and labels' halos, and the text and lines on it. |
| Case, Trim | The minimap's case and the world map's board, and their lines, the tracked marker's ring and the compass's notch. |
| Player, Player Edge | The player's arrow and its edge. |
| Route | The route on the maps. |
| Light, Shadow | Text over the scene, such as the compass's bearings, and its shadow. |
| Band | The compass bar's band. |
| Dim | Over the game behind the open world map. |
| Fog | Over the parts the player hasn't found, where the region's **Fog** is **Dimmed**. |
| Trail | The trail on the ground: its band, and a tint in its arrows. |
| Minimap Frame, Map Frame | **Case** (a wooden case or board between gold lines), **Line** or **None** (the minimap fades out at its edge). |
| Compass Rose | The rose in the world map's corner. |
| Badges | How markers are drawn: **Medallion** (lit from above, ringed in ink), **Flat** or **Glyph** (the icon alone, in its colour). |
| Icons | Icons drawn in place of others under this style: a marker's icon, and what is drawn instead. |
| Font, Bold, Regular | A Font asset, none for the engine's Roboto, and its typefaces for headings and the rest. |
| Text Scale | Scales every text, 0.5 to 2. |

## Check Map Setup

**Tools > Check Map Setup** in the editor, or `Map.CheckSetup` in its console: what the open level
lacks for its maps, each with how to fix it, on the Message Log's **Check Map Setup** page; a link
where the fix can be made for you. **Check Map Setup** is also a node for editor scripts and Editor
Utility Blueprints, giving the lines it found.

## Console commands

Type them in the console (<kbd>&#96;</kbd>) while playing.

```console
Map.Reveal            reveals every region to every player (on the server)
Map.Reveal 5000       ... or 50 m round each player
Map.Reset             forgets what every player discovered
Map.Markers           lists the regions, areas and markers in the log
Map.Track Mill        the first player tracks the marker whose label holds "Mill"
Map.Track             ... or stops tracking
Map.Capture           draws every region's map again from the level as it stands, without its tiles
Map.Capture Photo     ... as a photo
```

## Gameplay Debugger

Press <kbd>'</kbd> (apostrophe) while playing. The **Map** category shows the player's region and
team, how much of each region they revealed, the areas found, the markers and pins, and what they
track with its route.
