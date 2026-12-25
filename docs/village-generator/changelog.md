---
layout: guide
title: "Changelog · Procedural Village Generator"
nav: Changelog
order: 10
permalink: /docs/village-generator/changelog/
description: "The versions of Procedural Village Generator and what each one changed."
---

# Changelog

Each version, newest first. [Install](install.md#update-it) says how to update.

## 1.2.3

- Linux is no longer supported. The plugin runs on Windows and Mac.
- Features and content are the same as in 1.2.2. Existing projects and saves need no changes.

## 1.2.2

- Dynamic navigation keeps paths clear of each open door panel. This addresses
  the pause at the entrance in [Beds and jobs](residents.md#place-ada-and-ben).
- Characters no longer step up automatically onto solid [furniture](kit.md#furniture)
  such as baskets. Floors and stairs keep their normal behaviour.
- Older bakes keep their furniture settings. [Back up your level before rebaking](install.md#update-it).

## 1.2.1

- The demo builds a finer navigation mesh so villagers can cross narrow thresholds.
  Doors start opening earlier to leave room for people walking out.
- Changing the seed several times in a row no longer leaves villagers waiting
  for paths from earlier layouts.
- Villagers steer around one another. If two people get stuck, a villager can step
  aside into a clear space and try the original route again.
- The [doorway example](troubleshooting.md#villagers-stay-outside) gives the mesh
  settings and villager dimensions for projects with similar steps and doors.

## 1.2.0

- L- and T-shaped roof sections meet along the hips and valleys.
- **Get Building Entrance** returns an outside destination and facing direction.
  A place’s **Approach** accounts for the village’s world position and rotation.
- **Village Points** includes **BuildingId** and **PlaceIndex** for linking PCG points
  to layout data. The existing **Id** attribute is still available.
- SaveGame archives preserve pins and cleared spaces. Async builds keep their type
  and kit assets available until the layout completes.
- Kit validation reports duplicate styles and spans.
- The demo includes a plan with selectable buildings. Visit an entrance, try
  another layout or switch styles while keeping the seed.
- Projects without Third Person characters use stand-in travellers in the demo.

**Updating existing projects.** If your game has been adding the village’s offset
or rotation to **Approach**, remove that extra transform. Check a doorway in a
village placed away from the world origin.

## 1.1.0 (November 2026)

- **Drawn by hand**: **Draw Outline** puts a closed spline round the village; its houses and
  fields keep inside it. **Add Quarter** draws a named quarter, its houses of the ring you give it
  or kept clear; **Draw Stream** draws the stream. Each rebuilds the village a moment after you let
  go of a point, as do your road splines now.
- **Quarters**: named slices of the village in a type's **Quarters**, turning with each seed's
  roads, each an area (`Quarter:<Name>`), its buildings' **Quarter**; roles placed by **Where**
  **Quarter**.
- **Walls**: a type's **Walls**, **Wall Around** (the village, its core or a quarter), **Wall
  Gap**, **Tower Turn** and **Tower Spacing**: runs, piers, towers, gates where the roads cross with
  their leaves open, and the area `Walled`. The kit's **Defences**, with a palisade and a stone
  town wall in the stylized kit.
- **A stream**: a type's **Streams** and **Stream Bend**, or a drawn one; a stone bridge for a main
  road, planks for a lane, a ford for a path; up to four `Fish` places along it; the area
  `Stream`. The kit's **Water** pieces.
- **A mill**: a role **Where** **Stream**, its race on the wall facing the water, its wheel
  turning, leats from the stream and back.
- **Roofs**: hips, dormers and porches, by a ring's **Hipped**, **Dormers** and **Porches** or a
  role's **Hipped**, **Dormers** and **Porch**; the kit's **Hip Roof**, **Dormer** and **Porch**.
- **New roles in `DA_VG_Village`**: a manor in the middle ring (hipped, dormers, a porch), a mill
  by the stream, and a windmill by the fields. **Where** gains **Quarter**, **Stream** and
  **Fields**.
- **Turning parts**: the kit's **Turning** puts a part on a host mesh's socket, turning in the
  editor and in play, and when baked.
- **Lights by the hour**: the village's **Hour**, **Dusk Hour**, **Dawn Hour** and **Twilight**,
  **Set Hour** and **Get Night**. At night the windows glow and the lamps along the roads are lit.
  The kit's **Night** materials and parameters.
- **A Landscape under it**: **Level Landscape**, in the editor, levels the ground under the
  buildings and across the roads and paints the roads, yards and square, and puts it back when
  unticked, cleared or deleted.
- **PCG**: **Village Clearance** keeps points off the water and the walls (**Water**, **Walls**).
- **Areas** can be polygons, with their **Points**.
- **Baking** adds the stream and the turning parts as an actor each.
- Data Validation names a kit's wall without a name or run, a **Turning** entry missing its host,
  part or socket, and a type's role in a quarter it hasn't.
- **Spawn Rules** stand a character on the ground by its capsule's half height; it was put in the
  ground and pushed out.
- `Village.Debug` draws an area's outline wider the bigger the area is, so the quarters' and the
  village's read from over the whole village.

The plugin's `DA_VG_Village` now has a manor, a mill and a windmill, so a seed of it lays out a
different village from 1.0.0's. A type of your own, without those, lays out as it did. The mill is
built only where there's a stream, and the plugin's type has none.

## 1.0.0 (November 2026)

Unreal Engine 5.6, 5.7 and 5.8, on Windows, Mac and Linux. The first release:

- villages laid out from a seed: an outline of its own for each seed, two to four roads out of a
  square or your own road splines, lanes, plots along them, a market square, fenced yards, fields,
  a meadow and pine woods round the rim;
- houses from modules on one grid, one to three storeys, rectangles, L and T shapes, on
  foundations to the ground with stoops before their doors, and a church of a nave and tower with
  arched windows, a belfry and a spire;
- houses you walk into: doors that open for whoever comes near and shut after, opened and shut from
  Blueprint on the server and replicated, with On Door Changed on every machine; floors, stairs to
  every storey, and rooms furnished by role from the seed, nothing in a doorway, before a window or
  at the stairs, laid again with Refurnish Building; a few lights on the fires and lanterns nearest
  the player's view;
- ponds in the meadow, with reeds, lily pads and a dock to fish from;
- the village type data asset: size, roads, rings of houses, roles and where they go, their
  furnishings and wall dressing, the square, ponds, fields and nature, swapped in play with Set
  Type; and the default type with an inn, a church, a smithy, a bakery, a shop and two farms;
- the kit data asset, with Data Validation of missing pieces; and the stylized kit, with five wall
  styles, three roofs, doors, floors, stairs, some 40 pieces of furniture, props, trees, grass,
  crops, a pond and ground decals;
- places (Sleep, Work, Sit, Read, Trade, Gather, Door, Fish, Use) with claims kept through rebuilds
  while their place stands, Get Home and Get Work Spot, and the spot on the floor to walk to for
  each place inside; and named areas with Is In Area, Random Point In Area and spawn rules;
- edits: pin, move and remove a building, kept through rebuilds, saved with the seed and the open
  doors in your save game;
- baking to plain actors for World Partition, and unbaking;
- building at run time, async on a background thread, the same village on server and clients;
- the Village Points and Village Clearance PCG nodes, Village Points with the walls' modules, the
  furniture and the doors too;
- the glint, a sparkle on what the player can use, on any actor and a village's places;
- the demo map, its villagers going in and out of their houses;
- the `Village.*` console commands and the debug drawing.
