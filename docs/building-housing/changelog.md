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
