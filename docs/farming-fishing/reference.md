---
layout: guide
title: "Reference · Farming & Fishing System"
nav: Reference
order: 8
permalink: /docs/farming-fishing/reference/
description: "Every Blueprint node, data asset field, setting and console command of Farming & Fishing System: calendar, fields, crops, tools, fishing, inventory, UI and save."
---

# Reference

Every Blueprint node, setting, data asset field and console command of Farming & Fishing System.
The [how-tos](how-to.md) put them to use, and [Concepts](concepts.md) explains the rules behind
them.

## Settings

**Project Settings > Plugins > Farming & Fishing**.

| Setting | Default | What it does |
|---|---|---|
| Add To Players | on | Gives every player's pawn a Farmer Component and a Fishing Component as it is possessed, unless it has them. Turn it off if you add the components to your character yourself. |
| Player Seeds | none | The crops a Farmer Component the plugin adds carries. Greyed out while Add To Players is off; a component you add yourself has its own **Seeds**. |
| Player Planters | none | The [planters](how-to.md#set-down-planters) such a component sets down, as Player Seeds. |
| Days Per Season | 28 | Four seasons make a year. At least 1. |
| Real Seconds Per Game Hour | 30 | How fast the clock runs. 0 stops it, for a game whose own day and night cycle calls [Advance Time](#calendar). |
| Start Hour | 6 | The hour play begins at, 0 to 23.99. Play always begins on day 1 of spring, year 1. |
| Wake Hour | 6 | The hour **Sleep Until Morning** wakes to, and the animals' night ends at, 0 to 23.99. |
| Rain Chance | 0.15 | The chance, 0 to 1, a day outside winter is rainy. Rain waters every tile not under a greenhouse. |
| Soil Mesh, Soil Material | the plugin's | A tilled tile, 100 cm square. The material reads wetness, 0 or 1, from per-instance custom data 0. |
| Highlight Mesh, Highlight Material | the plugin's | The targeted tile's outline, 100 cm square. |
| Tool Meshes, Tool Transform | the plugin's | What the farmer holds for each tool, gripped at the mesh's pivot, and where it sits on the hand socket (or the pawn's root, without a skeleton). |
| Rod Mesh, Rod Transform | the plugin's | The rod, its tip at a socket named `Tip` (or else the mesh's top), and its place on the hand. |
| Bobber Mesh, Bobber Size | the plugin's, 12 cm | The bobber, scaled to that size across. Its pivot sits on the water's surface. |
| Rod Bend | 60° | How far the rod's tip turns towards the line under a full reel's tension; 0 keeps it straight. A rod bends only when every material on it has **Used with Spline Meshes** ticked. |
| Line Material | the plugin's | The fishing line, drawn on the engine's cylinder. Its **Color** parameter is set to Line Color. |
| Line Width, Line Color | 0.8 cm, gold | How thick the line is drawn at the rod (it thins to two thirds at the bobber), and its colour. |
| Line Shows Tension | on | While reeling, the line takes the tension bar's colour: green in the safe band, red out of it. |
| Ripple Material | the plugin's | The rings spreading from the bobber where it lands, at a bite and while it is reeled in, drawn on the engine's plane; its **Opacity** parameter fades them. None for no rings. |
| Ghost Material | the plugin's | The planter about to be set down, a tinted outline: its **Colour** parameter is set to the highlight's where there's room, red where there isn't. |
| Pour Mesh | the plugin's | The can's water as it pours, at the can's socket `Rose` (or its pivot). |
| Farm Parameters, Push Radius | the plugin's, 70 cm | A material parameter collection whose vector `Pusher` is set to the local player's feet each frame, and its W to Push Radius: the plugin's crop material bends away from it. None for no parting. |
| Fish Shadow Material | the plugin's | A Fishing Water's fish seen swimming. None for no shadows. |
| Cast Marker Mesh, Cast Marker Size | the plugin's, 90 cm | Where a cast will land, pulsing from the charge until the bobber lands; the plugin's is an amber ring. |
| Sprinkler Mesh, Sprinkler Head Mesh, Sprinkler Spray | the plugin's | The [sprinkler](#sprinkler-and-greenhouse)'s stake, its turning head and the Niagara spray it plays while it waters. |
| Greenhouse Mesh, Greenhouse Glass Mesh | the plugin's | The greenhouse's frame and glass. |
| Trough Mesh, Trough Feed Mesh | the plugin's | A feeder and the feed shown in it. |
| Input Context, Use Action and the other actions | `IMC_FF_Farming`, `IA_FF_` | Under **Input**: the mapping context **Default Input** adds and the actions the Farmer Component binds: Use, Next Tool, Previous Tool, Tool Wheel, Next Choice, Previous Choice and Tool Slot Actions (one a slot, the first nine). Each action is player-mappable. |
| Feedback | a set per moment | Under **Feel**: for each moment (Till, Water, Plant, Fertilize, Harvest, Place, Cast, Land, Bite, Hook, Catch, Lost), a **Sound**, a Niagara **Effect**, a camera **Kick** in degrees and a **Rumble** and **Rumble Time** on a gamepad. A moment left out passes unmarked. |
| Hud Scale | 1 | Under **UI**: the Farm HUD's size, 0.5 to 2. **Set Hud Scale** changes it in play, for an options menu. |
| Hud Class | Farm HUD | Under **UI**: the HUD every local player gets. Set your own [subclass](#ui). |
| Tool Icons, Card Icons | the plugin's | Under **UI**: each tool's picture in the tool bar, its name without one; the crop card's clock, drop and star, white (the line tints them). |
| Glints | on | Under **Glint**: every [Glint](#glint) shown; off hides them all. |
| Glint Material | `M_FFGlint` | The glints' look: a material with **Color** and **Phase** parameters, drawn as a sprite. |

A packaged game includes every asset these settings name, your own as well as the plugin's.

## Calendar

**Get Farm** returns the farm's subsystem in the current world, in Play or a game (in the editor's
world it returns nothing); every calendar node is on it. The calendar runs on the server and
replicates to every client. A client's clock runs on between updates, but stops at 23:59 until
the server's new day arrives.

| Node | What it does |
|---|---|
| Get Day | Days since the farm began, from 0. |
| Get Hour | The hour, 0 to 24. |
| Get Season | Spring, Summer, Autumn or Winter. |
| Get Day Of Season | 1 to Days Per Season. |
| Get Year | From 1. |
| Is Raining | Whether today is rainy. |
| Advance Time (Hours) | Advances the calendar, including each sprinkler hour and midnight along the way. Negative hours do nothing. Server only. |
| Sleep Until Morning | Moves the clock to the wake hour: today's if it is still earlier, otherwise the next day's, so at the wake hour itself it moves a whole day. Server only. |
| Set Raining | Starts or stops today's rain. Starting it waters every tilled tile; stopping it dries none. Server only. |
| Set Clock Running | Stops or starts the clock's own running. Starting does nothing while Real Seconds Per Game Hour is 0. Server only. |
| Get Farm Areas, Find Area At | Loaded farm areas and the loaded area over a location. |
| Get Waters, Find Water At | The placed Fishing Waters, and the one at a location. |

Events, on every machine:

| Event | When |
|---|---|
| On Day Started (Day) | A day starts. On the server, after the crops have grown. |
| On Season Changed (Season) | The first day of a season starts. |
| On Rain Changed (Raining) | Rain starts or stops. At midnight it fires before the crops grow. |

On the server, every day passed fires its own On Day Started. A client gets the calendar by
replication, a couple of times a second, and the tiles separately, so its tiles may change before
or after the event. When several days pass at once (`Farm.Day 3`, `Farm.Season`), a
client gets one On Day Started, for the last of them. **Restore Farm** fires On Day Started too,
with no day passing, and On Season Changed when it changes the season; a client gets them only
when the restored day differs from its own. On Rain Changed fires only on a change: read the rain as play begins with **Is
Raining**.

**Your own day and night cycle.** Set **Real Seconds Per Game Hour** to 0 and call **Advance
Time** with the hours that passed, from wherever your cycle ticks. The plugin draws no rain; bind
**On Rain Changed** to your own weather.

**Date Text** gives "Spring 3, Year 1, 06:30"; **Season Name**, **Tool Name** and **Tool Result
Text** give the words the HUD uses.

## Farm Area

A box placed in the map, 10 m square and 4 m tall as placed: every **Tile Size** square inside it
(100 cm by default) is a tile on the ground below it. The ground is found by a trace for World
Static objects, so landscapes, static meshes and slopes all work. Tilled soil and crops are drawn
as instanced meshes.

| Field | What it is |
|---|---|
| Tile Size | The tile's side in cm, at least 25. |
| Ready Glints | On: a [glint](#glint) on each patch of one crop ready to harvest, such as a row, on the crop nearest its middle, 10 cm across. |
| Area Id | A unique name for the field’s saved tiles. Defaults to the actor name. Set it explicitly for streamed or spawned fields. |
| Grow While Unloaded | Off by default. Keeps a named outdoor field’s crops growing through level streaming in the same world. Uses farm rain and season. See [Grow crops while indoors](how-to.md#grow-crops-while-indoors). |

| Node | What it does |
|---|---|
| Grid Size | Tiles along X and Y. |
| World To Tile | The tile under a location, if inside the box, its height included. |
| Tile To World | The tile's centre on the ground. |
| Get Tile | A tile's state, if tilled: its crop, stage, watered, fertilized, withered and the days counted. False for an untilled tile. |
| Get Tiles | Every tilled tile. |
| Till, Water, Plant, Fertilize, Harvest, Clear | Change a tile as the tools do and return how it went ([the results](#tool-results)). **Clear** removes a crop, or untills an empty tile. Server only. |
| Can Plant | How planting would go, changing nothing. |
| Forecast Harvest (Coord, Seed) | Predict the harvest for a proposed seed or, with Seed unset, the current crop. Counts nights until harvest assuming daily watering. Uses the local greenhouse season if present. Returns a status and Days. |
| On Tile Changed (Area, Coord) | Fires on every machine when a tile changes, and for every tilled tile at each new day. |

**Forecast Harvest** returns **Ready** (0 days), **Growing** or **Resting** (a dormant
perennial). Resting can include the wait until growth resumes. **Days** is −1 if no harvest
is possible, including **Too Late** (the season changes before the harvest), **Out of Season**,
**Withered**, **No Crop** or a perennial permanently dormant under glass.
[Example with turnips](how-to.md#check-for-a-late-planting).

**Till** outside the grid gives No Target. **Harvest** on a withered crop gives Not Ready, where
the hand tool clears it. "Server only" holds in Blueprint: called from C++ on a client, these
nodes change only that client's own copy.

## Crops

A crop is a data asset (**Miscellaneous > Data Asset > Crop**). Ten samples, Turnip to
Sunflower, are in the plugin's `Data/Crops`.

| Field | What it is |
|---|---|
| Display Name | Shown in the HUD. |
| Seasons | The seasons it grows in. Out of them it withers, including when a season ends under it. |
| Stages | From the planted seed to the ready crop, two or more. Each has a **Mesh** and **Days** (1 by default, 1 to 255), the watered days it spends there before the next. The last stage's Days is unused. |
| Regrow Stage | The stage a harvested crop goes back to, such as a tomato plant's, before the last stage. -1, the default, takes the crop and leaves the soil tilled. |
| Yield Min, Yield Max | How many a harvest gives, 1 to 1 by default. |
| Item Id | What a harvest hands to your inventory. |
| Seed Item Id | What planting takes from your inventory. Empty makes planting free. |
| Dry Days To Wither | Dry days in a row before it withers, 3 by default, 1 to 255. |
| Withered Mesh | Shown once withered; the stage's own mesh when empty. |
| Perennial | A tree or a bush: never withers, rests out of its seasons with its fruit back at Regrow Stage, and a dry day only holds its growth. |
| Spacing | Tiles round it kept clear of other crops, 0 to 8: 1 keeps the eight next to it empty. Planting there gives No Room. |
| Trunk Radius | A trunk players don't walk through from its second stage, in cm; 0 for none. |
| Produce Mesh | The harvest as it flies up to the picker; none for no pop. |

| Node | What it does |
|---|---|
| Days To Next Stage, Days To Harvest | Watered nights to go; 0 once ready or withered, or with nothing growing. |
| Dry Days Left | Dry nights the crop can still go before it withers, tonight's counted; 0 when it can't dry out now. |
| Is Resting (Tile, Season) | A perennial out of the season, neither growing nor withering. |
| Crop Quality, Quality Name | The quality it would be picked at now, and its word. |

How a crop grows each day, and its quality, are in [Concepts](concepts.md#a-day). Saving a crop
checks it. These are errors: fewer than two stages or more than 255, a stage's Days or Dry Days To
Wither above 255, no season, Yield Max below Yield Min, no Item Id, and a Regrow Stage that isn't
before the last stage. A stage without a mesh, and an empty Seed Item Id, are warnings. The ten samples' seasons and times are in [Crops and fish](crops-and-fish.md).

## Farmer Component

The player's tools, on the pawn. **Add To Players** adds it, on the server, to each pawn a player
controller possesses; add it yourself if that is off.

| Field | Default | What it is |
|---|---|---|
| Target Mode | In Front | How the tile is picked: **In Front** of the pawn the way the player looks (third and first person), what the **Camera** looks at (first person), or under the **Cursor** (top-down). |
| Reach | 220 cm | How far ahead In Front targets. |
| Max Reach | 350 cm | The farthest the aimed point can be from the pawn, at least 50 cm. The server checks the tile's centre against Max Reach plus one tile. |
| Walk Up | on | A tile further than Work Reach is walked up to before it's worked, with the pawn's own movement, so the tool lands on it; that tile stays the target, whatever the tool, till the pawn moves or looks away. A move of the player's own calls the walk off, and a pawn held up gives up without working. Off, a tile anywhere in Max Reach is worked from where the pawn stands. |
| Work Reach | 120 cm | How far a tile's centre can be from the pawn to be worked without a step, and how far ahead a planter's outline stands, at least 50 cm. |
| Tools | all seven | The tool bar, in order: Hand, Hoe, Watering Can, Seeds, Fertilizer, Rod, Planter. Not replicated: change it on the server and the owning client both. |
| Planters | none | The [planters](how-to.md#set-down-planters) the planter tool sets down. The components the plugin adds start with **Player Planters**. |
| Seeds | none | The crops the seeds tool cycles through. The components the plugin adds start with **Player Seeds**. Set on the server, it reaches the owning client. |
| Hand Socket | `hand_r` | The socket a held tool goes on. |
| Fertilizer Item Id | `Fertilizer` | What fertilizing takes from your inventory. Empty makes fertilizing free. |
| Can Capacity | 20 | Waterings a full can holds, at least 1. |
| Default Input | on | Adds the **Input** settings' mapping context (`IMC_FF_Farming`, priority 1) and binds its actions for a locally controlled pawn with an Enhanced Input component; a player's own keys for them apply with Enhanced Input's User Settings on. Set it in the Details panel; Blueprint can't change it. Turn it off and call the nodes below from your own input. |
| Show Hud, Show Highlight | on | The HUD and the targeted tile's outline. |
| Highlight Glide | 0.06 s | How long the outline takes to glide most of the way to the next tile; 0 jumps. |
| Action Montages | none | A montage of yours for each [action](how-to.md#play-your-own-animations), played instead of the plugin's pose. |
| Action Poses | on | The plugin's own poses for the actions without a montage, on a skeleton with the UE5 mannequin's bone names; with no Action Montages, also the tool carried clear of the legs. What is attached at the **Hand Socket** turns with the grip. |
| Use Delay | 0.35 s | From a farm use pressed to the ground changing, so the tool lands as the soil turns; 0 to 1 s. A use this machine sees will be refused is sent at once, with no action. |

The can starts full. It refills only when aimed at a Fishing Water with **Refills Cans**, within
Max Reach plus 1 m, and a refill comes before watering; a new day doesn't refill it. Trying to water a wet tile leaves the can unchanged.

| Node | What it does |
|---|---|
| Use Pressed, Use Released | The active tool's use. For the rod, pressed charges a cast, hooks a bite or reels; released casts or gives slack. |
| Select Tool (Index), Cycle Tool (Step) | Picks a tool. Index 0 is the first; the keys 1 to 7 pick 0 to 6, the mouse wheel up and the left shoulder the previous tool. |
| Cycle Seed (Step), Cycle Planter (Step) | Picks the next seed or planter, on the player's machine and then the server. |
| Get Selected Planter, Get Placement | The planter the tool would set down; where its foot would stand and whether it fits, or the planter it would take up. |
| Get Active Tool, Get Tool Index, Get Selected Seed, Get Water | The tool bar's state. Get Water reads 0 on other players' machines. |
| Set Water (Amount) | Restore the can on the server. Clamps the amount from zero to Can Capacity. |
| Find Inventory | The first object that implements [Farm Inventory](#inventory), or None. Check on the server to see which inventory receives items. |
| Get Target | The tile the player would work on now, its area and the point aimed at. In Front holds a tile till the aim is a quarter of a tile into the next, so it doesn't flicker on an edge. After a walk up (**Walk Up**) it is that tile, till the pawn moves or looks away. |
| Get Aim | Flat, the way the farmer works: where the player looks once the view has turned, else the way the pawn faces. In Front's tile, the planter, Get Usable and the cast lie this way, and the pawn turns to it as it works. |
| Get Fishing | The Fishing Component beside it. |
| Get Usable | What the hand would use now: the nearest [Farm Usable](#animals) just ahead of the pawn along Get Aim (round the aimed point in Camera or Cursor mode), from its feet to its head, such as an animal, a feeder or an egg, or none. |
| Give Item (Item Id, Count, Quality), Consume Item (Item Id) | Hands an item to the player's [Farm Inventory](#inventory), firing On Harvested, or takes one from it; server only. Consume Item returns true without an inventory. |
| Play Action (Action), Get Held Action | Plays an action once on this machine, as the plugin does for each use; the held one now (Charge, Reel or Strain), or None. |

| Event | When |
|---|---|
| On Tool Used (Tool, Result, Coord) | Every use but the rod's, with [how it went](#tool-results), and each cast refused. On the server and the owning client; a cast that misses the water only on the angler's machine. |
| On Harvested (Crop, Item Id, Count, Quality) | A harvest, or an item given by Give Item (an egg, milk) with Crop none. On the server and the owning client. |
| On Tool Changed (Tool) | The tool changed, on every machine, and once as play begins. |
| On Action (Action) | An action begins, on every machine that shows the pawn; None when a held one ends. Strain only on the angler's machine, which alone knows the tension. |

The tile is highlighted for the local player. Hand harvests a ready crop or clears a withered one;
the hoe tills, or clears a withered crop. Clearing a withered crop hands out nothing, fires no On
Harvested and takes the fertilizer away.

### Tool results

Each use, and each Farm Area node, returns one of these; the HUD shows its words when it isn't
Done. Refilled, Petted, Collected, Filled, Placed and Picked Up are successes too: test for the failure you mean, not
for Done. A refused cast, and a use of a Farm Usable, report Coord 0, 0.

| Result | The HUD says | When |
|---|---|---|
| Done | | It worked, including clearing a withered crop. |
| No Target | Nothing to work on here | No tile is targeted. |
| Out Of Reach | Too far away | The server found the tile's centre beyond Max Reach plus one tile, a Farm Usable beyond Max Reach plus 2 m, or a cast's landing beyond the rod's reach. |
| Not Tilled | Till the soil first | Watering, planting or fertilizing plain ground, or **Clear** on it. |
| Already Watered | Already watered today | The can targeted a wet tile. No water was spent. |
| Already Tilled | Already tilled | The hoe on tilled, empty soil. |
| Occupied | Already done here | Planting on a crop, the hoe on a crop that isn't withered, or fertilizing twice. |
| No Crop | Nothing growing here | The hand on a tile with no crop. |
| Out Of Season | It won't grow this season | Planting a crop out of its seasons. |
| Not Ready | Not ready yet | The hand on a growing crop. |
| No Seeds | No seeds | No seed selected, a crop with no stages, a seed not in the server's **Seeds**, or your inventory refused the seeds. |
| No Item | None left | Your inventory refused the fertilizer or a feeder's feed, or the produce was already taken. |
| Can Empty | The can is empty | Watering with an empty can. |
| Refilled | Can refilled | The can aimed at a Fishing Water that refills it. |
| No Tool | You don't have that tool | The server's Farmer Component lacks the tool a client used. |
| No Water | Cast onto water | A cast that lands on no Fishing Water. |
| No Fish Table | This water has no fish table | A cast onto a Fishing Water with no Fish Table. |
| Nothing Bites | Nothing bites here now | A cast onto water where no fish of its table can bite now. |
| Petted | It's happy | An animal petted. |
| Already Petted | Already petted today | An animal petted twice in a day. |
| Collected | Collected | An egg picked up or a cow milked. |
| Filled | Feeder filled | A feeder topped up. |
| Already Full | The feeder is full | Filling a full feeder. |
| Placed | Set down | A planter set down. |
| No Room | No room for it here | A planter off level ground, on a field or water, or against something; a crop planted within a tree's Spacing. |
| Picked Up | Taken up | A planter taken back up. |
| Not Empty | Something's growing in it | Taking up a planter with a crop in it. |

## Fishing

**Fishing Water** is a box placed where water is, 10 m square and 2 m deep as placed. The top of
the box is the surface the bobber floats on; a cast lands anywhere inside the box seen from above.
The plugin draws no water, so it goes with your own. Its **Fish Table** says what bites there, and
**Refills Cans**, on by default, lets the watering can fill. Its **Glint** shows where it can be
fished or a can filled: over the box's centre unless you move it, and at play at least 40 cm over the
surface. **Fish Shadows** (4) of its table's fish swim **Shadow Depth** (18 cm) under the surface,
and one turns to the bobber before a bite; 0 for none. Its **Display Name** names it in the fish
book. Saving the level checks each Fishing
Water: one with no table is an error, or a warning when it refills cans, as a well does.

A **Fish** (**Miscellaneous > Data Asset > Fish**):

| Field | What it is |
|---|---|
| Display Name, Item Id, Mesh | Its name, what a catch hands out, and its look. |
| Size Min, Size Max | Its size in cm, rolled per catch; 20 to 40 by default. |
| Icon | Its picture, square, for a fish book or a catch; none by default. |
| Strength | How hard it pulls, 0 to 1; 0.4 by default. |
| Stamina | Seconds of reeling in the good band that tire it out; 5 by default, at least 0.5. Slack in the band tires it half as fast ([how](concepts.md#fishing)). |
| Bite Window | Seconds a bite lasts for the hook; 1.2 by default, at least 0.2. The server allows 0.3 s more for the click to reach it. |
| Seasons | When it bites; none is every season. |
| Hour From, Hour To | The hours it bites between, 0 to 24 by default. Hour To itself is out. From above To runs over midnight (18 to 6); From equal to To never bites. |
| Weather | Any (the default), Clear or Rain. |

**Why No Bite** (Season, Hour, Raining) says why the fish wouldn't bite in that season, hour and
weather: "Not in Winter", "Only from 20 to 5", "Only in the rain" or "Only in clear weather". It
is empty when it would. **Can Bite** gives the same answer as true or false.

A **Fish Table** (**Miscellaneous > Data Asset > Fish Table**) lists **Entries**, each a fish, its
**Weight** (1 by default) among the fish that can bite at the cast, and a **Bait** that draws it:
its weight times **Bait Favour** (3) with that bait on the hook, or with **Needs Bait** only then; and **Min Wait** and **Max
Wait** (1 and 3 by default), the seconds from the bobber landing to a bite. A fish of Weight 0
never bites. If no fish can bite at the cast, the server refuses it: no line goes out, and the HUD
says "Nothing bites here now". `Fish.Table` says why.

Saving a fish checks it: no Item Id, or Size Max below Size Min, is an error. Saving a table
checks it too: an entry without a fish, or Max Wait below Min Wait, is an error, and no entries at
all is a warning. A Fishing Water without a table gives no bite; saving the map makes that an error,
or a warning for one that refills cans.

The plugin's `Data/Fish` holds ten sample fish and two tables, `DA_FishTable_Pond` and
`DA_FishTable_River`, listed in [Crops and fish](crops-and-fish.md#fish).

The **Fishing Component** goes on the pawn beside the Farmer Component, which drives it while the
rod is out.

| Field | Default | What it is |
|---|---|---|
| Min Cast, Max Cast | 300, 1400 cm | How far a cast flies, from a tap to a full charge. |
| Walk Away | 300 cm | How much farther from the bobber than she cast from the angler may walk before the line is reeled in, lost as Cancelled. |
| Sweep Charge | on | Holding past full power brings the marker back towards you, then out again. Turn off to hold at maximum distance. |
| Charge Time | 1 s | The hold to a full charge, at least 0.1 s. |
| Hand Socket | `hand_r` | The socket the rod goes on. |
| Safe Min, Safe Max | 0.25, 0.8 | The safe tension, where the bar is green and the fish tires. |
| Reel Rate, Slack Rate | 0.7, 0.55 | How fast reeling raises the tension and slack lowers it, per second. |
| Baits | none | The bait item ids E picks between with the rod out, after none. One is taken from the inventory at each cast. |
| Approach Time | 2.5 s | How long before a bite a fish shadow turns to the bobber. |

How the reel plays is in [Concepts](concepts.md#fishing).

| Node | What it does |
|---|---|
| Use Pressed, Use Released | As the farmer's, for a game that drives fishing alone. Such a game calls **Set Rod Out** itself. Its catches reach your inventory, and its refused casts (No Water, No Fish Table, Nothing Bites, Out Of Reach) reach **On Tool Used**, only through a Farmer Component on the same actor. |
| Cancel | Reels the line in. Clicking while the line is casting or waiting does the same. |
| Set Rod Out | Shows or hides the rod. Hiding it reels the line in. |
| Get State | Idle, Casting, Waiting, Bite or Reeling. |
| Is Charging, Get Charge | A cast's charge, 0 to 1. |
| Get Tension, Get Reel Progress | The reel's tension and how tired the fish is, 0 to 1, on the angler's machine only. |
| Preview Cast | Returns Target and a result (Done, No Water, No Fish Table or Nothing Bites). Checks season, weather, hour and selected bait without taking anything. The server checks bait inventory when you cast. |
| Get Cast Target | Where a cast would land now, and whether that is fishable water. |
| Get Water | The water the line is in. |
| Cycle Bait (Step), Get Selected Bait | The next cast’s bait, or None. Bait stays locked while the line is out. |
| Is Fish Near | A fish is coming to the bobber, its bite Approach Time away or on. |
| Get Book, Set Book | The angler's catches, a record per fish: its count and biggest. Set Book, on the server, puts a saved one back. |
| Fish Book | Under Farming\|Fishing: a page per fish the level's waters hold, with the angler's count and biggest, the waters, when it bites, its bait and its **Share**: its weight over its table's, 0 to 1, in the water where that is most. |
| Bites When | When a fish bites, in words. |

| Event | When |
|---|---|
| On State Changed (State) | Every change, on every machine. |
| On Bite (Fish) | A bite, on the angler's machine. |
| On Fish Caught (Fish, Size Cm) | A catch, on the server and the angler's machine. The size is to 0.1 cm. |
| On Fish Lost (Why) | Missed, Snapped, Cancelled (reeled in, the rod put away or walked off) or Escaped (a landing the server found too quick), on the server and the angler's machine. The HUD says nothing for Cancelled. |

A line is cancelled when the player switches tools, and when a reel lasts over 90 seconds.

## Animals

An **Animal** data asset is a kind of animal; a **Farm Animal** actor is one of them.

| Asset field | Default | What it is |
|---|---|---|
| Display Name | | Its kind's name, for the HUD. |
| Mesh | none | A skeletal mesh facing +X, its feet on the origin. |
| Animations | none | An in-place animation for each mode: Idle, Walk, Graze, Eat, Happy, Sleep. Idle stands in for a missing one; Happy plays once, the rest loop. |
| Walk Speed | 60 cm/s | Its walk's speed, to match the animation's stride. |
| Extent | 25, 15, 20 cm | Its body's half length, width and height, for the farmer's reach. |
| Blocks Players | off | On: players walk round it, not through it. |
| Produce Item Id, Produce Name | | What it gives, to the inventory and the HUD. |
| Produce Days | 1 | Fed days before it gives again. |
| Laid Mesh | none | Its produce laid by the pen's home to pick up, like an egg; none, it's collected from the animal, like milk. |

Saving the asset checks it: no mesh, or an animation for another skeleton, is an error in the
Message Log, an empty Produce Item Id a warning.

| Actor field | Default | What it is |
|---|---|---|
| Animal | none | Its Animal asset. |
| Name | its kind | Its own name, "Daisy". |
| Pen | the one it stands in | Where it roams. Without one, it keeps within 4 m of where it began, eats only through **Feed**, and sleeps and lays where it stands. |
| Start Affection | 0 | 0 to 10. |
| Animal Id | the actor's name | The key its care is saved under. |

An animal roams its pen, walks to the nearest feeder with feed until it has eaten for the day,
sleeps at the pen's home from its **Bed Hour** to the **Wake Hour**, and plays Happy as
it's petted. Petting, once a day, adds a point of affection; what midnight does, and the quality
affection gives, are in [Concepts](concepts.md#a-day).

| Node | What it does |
|---|---|
| Get Animal Name, Get Animal Id, Get Mode, Get Care | Who it is, what it's doing, and its care: affection, fed days, fed and petted today, produce ready. |
| Feed | Fed for today without a feeder. Server only. |
| Place At (Location, Yaw, Seconds) | Stands it there for Seconds, for a cutscene or a quest, then it goes on. Server only. |
| On Produced (Animal, Quality) | It gave: laid, or ready to collect. On the server. |

**Animal Pen**: its **Bounds** box, its **Home** and **Home Radius** (80 cm), its **Bed Hour** (20);
**Get Feeders** lists the feeders inside it. **Feeder**: **Capacity** (6) portions, **Start
Portions** (0), **Feed Item Id** (`Hay`) taken from the inventory a portion, **Feed Name**, and
**Feeder Id** (the actor's name), the key its portions are saved under; **Get Portions** and **Set
Portions**. **Farm Produce** is what's laid, spawned by the plugin.

**Farm Usable** is the interface the hand uses: **Get Farm Use** (the action played, None for
nothing to do), **Get Farm Use Text** (the HUD's line) and **Farm Use** (on the server, returning a
[tool result](#tool-results), run even when Get Farm Use says None). Implement it on anything of
your own the hand should use, and give that a component of object type WorldDynamic that answers
queries: the hand finds nothing else. The hand takes it before the tile it stands on. The client
picks it and the server uses it, so one spawned at run time must replicate.

## Sprinkler and Greenhouse

| Sprinkler | Default | What it is |
|---|---|---|
| Range | 1 | Tiles each way it waters: 1 the 3 x 3 round it, 2 the 5 x 5. |
| Hour | 6 | When it waters each morning. |
| Spray Time | 8 s | How long it's seen spraying. |
| Sprinkle, Covers (Area, Coord), Is Spraying | | Waters now, server only, returning how many tiles it watered; whether a tile is in reach; whether it sprays now. |

| Greenhouse | Default | What it is |
|---|---|---|
| Bounds | | Its inside, from its floor. |
| Season | Summer | The season its tiles grow in. |
| Waters | on | Its tiles watered each morning. Rain never reaches them; with this off they're watered by hand alone. |
| Contains (Location) | | Whether a point is inside. |

On the farm, **Find Greenhouse At** and **Get Season At** give the greenhouse and season at a
point, and **Get Animals** every animal.

## Inventory

The server checks for **Farm Inventory** on the pawn, its controller and its player state.
If none implements the interface, it checks their actor components in the same order.
The first match handles both functions.

| Function | What it does |
|---|---|
| Add Farm Item (Item Id, Count, Quality) | A harvest, catch, egg or milk arrives. Quality is 0 to 2 for crops and produce and the size rounded to whole cm for fish, whose Count is 1. It can't refuse: the crop is picked and the fish landed either way. |
| Consume Farm Item (Item Id, Count) | Seeds or fertilizer used, one at a time, a feeder's feed, a bait at a cast or a planter set down. Return false to refuse the use. |

Without an implementation, seeds, fertilizer and feed are unlimited and items leave through the
events alone. An empty **Seed Item Id**, **Fertilizer Item Id** or **Feed Item Id** makes that use
free even with one, and the server's Output Log warns of it once a player for each crop, once for fertilizer and once for feed. A catch reaches the inventory through the Farmer Component on the angler's actor.

## UI

The HUD is **Farm HUD**, a C++ widget: the date, the tool bar, the targeted tile, messages, the
bite prompt and the tension bar. To restyle it, make a Widget Blueprint whose parent is Farm HUD
and lay it out in the designer; name a part `DateText`, `ToolText`, `TargetText`, `MessageText`,
`BiteText`, `BarText` (text blocks) or `TensionBar` (a progress bar) and the HUD fills it in;
`ToolBar`, a panel, gets a slot per tool with its icon and key, and `WaterBar`, a progress bar,
the can's water while it's held. `CropCard` shows beside the targeted crop, moved to its right
on screen in a canvas panel, with `CropName`, `CropStage`, `CropBar` (how far it has grown) and
`CropLines`, a panel filled with a row per line: an icon and its text, amber for a crop about to
wither. Override **Make Crop Lines** to change the lines; the tension bar doubles as the charge meter.
`BarText` shows whether to release a cast and why it might fail. While reeling, it shows
the catch percentage and **Slack / Hold**, **Good** or **Tight / Release**. `TensionBand`, a horizontal box over the bar, gets a mark from **Safe Min** to **Safe Max**.
The HUD updates on the plugin's events, and its prompts name the keys of the device last used
(**Key Text** gives an action's). Any part can be left out. Override **Make Tool Text** and **Make Target Text** to change only the words. Set the
Widget Blueprint as **Hud Class**, or turn off **Show Hud** and build your own from the nodes
above. A message stays **Message Seconds** (2) on screen, and the date gets "(rain)" while it
rains.

## Save

| Node | What it does |
|---|---|
| Capture Farm | The farm ([what it holds](concepts.md#what-is-saved)) as one Farm Save (the **FFFarm Save** type) to keep in your own save game. Save on the server. Client snapshots only contain replicated data. If Area Id Conflict is true, keep the previous save. |
| Restore Farm | Puts a Farm Save back and returns whether it did. Planters set down are set down again, and the host's fish book put back. An outdoor field with Grow While Unloaded resets if absent from the snapshot. Other loaded fields, animals and feeders keep their state if the snapshot omits their IDs. Conflicting field IDs can make the restore fail. [Older saves](how-to.md#upgrade-an-existing-save) keep absent fields dormant until a placed area with that explicit ID returns. The produce on the ground is replaced by the save’s, and a crop that fails to load leaves its tile tilled and empty. Server only: on a client it returns false. |
| Save Farm To Slot, Load Farm From Slot (Slot, User Index) | Store or restore a farm in a plugin save slot. Call both in single player or on the server. Both return false on a client. User Index defaults to 0. |

Crops are saved by reference, so a renamed crop asset needs a redirector to load. Blueprint can
read Day, Hour, Raining and Area Id Conflict. Restore Farm fires On Tile Changed for every tile the field held before or holds after, on the server at once and on clients as the tiles arrive.

## Glint

**Glint**, a component: a small sparkle on what the player can harvest, fish or use, shown while
the player's view is within **Range** of it. It twinkles on a beat of its own.

| | Default | |
|---|---|---|
| Glint On | on | Off hides this one. **Set Glint On** changes it in play. |
| Range | 1500 cm | How near the view comes before it shows. |
| Size | 16 cm | |
| Color | warm gold | |
| Is Glint Shown | | Whether it shows now. |

**Glints**, each local player's subsystem (**Get Glints** from its player controller):

| Node | What it does |
|---|---|
| Set Glints Shown, Are Glints Shown | Every Glint this player sees, on or off; it starts as the settings' **Glints**. |

## Console commands

Typed in the console (<kbd>&#96;</kbd>) in Play. The `Farm.*` commands run on the server or in a
single player's game; typed on a client, they only log "Farm commands run on the server, in a game
or PIE world." `Fish.Table` and `Farm.Glints` run on any machine. They write to the Output Log under `LogFarming`,
and none of them exist in a Shipping build.

| Command | What it does |
|---|---|
| `Farm.Day [Count]` | Moves the clock on whole days of 24 hours, 1 by default, to the same hour. |
| `Farm.Season` | Moves on to the next season's first morning, at the Wake Hour. See [what happens each day](concepts.md#a-day). |
| `Farm.Hour Hour` | Moves the clock on to that hour (0 to 23.99), the next day's if it has passed, which starts a day. Without an hour it does nothing. |
| `Farm.GrowAll` | Brings every crop in loaded fields to its ready stage, including withered crops. |
| `Farm.Rain [0/1]` | Stops (0) or starts (1, the default) the rain. Starting it waters every tilled tile not under a greenhouse. |
| `Farm.Glints 0` or `1` | Hides or shows the player's glints. |
| `Farm.FeedAnimals` | Feeds every animal for today and fills every feeder. |
| `Farm.Sprinkle` | Every sprinkler waters now. |
| `Fish.Table` | Logs every water's fish, and why each won't bite now. |

The **Gameplay Debugger** (the **'** key in Play) has a **Farming** category: the date and
weather; each area's tilled, planted, ready, withered and watered tiles; the player's tool, can and
seed; each animal's mode, care and produce, and each feeder's portions; and, while fishing, the water's fish and why the others won't bite.
