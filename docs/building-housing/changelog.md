---
layout: guide
title: "Changelog · Building & Housing System"
nav: Changelog
order: 8
permalink: /docs/building-housing/changelog/
description: "The versions of Building & Housing System and what each one changed."
---

# Changelog

Each version, newest first. [Install](install.md#update-it) says how to update.

## 1.2

- Linux is no longer supported. The plugin runs on Windows and Mac.
- The meadow plays in a Blank project, with the included adventurer as the builder. Third
  Person projects keep Quinn.
- Boulders, trees and flowers in the meadow stand on the ground. Some were in the treetops.
- The demo module has a public header, `BldDemoGameMode.h`.

## 1.1

- Follow a 28-piece cottage plan in the meadow, choose finishes as you go
  and switch to free placement to furnish the room.
- Use [Preview Placement](how-to.md#guide-the-next-placement) for guided
  builds in your own game. Inspect a piece’s mesh, snapped location and cost
  from Blueprint.
- Choose **New Building Access** on the builder. Enable **Require Payer** if
  missing inventory components should block paid pieces.
- A missing piece definition now stops a load before replacing the current
  houses. Keep the asset names and catalogs used by existing saves. Successful
  loads clear undo and redo history so old edits can’t change the restored house.

## 1.0 (December 2026)

Unreal Engine 5.6, 5.7 and 5.8, on Windows, Mac and Linux. The first release:

- pieces as data assets in catalogs: foundations, floors, walls, doorways, windows, half walls,
  gables, roofs, stairs, fences, furniture, wall decor and decor, each in finishes to repaint;
- snapping to a grid of cells and storeys, quarter turns, and free placement for furniture and
  decor on floors, walls and surfaces;
- the ghost, blue or red with the reason in words, and support: removal refused under what a piece
  holds up, or the pieces falling with it;
- build, remove, repaint and move modes, and undo and redo per player;
- costs through the **Bld Cost Payer** interface, refunds, and creative mode;
- owners, access to use or build, build zones, doors that open for those a house lets in, and
  piece health;
- server-checked changes and fast-array replication, the builder's own piece shown at once,
  tested with two players on a listen server;
- save and load to a slot or bytes, and prefabs placed by a spawner, from your game, or stored
  from play;
- first person, third person and top-down views, the walls toward the camera lowered from above;
- the HUD and build menu for mouse, keyboard and gamepad, replaceable in part or whole;
- the kit: 53 pieces with their icons, `PF_Cottage`, and the meadow demo with its co-op.
