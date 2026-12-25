---
layout: guide
title: "How-tos · World Map, Minimap & Compass System"
nav: How-tos
order: 4
permalink: /docs/map-minimap-compass/how-to/
description: "Answers to the common tasks in World Map, Minimap & Compass System: markers on actors, quest goals, pins from game data, fast travel, caves and floors, the map's look, saving, your own screen and multiplayer."
---

# How-tos

Start with a [working region](quickstart.md). Then choose the kind of location you need.

| You want to show | Use |
|---|---|
| A moving merchant or an objective | [Marker component](#put-a-marker-on-an-actor) on the actor |
| A fixed destination with no actor yet | [Map Marker](quickstart.md#3-mark-the-lookout) |
| Locations from a table or a save | [World pins](#show-game-data-as-pins) |
| A player's own notes | [Player Map pins](reference.md#pins-and-pings) |
| A named place that grants XP | [Map Area](#reward-discovering-a-place) |

## Check what a level is missing

Choose **Tools > Check Map Setup** or enter `Map.CheckSetup` in the editor console.
Click an actor's name in the Message Log to select it in the level. The report flags missing regions,
outdated captures, missing navigation, markers without icons or outside the map, and unnamed areas.
Where available, a fix link adds a region or navmesh volume, or captures the map and checks it again.

## Put a marker on an actor

A **Marker** component follows its actor: an NPC, a chest, a cart.

1. Open the actor's Blueprint, click **+ Add** in the Components panel and pick **Marker**.
2. In its Details set an **Icon** (the plugin's are in **Plugins > World Map, Minimap & Compass System > Icons**), a **Label**
   and a **Category**.
3. Tick **On Screen** to show it over its place in the view too, and **Hold At Minimap Rim** to
   keep it on the minimap from afar.

For a destination the player can select before exploring, tick **Show Through Fog**.
A marker set to **Hidden** still needs to be found.

If a merchant despawns at night, give its replacement the same **Save Id** so the
player keeps tracking it when it returns. Use a unique value per marker, such as
`HarbourFishmonger`, on both server and clients. Set it per instance or in the
Construction Script. Leave it empty for existing markers that already use their
actor and component names in saves.

```cpp
#include "MCMarkerComponent.h"

AMerchant::AMerchant()
{
    Marker = CreateDefaultSubobject<UMCMarkerComponent>(TEXT("Marker"));
    Marker->SetupAttachment(RootComponent);
    Marker->Label = NSLOCTEXT("Game", "Merchant", "Merchant");
    Marker->Category = TEXT("Town");
    Marker->bOnScreen = true;
}
```

## Show what the player can use

A **Glint** is a small sparkle over a chest, a door, a lever or a waystone: something the player can
pick up, open or use. It twinkles within its **Range** and hides behind walls.

1. Open the thing's Blueprint, click **+ Add** in the Components panel and pick **Glint**.
2. Move it to where the sparkle should be, at the lid's edge, say.
3. When the thing can't be used any more (the chest emptied, the door locked), set its **Shown** off.

For a mesh placed in the level with no Blueprint, place a **Glint** actor (**Place Actors > Glint**)
by it and attach it to the mesh in the Outliner.

{% include figure.html src="glint.jpg" alt="A gold star glints at the tip of a waystone as the player approaches." caption="The demo's waystones, its notice board and its chest each have a Glint." %}

To turn them off for the whole game, untick **Show Glints** in the [settings](reference.md#settings),
or call **Set Glints Shown** on **Get Map Subsystem** from your options menu.

```cpp
#include "MCGlint.h"

AChest::AChest()
{
    Glint = CreateDefaultSubobject<UMCGlintComponent>(TEXT("Glint"));
    Glint->SetupAttachment(Lid);
}

void AChest::Open()
{
    Glint->bShown = false;
}
```

## Point the player at a quest's goal

If the goal lives in a level that can stream out, [track its ID instead](#find-the-blacksmith).

1. Add a **Marker** to the goal. Keep a reference to the component.
2. On the owning player's machine, call **Get Player Map** with their controller and
   **Track Marker** with the component. This highlights the compass icon and draws a route.
   [Show Trail](#turn-the-trail-on-or-change-it) also puts the route on the ground.
3. When the objective moves to a different actor, track its marker. **Flash Marker** calls
   attention to it.
4. When the quest ends, compare **Get Tracked Marker** with the objective before calling
   **Stop Tracking**. A player who switched to their own pin keeps that route.

With [Quest & Dialogue](/docs/quest-dialogue/), bind **On Quest State Changed** on the
result of **Get Quest Component**. Filter by **Quest** first, then use **New State** to start
or finish tracking just that quest.

```cpp
#include "MCMarkerComponent.h"
#include "MCPlayerMapComponent.h"

// Goal is the objective actor. Run on the owning player.
auto* Map = UMCPlayerMapComponent::GetPlayerMap(PlayerController);
auto* Target = IsValid(Goal) ? Goal->FindComponentByClass<UMCMarkerComponent>() : nullptr;
if (Map && Target)
{
    if (bActive)
    {
        Map->TrackMarker(Target);
    }
    else if (Map->GetTrackedMarker() == Target)
    {
        Map->StopTracking();
    }
}
```

## Find the blacksmith

Two doors lead to a workshop. The smith only appears when your game loads the room.
In **1.5** you can track the smith once, even before the player enters town.

{% include figure.html src="door-01-far.png" size="wide" alt="The left entrance is locked. The compass and ground arrows lead to the open door on the right." caption="The far door is the only way in. These screenshots use a separate example level. The valley demo follows the survey route." %}

### Connect your doors

1. In the workshop, give the smith a **Marker** with a unique **Save Id** of `Smith`.
2. Outside, place a **Map Marker** on walkable ground just in front of each door.
   Give them different **Save Id** values, such as `NearDoor` and `FarDoor`. On each
   marker set **Entrance For** to `Smith` and leave **On Compass** enabled.
   Turn off **On World Map** for doors used only for guidance. Otherwise players can
   select a door itself as their destination, even when it is locked.
3. If the far door also leads to the apprentice, add `Apprentice` to that door's
   **Additional Destinations**. Give the apprentice's marker that **Save Id**.

{% include figure.html src="door-marker.png" alt="The far door's Marker lists Smith under Entrance For and Apprentice under Additional Destinations." caption="A single lock controls every destination on this marker." %}

In the door Blueprint, pass the initial lock state to **Set Entrance Locked** on
the approach marker. Repeat whenever the lock changes. In co-op, update the marker
on each player's machine with that player's access. Your game still checks permission
to enter, opens doors and streams the room.

### Start the quest

On the owning player, call **Get Player Map** → **Track Marker by Id** with `Smith`.
Turn on [Show Trail](#turn-the-trail-on-or-change-it) and build navigation for the arrows.
If several doors are unlocked, the closest by straight-line distance wins. The plugin
then finds a path to that approach. Choose reachable spots and mark blocked doors as locked.

<div class="gallery">
{% include figure.html src="door-02-near.png" alt="The close door on the left is open and the compass highlights it." caption="Swap locks and the route switches to the near door." %}
{% include figure.html src="door-03-locked.png" alt="Both doors are locked. The compass has no tracked badge and the ground has no arrows." caption="Lock both and the directions disappear. Unlock either and they return." %}
</div>

{% include figure.html src="door-05-smith.png" size="wide" alt="The trail ends at the smith under a red awning inside the workshop." caption="Once the smith's marker registers, the compass points straight to the smith. Hide the room and the map looks for an open entrance again." %}

**Get Tracked Marker** returns the smith only while the marker is present.
**Get Guidance Marker** tells your HUD where the route leads right now.
**Save Map** keeps the smith's ID even while both doors are locked.

When the quest ends, branch on **Is Tracking Marker Id** with `Smith`. Call
**Stop Tracking** only on true so the player keeps any pin they picked instead.

## Show game data as pins

Use world pins for locations such as farm plots or ore veins. Each pin needs only its data.

1. Call **Get Map Subsystem**, then **Add Pin** with a **Make Map Pin**: its **Location**, a
   **Label**, an **Icon** and a **Category**.
2. Keep the **Id** it returns, to **Remove Pin** later or to **Track Pin** on the player's map.

In multiplayer, world pins are each machine's own ([Multiplayer](concepts.md#multiplayer)).

```cpp
#include "MCMapSubsystem.h"

FMCPin Pin;
Pin.Location = Plot->GetActorLocation();
Pin.Label = NSLOCTEXT("Game", "Wheat", "Wheat");
Pin.Category = TEXT("Farm");
const FGuid Id = UMCMapSubsystem::Get(this)->AddPin(Pin);
```

## Fast-travel from the map

Selecting a **Fast Travel** marker fires **On Fast Travel**. Your game decides whether
to move the player and where they land.

1. Tick **Fast Travel** on each waystone's marker. Give each waystone a clear landing spot.
2. Add **Player Map** to your player controller Blueprint. The plugin uses that component
   instead of adding another. Bind **On Fast Travel** in its **Details**.
3. Get the marker's owner. Look up the landing spot and check the unlock and cost.
   Call **Teleport** on the pawn. On success, close the map with **Get Map HUD** →
   **Show World Map** with **Show** off.

In multiplayer, send a destination ID to a **Run on Server** event on the controller.
Have the server look up the destination, check eligibility and move the pawn. Close the
map on the owning client once travel succeeds.

This single-player handler assumes each marker faces a clear spot three metres ahead.
Declare `Travel` as a `UFUNCTION` and bind it with
`Map->OnFastTravel.AddDynamic(this, &AMyController::Travel);` when the component is ready.

```cpp
#include "MCMarkerComponent.h"
#include "MCPlayerMapComponent.h"
#include "UI/MCMapHUD.h"

void AMyController::Travel(UMCMarkerComponent* Marker)
{
    APawn* Pawn = GetPawn();
    if (!Pawn || !IsValid(Marker) || !Marker->bFastTravel) return;
    const FVector Target = Marker->GetComponentLocation() + Marker->GetForwardVector() * 300.;
    if (Pawn->TeleportTo(Target, Pawn->GetActorRotation()))
    {
        if (auto* HUD = UMCMapHUD::GetMapHUD(this)) HUD->ShowWorldMap(false);
    }
}
```

## Keep a place secret till it's found

1. On its Marker (or Map Marker), set **Discovery** to **Unknown** for a ? on the maps, or
   **Hidden** for nothing at all.
2. Set **Discover Radius**, how near the player comes to find it: 15 m by default.

Once a player comes that close, it is theirs: named and drawn, its name on the toast, and saved
with their map. To give it from a quest or a book, call **Discover Marker** on their Player Map,
on the server. **On Marker Discovered** fires for it, as **On Area Discovered** does for an area.

## Map a cave or an upper floor

1. Place a second **Map Region** whose box holds the cave, inside the outer one. Set its **Id**
   (`Cave`) and **Title** (`The Hollow`).
2. Set the box's top just under the cave's ceiling, and its bottom under the cave's floor: the
   camera shoots down from the top.
3. For a cave, tick **Atlas > Underground**. Tag the cave's walls `MapWall` (**Details > Actor >
   Tags**) if the ceiling hides them.
4. Build the navmesh (a **Nav Mesh Bounds Volume** over the cave) so the map can tell the floor
   from what's blocked; the capture builds it if it isn't built.
5. Set **Minimap Reach** to about half the cave's length, such as `1500`, for the minimap to
   draw it large; a valley's 50 m would leave a cave a small strip in it.
6. Click **Capture Map** on the new region.

Walking into the box switches the minimap and the world map to the cave's map, and the player's
**On Region Changed** fires. A floor has its own fog, and draws the route on it alone: a ring
marks where the route goes up or down to another floor.

With **Browse Regions** enabled, open the world map and press <kbd>F</kbd> or D-pad right to inspect
a known floor. Press <kbd>Home</kbd> or click the left stick to return to the player. A widget with a fixed **Region** always shows that map.

{% include figure.html src="demo-floors.jpg" alt="The world map inside the demo cave, titled The Hollow: the cave's chambers drawn on parchment, the rock round them hatched, the player's arrow in the main chamber and a dashed route leading out." caption="Inside the demo's cave the world map shows the cave's own floor, The Hollow." %}

## Map a big world

For a world of a few kilometres, one texture is too coarse once the player zooms in. Set the
region's **Detail Levels** to 2 or 3 before **Capture Map**: the map keeps its **Resolution**, and
each level over it is captured at twice the last's, in tiles of 2048 pixels saved beside it. The
minimap and the world map load the tiles they show as they zoom in, and let them go once out of
view.

| Over 4 km, Resolution 4096 | Closest | Tiles | Their disk |
|---|---|---|---|
| Detail Levels 1 | 1 m a pixel | none | none |
| Detail Levels 2 | 49 cm a pixel | 16 | 45 MB |
| Detail Levels 3 | 24 cm a pixel | 80 | 225 MB |

In a World Partition level, **Capture Map** loads each part of the level as it shoots it, so the
whole world needn't be loaded. A 4 km world at Detail Levels 3 took about two minutes. Change the
box, the **Resolution** or **Detail Levels** later and **Check Map Setup** names the tiles as stale
until you capture again.

## Change the map's look

Two things make the look: the **HUD Style**, how the views are drawn, and the region's map, the
picture under them.

**The HUD Style.** In **Project Settings > Plugins > Map, Minimap & Compass**, set **Style** to
**Clean** (in **Plugins > World Map, Minimap & Compass System > Styles**) for dark cards, thin lines
and a frameless minimap. For a look of your own, duplicate **Parchment** or **Clean** and change
its colours, frames, badges, font and **Icons** (an icon drawn in place of another). To let a player
switch, call **Set Style** on their **Get Map HUD**; the trail takes the style's colour too.

**The map.** The region's **Style** and **Atlas** settings change the picture; click **Capture
Map** again to see them.

| For | Set |
|---|---|
| a clean modern map | **Parchment** 0, **Contours** 0, **Shadows** 0.2 |
| an old treasure map | **Parchment** 1, **Colour** 0.4 |
| a flat level | **Contour Interval** 0 (no contours), **Hillshade** 0 |
| the level as it looks | **Style** Photo |

**Your own art.** Set the region's **Source** to **Own Image** and give **Image** your texture:
square, covering the region's square, north up. **Capture Map** then saves its shot as a PNG in
`Saved/MapCompass` to paint over, and leaves your texture be. **Set Map Image** on the region shows
another picture at play.

## Turn the trail on or change it

The trail is off: the route shows on the maps alone. Tick **Show Trail** in **Project Settings >
Plugins > Map, Minimap & Compass** to lay it along the ground for every player, or set the Player
Map's **Show Trail** in play (**Get Player Map**, then **Set Show Trail**) for one, from an option
in your menu, say. **Trail Look** draws its arrows alone (**Arrows**, the default) or on a band of
the HUD Style's **Trail** colour (**Arrows On Band**): set it in the settings, or on the Player Map
(**Set Trail Look**) for one player. Both are drawn by the **Trail Material** in the settings, which
you can swap for your own.

## Keep the route to your roads

The route is the shortest way over the navmesh, so it cuts across the grass. To keep it to your roads:

1. Make a **Nav Area** Blueprint (**Add > Blueprint Class > NavArea**), say *NavArea_Road*.
2. Lay a **Nav Modifier Volume** over each stretch of road, its **Area Class** your road area.
3. Make a **Navigation Query Filter** Blueprint, and in its **Areas** add **NavArea_Default** with
   **Travel Cost Override** ticked and set to 10: the open ground costs ten times what the road does.
4. Set the Player Map's **Route Filter** to it.

The route and the trail now leave a road only where none goes. Over dear ground the search looks at more of the
navmesh: if a long route comes out partly straight, raise **Default Max Search Nodes** on the **RecastNavMesh**.

## Save the map with your game

1. Add a **Map Save** variable named `Map` to your **SaveGame** Blueprint.
2. On the controller, call **Get Player Map** → **Save Map**. Assign the result to
   `Map` before calling **Save Game to Slot**.
3. After **Load Game from Slot**, wait until the controller has a **Player Map**.
   Call **Load Map** with the stored value. Use the same region and area IDs across sessions.

Try walking into North Steps, placing a flag and saving. Restart the level and load.
Look for the revealed steps and flag. To keep the pawn where you left it, save and
restore its transform separately.

In multiplayer, save and restore each player's data on the server. Tracking is local,
so a server save of a remote player doesn't capture their selected route. Keep the
destination's **Save Id** or the pin's **Id** on the owning client. Once that client
receives the server restore, call **Track Marker by Id** with the destination's ID,
even if its level is absent. For a pin, call **Track Pin** when its data arrives.
An earlier selection can be overwritten by the restore.

**Allow Client Load** lets a trusted client supply its own map data. It defaults to off.

```cpp
#include "MCPlayerMapComponent.h"

// SaveGame is your loaded or newly created save object.
if (auto* PlayerMap = UMCPlayerMapComponent::GetPlayerMap(PlayerController))
{
    if (bRestoring)
    {
        PlayerMap->LoadMap(SaveGame->Map);
    }
    else
    {
        SaveGame->Map = PlayerMap->SaveMap();
    }
}
```

## Reward discovering a place

**On Area Discovered** fires on the server when a player finds an area: give XP, a trophy, a quest
step.

1. Add a **Player Map** component to your player controller Blueprint, and click **+** beside
   **On Area Discovered** in its **Details**.
2. In the bound event, check **Has Authority**, then reward the player. The **Area**'s **Display
   Name** says where.

With heyheythere's [RPG Skill Tree & XP System](/docs/progression-skill-tree/), call **Get
Progression Component** with **Self**, then **Add XP** with your track and an amount.

## Reveal the whole map

A bought map, a high lookout, a cheat: **Reveal Region** on the player's map, on the server, with
the region (or none for every region). **Reveal At** reveals a disc round a place, **Discover
Area** an area with its toast, and **Reset Discovery** forgets everything. While testing,
`Map.Reveal` does it from the console.

## Lay out your own screen

To keep the built-in map key, make a Widget Blueprint with **Map HUD** as its parent.
Use the following exact widget names in the Designer.

1. Add two sibling panels to the root, `Walking` and `MapScreen`. Set `MapScreen` to **Collapsed**.
2. Inside `MapScreen`, add a **World Map** widget named `WorldMap`. The built-in toggle
   shows this panel and hides `Walking`.
3. Inside `Walking`, add the views you want. Name them `Minimap`, `CompassBar`,
   `Glints`, `ScreenMarkers` and `AreaToast` to match their bindings.
4. Compile and choose your Blueprint as **HUD Class** in the [settings](reference.md#settings).
   Press <kbd>M</kbd> in a mapped level and close the map to check both panels.

If your project already manages input and visibility, you can also do either of the following.

- **Use the widgets in your own HUD.** Turn **Show HUD** off and place **Minimap**, **Compass Bar**
  and the others from the palette's **Map** section in your own Widget Blueprint. Open your world
  map widget from your own input, and give it keyboard focus so the gamepad works on it.
- **Draw your own views.** The nodes in the [reference](reference.md) give every marker, pin,
  route point and the fog's state; **World To Map** places them.

## Open the map from a button or your own input

Call **Get Map HUD** with the player's controller, then **Toggle World Map** or **Show World Map**.
To use your own keys, set **Map Keys** in the settings, or empty it and call the node from your
own input action.

## Play with a team

Each player has their own fog and pins without any setup. For shared pins and pings:

1. On the server, set **Team** on each player's **Player Map**: players of the same number share.
2. Right-click a free spot. Select the two-person button to switch
   between shared and private. White figures on a blue background mean
   sharing is on. Choose a pin type. Right-click one of your own pins to
   change who can see it.
3. For a temporary signal, middle-click the point or press <kbd>H</kbd>. Only teammates
   receive the ping.

**Placing a private pin after a shared one.** In 1.3, the palette remembers
your last choice for new pins. Turn sharing off before placing a private
note. In 1.4, each new pin starts private.

Teammates show on each other's minimap, world map and compass, in the team's colour from **Team
Colors** in the settings. Untick **Show Teammates** on the Player Map to hide them.

To try it in the editor, set **Number of Players** to 2 and **Net Mode** to **Play As Listen
Server** in **Play**'s options.
