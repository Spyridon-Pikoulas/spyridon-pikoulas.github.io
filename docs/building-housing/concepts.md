---
layout: guide
title: "Concepts · Building & Housing System"
nav: Concepts
order: 5
permalink: /docs/building-housing/concepts/
description: "How Building & Housing System fits together: pieces and catalogs, buildings and their grid, support, the builder and its ghost, costs, owners and zones, the server and clients, saving and prefabs."
---

# Concepts

How the plugin's parts fit together. The [how-tos](how-to.md) put them to work and the
[reference](reference.md) lists every field.

## Pieces and catalogs

A **piece definition** (`PD_Wall`) is a data asset: what the piece is (its **Kind**), its meshes
(its **Finishes**, one per look), its cost, its icon and its tab in the build menu. A **catalog**
(`DA_BldCatalog`) lists the pieces a player may build, in order. A player builds from their
builder's catalog; different players, or the same one later, may have different catalogs.

The **Kind** says where a piece goes:

| Kind | Goes |
|---|---|
| Foundation | On a cell on the ground, the bottom storey. |
| Floor | On a cell of an upper storey. |
| Stairs | On a cell, climbing one storey. |
| Roof | On a cell over the walls of the storey below. |
| Wall | On a cell's edge: walls, doorways, windows, half walls, gables. |
| Fence | On a cell's edge, on the ground or a foundation. |
| Furniture | Anywhere on a floor or foundation, or on the ground if **On Ground**. |
| Wall Decor | On a wall's face. |
| Decor | On a surface: a table, a shelf, a floor. |

The first four are **cell pieces**, walls and fences **edge pieces**, the rest **free pieces**,
which go where aimed and turn in steps of 15°.

## Buildings and the grid

A **building** is one actor holding all its pieces, drawn as instances: a house of a hundred
pieces is a few draw calls. Its transform is its grid's origin, so a house can face any way. Its
cells are 200 cm square and its storeys 280 cm tall.

The first foundation a player lays starts a new building, facing the way they look. A foundation
laid within 300 cm of a building joins its grid instead (**Join Distance**). The ground may lie
up to 150 cm under a foundation (**Foundation Depth**), for building on a slope.

## Support

A piece stands if it links down to a foundation:

- a wall stands on a floor or foundation beside its edge, or on a wall below;
- a floor is held by a wall under one of its edges, or by a held floor beside it, up to one cell
  past the wall (**Max Overhang**);
- a roof sits on the walls of the storey below, or beside a held roof, up to two cells past them
  (**Max Roof Reach**);
- stairs stand on a floor, furniture on a floor or foundation, decor on a surface, wall decor on
  a wall.

A piece with nothing to stand on is refused: "Nothing holds it up". Removing a piece that holds
others up is refused too, naming how many: "It holds up 3 pieces". With **Fall Unsupported**, as
in a survival game, they fall with it instead.

{% include figure.html src="demo-why.jpg" alt="The demo from behind the player: a wall's ghost in red over the path, the line Nothing holds it up under it, a wall with a window built on a foundation beside it." caption="A wall with nothing under it." %}

## The builder

The **Bld Builder** is the player's: on their pawn, controller or player state. While building,
it aims from the camera (or the mouse cursor, from above), finds where the selected piece would
go, and shows its **ghost** there: blue where it fits, red with the reason under it where it
doesn't. A click **commits**.

It has four **modes**: **Build**, **Remove** (refunding the cost), **Repaint** (the piece aimed
at, to the chosen finish) and **Move** (the first click picks a piece up, the second puts it down).
Each player has their own **undo** and **redo**, 50 steps deep, of everything they did in any
mode.

The ghost's verdicts, in the player's words:

| Reason | Says |
|---|---|
| No Piece | Pick a piece to build |
| Occupied | Something is built there |
| No Support | Nothing holds it up |
| No Ground | It needs ground under it |
| Blocked | Something is in the way |
| Outside Zone | You can't build here |
| Not Yours | It isn't yours |
| Too Far | Too far away |
| Can't Afford | Not enough materials |
| Holds Others | It holds up N pieces |
| No Surface | It needs something to stand on |

## Costs

A piece's **Cost** is a list of items by name and count. The builder asks the player's **Bld Cost
Payer**, an interface your inventory implements, whether they hold it; takes it as the piece goes
in; and refunds it on removal (the **Refund Share** of it) or undo (all of it). Without a payer,
or with **Creative** ticked, pieces are free.

## Owners, access and zones

A building's **owner** is the player who began it, by their id (**Get Player Id**). Its
**access** says what others may do: nothing, use it (its doors open for them), or build on it.
A building with no owner, as a prefab spawner places by default, is anyone's to use and nobody's
to build on unless its access says so.

**Zones** are boxes in the level. With **Require Zone** in the settings, players build only
inside one; a zone with an **Owner Id** is that player's alone.

## The server and clients

The server owns the buildings. A player's click goes to the server, which checks it again (the
place, the support, the zone, the owner, the cost), charges the payer and adds the piece; the
pieces replicate to every client as a fast array, so only what changed is sent. The player who
clicked sees their piece at once, drawn solid while the server answers; if it refuses, the piece
goes and the builder's **On Refused** fires with the reason.

Undo is kept per player on the server. Undoing a piece someone has since built on is refused like
any removal.

## Saving

**Save Buildings** writes every building, its owner, access and pieces, to bytes, and **Save
Buildings to Slot** to a save slot. A piece is saved by its definition's asset name, not its path,
so moving the assets doesn't break saves; renaming one does. Loading finds each name in the
builders' catalogs and the settings' **Catalogs**, and replaces the world's buildings with the
saved ones.

## Prefabs

A **prefab** is a building saved as an asset, with the catalog its pieces are found in. A
**Bld Prefab Spawner** in a level places it as play starts; **Spawn Prefab** places one from your
game; **Store in Prefab** keeps a building built in play. The kit's `PF_Cottage` is one.

## Views

The game's camera tells the builder how the player sees: **Third Person**, **First Person** or
**Top Down**. From above, the walls between the camera and the player lower to half walls, the
storeys above the one shown lift away, and the builder aims under the mouse cursor.
