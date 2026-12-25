---
layout: guide
title: "Troubleshooting · Building & Housing System"
nav: Troubleshooting
order: 7
permalink: /docs/building-housing/troubleshooting/
description: "Fixes for the usual problems with Building & Housing System: B doing nothing, a ghost that stays red, costs not taken or not met, houses that aren't the player's, saves, prefabs, packaging, and questions on Blueprint, the kit and the grid."
---

# Troubleshooting

For a placement issue, start with the reason under the preview.
For a custom HUD, read **Get Aim > Verdict > Why** or listen for **On Refused**.
[Concepts](concepts.md#the-builder) explains how the preview works.

## The plugin isn't in the Plugins window

It isn't installed to that engine version. In the Epic Games Launcher's **Fab Library**, click
**Install to Engine** for the version your project uses, then restart the editor.

## <kbd>B</kbd> does nothing

- **No builder.** The player's pawn, controller or player state has no **Bld Builder**: add one
  ([Quickstart](quickstart.md#1-give-the-character-a-builder)).
- **No catalog.** The builder's **Catalog** is empty, so there's nothing to build. Set it to
  `DA_BldCatalog` or your own.
- **Your input takes the key first.** Your own mapping context has <kbd>B</kbd> at a higher
  priority. Raise the settings' **Input Priority**, or change the plugin's keys.
- **Your game binds input itself.** With **Bind Default Input** off, call **Toggle Building** and
  the rest from your own actions.
- **The game's input mode is UI only.** Keep it **Game Only** or **Game and UI**.

## The ghost stays red

Try an empty stretch of level ground first. Select a foundation and aim a few steps
ahead. If that works, compare the failed placement with these examples.

- **"Too far away"**: the aim is beyond **Reach** (1000 cm in the settings) from the pawn.
- **Aim at the rim to extend the floor** means you’re targeting an occupied foundation.
  Aim at its outer edge to extend into the next cell.
- **Aim at a floor edge or wall top** appears when a wall lacks support.
  To add a roof or upper floor, start on a wall on the storey below.
  See [Support](concepts.md#support) for overhang limits.
- **"It needs ground under it"**: the ground is more than **Foundation Depth** (150 cm) below the
  foundation, or there's no ground with collision under it.
- **"Something is in the way"**: another actor overlaps the piece's box. A mesh's collision
  larger than it looks blocks too; a piece's own **Extent** narrows its box.
- **"You can't build here"**: **Require Zone** is on and there's no **Bld Zone** here, or it's
  another player's.
- **"It isn't yours"**: see the next answer.

## "It isn't yours" on a house

The house is someone else's, or nobody's: a prefab spawner's house has no owner unless its
**Owner Id** gives one. Set its **Access** to **Build** for anyone to build on it, or **Set Owner
Id** on the building for one player. A new foundation laid within **Join Distance** (300 cm) of a
house joins that house, so it asks the same: lay it further away for a house of your own.

## Pieces cost nothing

The builder found no **Bld Cost Payer**, or **Creative** is ticked on it. The payer must be the
pawn, its controller or its player state, or a component on one of them, with the interface
added in **Class Settings > Implemented Interfaces** ([how-to](how-to.md#make-pieces-cost-items)).

## No materials account available

With **Require Payer** on, the builder refuses paid pieces until it finds a
**Bld Cost Payer**. Check the pawn, controller and player state, including
their components. **Creative** overrides this rule.

## "Not enough materials" while the player has them

- **The names differ.** A cost's **Item** is a name, matched by your **Has Items**: the kit's
  pieces cost `Wood` and `Stone`. Map those names to your items, or change the pieces' costs.
- **On a client only.** The player's own machine asks **Has Items** too, to colour the ghost.
  Replicate the counts it reads to the owning player.

## A piece appears, then goes

On a client, the server refused it after the player saw it go in: the builder's **On Refused**
says why. Most often the server's payer holds less than the client's, or another player built
there first.

## Load Buildings returns false

If a saved piece definition is missing, the current buildings stay in place.
Read the Output Log for the missing name before saving over that slot.

- **Load Buildings** runs only on the server.
- A piece is found by its asset's name in the builders' catalogs and the settings' **Catalogs**.
  If no player has joined yet as the save loads, or a piece's catalog is one no builder carries,
  add the catalog to **Catalogs**. A piece asset renamed since the save isn't found.

## Houses aren't their owners' after loading

Owners are kept by **Get Player Id**: the player state's unique id, else its name. Without an
online subsystem that keeps ids from one session to the next (in the editor, on a LAN), the ids
change. Override **Get Player Id** to return your game's own account id.

## The prefab spawner places nothing

- Its **Prefab** is empty, or the prefab's building is: **Store in Prefab** fills it, and the
  asset has to be saved after.
- A save was loaded and **Skip If Loaded** is ticked: the save holds the buildings.
- The prefab's **Catalog** doesn't hold its pieces.

## The packaged game is missing pieces

A catalog loaded by path may work in the editor and be absent from a packaged
game. Add it under **Project Settings > Plugins > Building & Housing > Catalogs**
and package again. The plugin includes those references, the ghost material and
the widgets named in its settings.

## "Unable to load plugin" in a packaged Blueprint project

The plugin is in the project's `Plugins` folder without `"EnabledByDefault": false,`. See the tip
in [Install](install.md#use-it-from-c).

## Questions

**Blueprint or C++?** Either. Every node on these pages is Blueprint; the C++ is the same calls.
C++ projects add the module to their `Build.cs` ([Install](install.md#use-it-from-c)).

**Can I change the grid?** Yes, with **Cell Size** and **Storey Height**, for pieces of your own
made to it. The kit's are made for 200 and 280.

**Can I ship the kit's pieces?** Yes: the meshes, icons, pieces and prefab are yours to use in
your game, changed or not.

Something else? Ask in the listing's comments on Fab, or write to
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com) with your engine version, what you did and
what happened.
