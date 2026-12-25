---
layout: guide
title: "Concepts · Farming & Fishing System"
nav: Concepts
order: 5
permalink: /docs/farming-fishing/concepts/
description: "How Farming & Fishing System fits together: the calendar, fields and tiles, crops, tools, fishing, what a day does, what runs on the server and what is saved."
---

# Concepts

How the parts fit together and why, and the words the other pages use.

## The parts

| Part | What it is | Where it lives |
|---|---|---|
| **The farm** | The calendar, and the list of fields and waters in the level. **Get Farm** returns it. | A world subsystem, one per game or Play world; there is none in the editor's world. Its clock runs on the server. |
| **Farm Area** | A field: the ground under its box, cut into square **tiles**. | An actor you place, or spawn. |
| **Crop** | What grows: seasons, stages, yield. | A data asset. |
| **Farmer Component** | The player's tool bar, the targeted tile, the watering can, the seeds. | On the player's pawn. |
| **Fishing Water** | Where fish bite: a box whose top is the water's surface. | An actor you place over your water. |
| **Fish**, **Fish Table** | A fish and when it bites; the fish of one kind of water and how often each bites. | Data assets. |
| **Fishing Component** | The cast, the bite and the reel. | On the player's pawn, beside the Farmer Component, which drives it while the rod is out. |
| **Farm Animal**, **Animal Pen**, **Feeder** | An animal, of a kind an **Animal** data asset describes; where it roams and sleeps; what it eats from. | Actors you place. |
| **Sprinkler**, **Greenhouse** | Water each morning; a season and water of its own. | Actors you place. |
| **Planter** | A pot or a raised bed: a small field of its own, tilled already. | Set down by players, or placed; a data asset per kind. |
| **Farm Inventory** | Transfers items between the farm and your game. | An interface on the pawn, controller, PlayerState or a component on one of them. |
| **Farm HUD** | The date, tools, targeted tile, messages, bite prompt and tension bar. | A widget per local player. |

The plugin draws no ground, water, sky or weather of its own: it lays tiles on your ground,
floats the bobber on your water, and tells your sky and weather what time and weather it is.

## Tiles

A tile is a square of a field, **Tile Size** wide (100 cm by default), named by its **Coord**:
its column and row in the field's grid. Tiles start as plain ground and become something only when
tilled; a tilled tile holds at most one crop. Each tile is laid on the ground found between the top
and the bottom of the field's box, so fields follow landscapes and slopes. The ground under a tile
is found once and kept, and again when the field moves.

Soil and crops are drawn as instanced meshes. The soil scales with **Tile Size**; crops stand
upright at their own size, turned only about the vertical.

## A day

The calendar counts hours, days, seasons of **Days Per Season** days, and years of four seasons.
At midnight, on the server, a new day starts:

1. The weather for the day is rolled: rain at **Rain Chance** outside winter. **On Rain Changed**
   fires if it changed.
2. A crop out of its seasons withers, ready or not, watered or not: a new season can end a crop.
   A perennial rests instead, its fruit falling back to its Regrow Stage. Under a greenhouse, the
   season is the greenhouse's.
3. Each growing crop that was watered moves on a day in its stage, and to the next stage once it
   has spent that stage's **Days** there. One that was dry counts a dry day instead, and withers
   after **Dry Days To Wither** of them in a row; a dry perennial only waits.
4. A ready crop waits for its harvest without water.
5. Every tilled tile starts the day dry, or watered if it rains; under a greenhouse, rain doesn't
   reach it, and it starts watered if the greenhouse's **Waters** is on.
6. A hungry animal can still take an available portion from its pen before the daily check.
   Fed animals count a day toward **Produce Days**. Unfed animals lose a point of affection.
7. **On Day Started** fires, and **On Season Changed** on a season's first day.

So a crop grows only on days it was watered by midnight. The last stage's **Days** is never used:
a crop whose other stages' **Days** add up to 3 is ready on the third morning after planting, if
watered each day. Rain that starts during the day waters every tilled tile not under a greenhouse at once; rain that
stops dries none. Sprinklers water their tiles at their **Hour**, including when
**Advance Time** crosses several days.

For example, `Farm.Day 3` crosses three midnights. A stocked pen can feed its animals
on each of those days, so leave enough portions for the whole interval.

## Quality

A harvest's quality is 0, 1 or 2: one point for a crop watered on at least nine days in ten of its
growing, one for a fertilized tile. Your inventory gets it with the item; what it means (a better
price, a star) is your game's. An egg takes its quality from the hen's
affection as it's laid, milk from the cow's as it's milked: 1 from 4, 2 from 8.

A harvest of a crop that doesn't regrow takes the crop and leaves the soil tilled. A regrowing
crop keeps its fertilizer through its harvests and counts its watering again from zero after each;
the fertilizer goes when the crop is cleared or harvested for good.

## Fishing

A cast flies straight the way the farmer aims (where the player looks, as [In Front](how-to.md#target-from-above-or-through-the-eyes)
picks its tile), from **Min Cast** (300 cm) for a tap to **Max Cast** (1400 cm) for a full charge, and
only lands on a Fishing Water. Holding past full power moves the marker back towards the
player, unless **Sweep Charge** is off. Call **Preview Cast** to check the target without
consuming bait. The server confirms the cast on release.

| State | What's happening | The player |
|---|---|---|
| Idle | No line out. | Holds to charge a cast. |
| Casting | The bobber is flying, for 0.6 s. | Clicks to reel in. |
| Waiting | The bobber floats; a bite comes **Min Wait** to **Max Wait** seconds after it lands. | Waits, or clicks to reel in. |
| Bite | A fish has taken it, for its **Bite Window**. | Clicks to hook it. |
| Reeling | The fish fights on the tension bar. | Holds to reel, lets go for slack. |

Walking off ends it in any state but Idle: once the angler is **Walk Away** (300 cm) farther from the
bobber than she cast from, the server reels the line in, lost as Cancelled, a fish on it too.

The fish that bites is drawn at the cast, from the water's table, among those whose season, hours
and weather match at that moment, by their **Weight**; a fish of Weight 0 never bites. If none
matches, the server refuses the cast: no line goes out, and the HUD says "Nothing bites here now".

While reeling, the tension rises as the player reels and falls with slack, and the fish pulls it up
in gusts by its **Strength**. Between **Safe Min** and **Safe Max**, the band marked on the bar,
the bar reads Good and the fish tires: a second of its **Stamina** each second the player reels,
half that with slack. Above the band, **Tight / Release** warns that the line
will snap if the bar fills. Below it, **Slack / Hold** means the fish is recovering half a second
of stamina per second. The catch percentage tracks how much stamina the fish has spent.

A line out is reeled in when the player switches tools, and called off when a reel lasts over 90
seconds.

{% include figure.html src="reel.jpg" alt="A fishing line runs to the bobber in the example pond. The meter shows tension and the catch percentage." caption="Hold to raise tension, release to lower it. The catch percentage rises while the bar stays in the band." %}

## Who runs what

The server owns the farm, and players' machines show it.

- **On the server:** the clock and the weather, every tile's changes, the tool uses (the server
  checks the distance to the tile, and that the tool and the seed are the player's), the fish that
  bites and when, whether a catch was played fairly, and every inventory call.
- **On the player's machine:** the targeted tile and its highlight, the input, the HUD, the
  charge of a cast and the reel itself, which the server then judges: a catch landed in less than
  0.8 times the fish's **Stamina** in seconds is refused, and the fish gets away.
- **Replicated to everyone:** the calendar, the tiles, the animals' moves and care, the
  feeders' portions, the laid produce and the sprinklers' spray, each player's selected tool and seed and its **Seeds**, and
  the fishing state, so every player sees others' fields grow and lines go out. The can's water
  reaches only its own player, and the **Tools** list isn't replicated at all.

A dedicated server draws nothing: no soil, crops, held tools, rods or lines.

At scale: a field of 1,024 crops in the demo, planted in 9 ms, holds the game thread at 2.7 to
3.2 ms a frame against 2.2 ms without it, and 3.6 ms as a new day grows every crop (Ryzen 9 9950X,
RTX 4060).

Where each event fires:

| Event | Fires on |
|---|---|
| On Day Started, On Season Changed, On Rain Changed | every machine; on a client, Restore Farm's only when the restored day differs |
| On Tile Changed | every machine |
| On Tool Used, On Harvested | the server and the player's machine |
| On Tool Changed | every machine, and once as play begins |
| On State Changed (fishing) | every machine |
| On Bite | the angler's machine |
| On Fish Caught, On Fish Lost | the server and the angler's machine |
| On Produced (animal) | the server |

The [reference](reference.md#calendar) says in what order a client gets the calendar's events.

## What is saved

**Capture Farm** takes the day, the hour, whether it rains, and every field's tilled tiles with
their crops, stages, watering, fertilizer and withering, keyed by each field's **Area Id**; every
animal's care by its **Animal Id**, every feeder's portions by its **Feeder Id**, the produce
lying on the ground, the planters players set down, and the host's fish book. Save each player’s inventory, tools and can separately. The demo also saves the host’s
basket, first-day tasks and water count. A paused clock needs to be paused again after loading.
For [streamed outdoor fields](how-to.md#grow-crops-while-indoors), the server also keeps
the field’s placement with its tiles. The crop uses yesterday’s watering at midnight,
then starts the new day wet if it rains. A shower during the day waters it too.

See [Save and load the farm](how-to.md#save-and-load-the-farm).
