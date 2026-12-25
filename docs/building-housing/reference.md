---
layout: guide
title: "Reference · Building & Housing System"
nav: Reference
order: 6
permalink: /docs/building-housing/reference/
description: "Every Blueprint node, event, asset field and setting of Building & Housing System: the settings, piece definitions and finishes, catalogs, the Bld Builder, buildings, prefabs and their spawner, zones, doors, the library, the cost payer and the widgets."
---

# Reference

| I want to… | Start here |
|---|---|
| Change the grid, bindings or defaults | [Settings](#settings) |
| Define pieces and decide who can build them | [Piece definition](#bld-piece-definition) · [Catalog](#bld-catalog) |
| Read the preview or replace the menu | [Builder component](#bld-builder-component) · [Widgets](#widgets) |
| Manage a house, plot or door | [Building](#bld-building) · [Zone](#bld-zone) · [Door](#bld-door) |
| Place a complete building | [Prefab](#bld-prefab) · [Prefab spawner](#bld-prefab-spawner) |
| Save the world’s buildings or charge for materials | [Library](#bld-library) · [Cost payer](#bld-cost-payer) |

Call nodes marked **Server** on the authority. Use the builder’s **Commit**
for normal player edits so the server can check placement and payment.

## Settings

**Project Settings > Plugins > Building & Housing**.

| Setting | Default | What it does |
|---|---|---|
| Cell Size | 200 cm | A cell's side. The kit's pieces are made for 200. |
| Storey Height | 280 cm | A storey, floor to floor. The kit's pieces are made for 280. |
| Foundation Depth | 150 cm | Maximum gap between the top of a foundation and the ground. |
| Foundation Lift | 20 cm | How far above the ground a new building's foundation top sits. |
| Join Distance | 300 cm | A foundation this near a building joins its grid. |
| Max Overhang | 1 | Cells a floor may reach past the wall holding it up. |
| Max Roof Reach | 2 | Cells a roof may reach past the walls holding it up. |
| Fall Unsupported | off | Enable to drop structural pieces that lose support. Attached decor comes down with its parent in either mode. |
| Refund Share | 1 | The share of its cost a player gets back for removing a piece. |
| Require Zone | off | Players build only inside a [Bld Zone](#bld-zone). |
| Reach | 1000 cm | How far from their pawn a player builds. |
| Catalogs | none | The catalogs a save's pieces are found in, besides those the builders carry. Cooked with the game. |
| Ghost Material | `M_Bld_Ghost` | The ghost's look: a vector parameter `Color` and a scalar `Opacity`. |
| Cutaway Width | 600 cm | From above, the walls this near the line from the player to the camera lower. |
| Cutaway Range | 4000 cm | From above, the buildings this near the player are cut away. |
| Hud Class | **Bld HUD Widget** | The HUD while building. None: no HUD. |
| Menu Class | **Bld Menu Widget** | The build menu. None: no menu. |
| Bind Default Input | on | The plugin's own Enhanced Input actions on the keys below. Off: call the builder's nodes from your input. |
| Input Priority | 1 | The mappings' priority against your game's; building's own sit one above. |

The toggle enters and leaves build mode. The rest of the default bindings apply while building.

| Setting | Keys | Calls |
|---|---|---|
| Toggle Keys | <kbd>B</kbd>, D-pad down | Toggle Building |
| Commit Keys | left mouse, right trigger | Commit |
| Cancel Keys | right mouse, gamepad B | Cancel |
| Rotate Keys, Rotate Back Keys | <kbd>E</kbd>, <kbd>Q</kbd>, right and left bumper | Rotate |
| Next Piece Keys, Previous Piece Keys | mouse wheel, D-pad right and left | Select Next, or Step Finish when repainting or using a pinned preview |
| Mode Keys | <kbd>F</kbd>, gamepad X | Next Mode |
| Menu Keys | <kbd>Tab</kbd>, gamepad Y | Toggle Menu |
| Undo Keys | <kbd>Z</kbd>, D-pad up | Undo |
| Redo Keys | <kbd>Y</kbd> | Redo |
| Storey Up Keys, Storey Down Keys | <kbd>Page Up</kbd>, <kbd>Page Down</kbd> | Step Storey |

## Bld Piece Definition

A data asset: **Add > Miscellaneous > Data Asset > Bld Piece Definition**. A primary asset of
type `BldPiece`. Its asset name is its id in saves.

| Field | What it is |
|---|---|
| Display Name, Description | Shown in the build menu and the HUD. |
| Category | The build menu's tab. |
| Icon | The build menu's picture of it. |
| Kind | Where it goes: Foundation, Floor, Wall, Fence, Stairs, Roof, Furniture, Wall Decor or Decor ([Concepts](concepts.md#pieces-and-catalogs)). |
| Finishes | Its looks ([below](#bld-finish)); the first is the one it's built in. |
| Extent | Half its width, depth and height: the box, sitting on its pivot, it may not overlap. Zero: the first finish's bounds. |
| Cost | Items by **Item** (a name) and **Count**. |
| Max Health | A positive value enables damage. Reaching zero destroys the piece. |
| Actor | An actor spawned where it stands, for a piece that does something ([how-to](how-to.md#make-a-piece-do-something)). |
| Surface | Decor may stand on it. |
| On Ground | A free piece or fence may stand on bare ground. |

Call **Mesh For** on the piece definition to get the mesh for a finish index.

### Bld Finish

| Field | What it is |
|---|---|
| Name | Shown in the menu: Plaster, Tile. |
| Mesh | The piece in this finish. A cell piece's is centred on its pivot, its floor at Z 0; an edge piece's runs along Y, its outside toward +X. |
| Corner | An edge piece's: drawn where two meet in an L, filling the outside corner; it fills +X +Y of its pivot. Of two that meet, the taller piece's is drawn. |
| Lowered, Lowered Corner | A wall's, drawn in its place when the view from above lowers it. None: it stays up. |

## Bld Catalog

A data asset: **Add > Miscellaneous > Data Asset > Bld Catalog**.

| Field or node | What it is |
|---|---|
| Pieces | The pieces, in the menu's order. |
| Categories | The tabs, in order; a piece whose category isn't here gets a tab after them. |
| Get Categories | The tabs the menu shows. |
| Get Pieces (Category) | A tab's pieces. |

## Bld Builder Component

**Bld Builder** in **Add Component**: a player's building, on their pawn, controller or player
state.

| Field | Default | What it is |
|---|---|---|
| Catalog | none | The pieces the player builds from. In play, **Set Catalog** changes it. |
| Creative | off | Ignore material costs even when a payer is present. |
| Require Payer | off | Refuse paid placements if the player has no Bld Cost Payer. |
| New Building Access | Owner Only | Initial access for a house this player starts. The demo uses Build so friends can help. |
| Aim With Cursor | on | Aim under the mouse cursor while it shows; otherwise from the middle of the view. |
| Free Grid | 0 cm | Free pieces snap to this step. 0: where aimed. |
| Free Rotation Step | 15° | A free piece's turn. |
| Undo Depth | 50 | Changes kept to undo. |

| Event | When |
|---|---|
| On Mode Changed (Mode) | The mode changed. |
| On Refused (Verdict) | The server said no; **Why** says why. |
| On Done | The server accepted this player’s change. The updated pieces may reach a guest later. |
| On Choice Changed | The piece, finish, view or storey shown changed. |

| Node | What it does |
|---|---|
| Set Catalog | On the server: the pieces the player builds from, sent to their machine and known to saves. |
| Set Mode, Get Mode | Off, Build, Remove, Repaint or Move. |
| Toggle Building | Build mode on, with the first piece if none is chosen, or off. |
| Next Mode | Build, Remove, Repaint, Move in turn. |
| Cancel | Drops a piece being moved; else stops building. |
| Select, Get Selected | Choose or read the active piece. |
| Select Next (Steps) | The next piece in the selected one's tab; below 0, back. |
| Rotate (Steps) | Quarter turns for a cell piece, the outside flipped for an edge piece, **Free Rotation Step**s for a free one. |
| Set Finish, Get Finish, Step Finish (Steps) | Choose the finish for construction or repainting. |
| Get Target Piece | The piece aimed at. |
| Get Aim | Where the player aims: the **Building**, the **Where**, the piece aimed at (**Target**), the **Verdict** and the **Ghost**'s transform. |
| Update Aim | Recalculate the preview immediately. |
| Preview Placement (Piece, Building, Where, New Building, In Finish) | Pin the preview to a [specified placement](how-to.md#guide-the-next-placement). Supply the world transform in New Building for the first piece. |
| Has Placement Preview | Whether the builder has a pinned placement. |
| Is Moving Piece | Whether the player has picked up a piece in Move mode. |
| Can Afford (Cost) | Check whether the player can cover a material list. |
| Is Free Build | Whether paid pieces can be placed for free. |
| Commit | The mode's action at the aim. |
| Undo, Redo | This player's last change. One refused (**On Refused**) stays to try again. |
| Set View, Get View | First Person, Third Person or Top Down; your camera calls it. |
| Set Shown Storey, Step Storey, Get Shown Storey | The storey the view from above shows; below 0, the player's own. |
| Toggle Menu, Is Menu Open | Open or close the menu and query its state. |
| Set Input Suspended | Suspend the default bindings and hide the HUD while another screen, such as a guide, is open. |
| Get Player Id | Who the player is to owners: the player state's unique id, else its name. Override it for your own accounts. |

In C++, `PlaceNow`, `RemoveNow`, `RepaintNow`, `MoveNow`, `UndoNow` and `RedoNow` make the changes
on the server directly, for NPCs or scripts, checked and charged as a player's would be.

## Bld Building

The actor holding one building's pieces. Spawned by the builder, a prefab or a load; not placed
by hand.

| Event | When |
|---|---|
| On Changed | Its pieces changed, on every machine. |
| On Piece Destroyed (Building, Id, Piece) | A piece's health ran out, on every machine. |

| Node | What it does |
|---|---|
| Get All Pieces, Get Piece (Id) | Its pieces: **Id**, **Piece**, **Where**, **Finish**, **Health** and **Placed By**. |
| Get Piece Transform (Id) | Where a piece stands in the world. |
| Snap (Piece, Point, Normal, Hit Piece, Rot, View) | Convert a world hit into a placement. Use the output only on success. |
| Local Transform (Piece, Where) | Get the piece transform in building space. |
| Get Piece At (Component, Item) | The piece a hit's component and item are, -1 for none. |
| Get Held By (Id) | The pieces that stand only because this one does. |
| Can Place (Piece, Where, Player Id, Ignore) | Whether a piece may go there, and why not. Costs are the builder's to check. |
| Get Owner Id, Set Owner Id | Its owner. Set is **Server**. |
| Get Access, Set Access | Owner Only, Use or Build. Set is **Server**. |
| Can Build (Player Id), Can Use (Player Id) | What the player may do. A building with no owner is anyone's to use. |
| Place (Piece, Where, Player Id, Finish) | **Server.** Adds a piece without checking; its id. |
| Remove (Id) | **Server.** Removes the piece and its attached items. By default, removal fails if another structural piece would lose support. |
| Move (Id, Where, Player Id) | **Server.** A piece holding nothing, moved where it may go. |
| Repaint (Id, Finish) | **Server.** |
| Apply Damage (Id, Amount), Repair (Id, Amount) | **Server.** Its health after. |

## Bld Prefab

A data asset: **Add > Miscellaneous > Data Asset > Bld Prefab**.

| Field | What it is |
|---|---|
| Display Name | Its name. |
| Building | The building: its pieces, owner and access. **Store in Prefab** fills it. |
| Catalog | The catalog its pieces are found in. |

## Bld Prefab Spawner

In **Place Actors**: places a prefab's building where it stands as play starts, on the server.

| Field | Default | What it is |
|---|---|---|
| Prefab | none | The building. |
| Owner Id | empty | Its owner. Empty: nobody's. |
| Access | Owner Only | What others than its owner may do. |
| Skip If Loaded | on | Places nothing once a save is loaded. |

## Bld Zone

In **Place Actors**: a box where players may build, when the settings' **Require Zone** is on.

| Field | What it is |
|---|---|
| Box | The zone; scale it over the plot. |
| Owner Id | Only this player builds here. Empty: anyone. |

## Bld Door

The kit's doorway's **Actor**: its leaf swings into the house for a pawn the building lets in
(**Can Use**) and shuts behind them: a player by their builder's player id, else their player
state's, and an NPC as no one, let in where the building's **Access** is Use or Build.

| Field or node | Default | What it is |
|---|---|---|
| Leaf Mesh | `SM_Bld_DoorLeaf` | The leaf, its pivot on the hinge. |
| Open Yaw | 90° | The leaf's turn open. |
| Speed | 240° a second | How fast it swings. |
| Is Open | | Whether it's open. |
| Lets In (Pawn) | | Whether the pawn may open it. |

## Bld Library

Nodes anywhere.

| Node | What it does |
|---|---|
| Get Buildings | Every building in the world. |
| Save Buildings | Every building as bytes, for your own save game. |
| Load Buildings (Bytes) | **Server.** Restores a snapshot. A missing piece definition fails the load before replacement. |
| Save Buildings to Slot (Slot, User Index), Load Buildings from Slot (Slot, User Index) | The same in a save slot, `Buildings` by default. Load is **Server**. |
| Spawn Prefab (Prefab, Transform, Owner Id) | **Server.** A prefab's building placed at the transform. |
| Store in Prefab (Building, Prefab) | The prefab's building replaced by this one. In the editor, save the asset after. |

## Bld Cost Payer

An interface for whoever pays for pieces: an actor or component on the player's pawn, controller
or player state ([how-to](how-to.md#make-pieces-cost-items)).

| Function | When |
|---|---|
| Has Items (Cost) | Whether they hold the cost. Asked on the server, and on the player's machine for the ghost. |
| Take Items (Cost) | On the server, once the piece is sure to go in. |
| Refund Items (Cost) | On the server, for a removal or an undo. |

## Widgets

**Bld HUD Widget** shows, while building, the piece and its cost, the mode, why the ghost is red
and the keys. **Bld Menu Widget** is the build menu: the catalog's tabs and pieces, the finishes,
the modes, undo and redo and the storey shown, for a mouse or a gamepad (the bumpers change tab,
**B** closes it).

Both are made from **Bld Widget**: **Builder** is the player's builder, **Set Builder** sets it,
and **Refresh** fires after each change. A Widget Blueprint made from one draws the plugin's look
when its designer tree is empty, and keeps its own tree otherwise ([how-to](how-to.md#use-your-own-ui)).
