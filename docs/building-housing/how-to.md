---
layout: guide
title: "How-tos · Building & Housing System"
nav: How-tos
order: 4
permalink: /docs/building-housing/how-to/
description: "Answers to the common tasks in Building & Housing System: your own pieces and catalogs, costs paid from your inventory, pieces that do something, saving, prefabs, owners and build zones, damage, the view from above, your own input and UI, and multiplayer."
---

# How-tos

Start with the [quickstart character](quickstart.md). The first example adds a
bookcase to the build menu. The next examples make it cost four wood, connect
an inventory and save the room.

[Pieces](#make-a-piece-of-your-own) · [Costs](#make-pieces-cost-items) · [Saves](#save-and-load) ·
[Prefabs](#make-a-prefab-and-place-it) · [Access](#let-others-use-or-build-on-a-house) ·
[Custom UI](#use-your-own-ui) · [Multiplayer](#play-it-in-multiplayer)

## Make a piece of your own

For a bookcase, put the pivot at the centre of its base and import it at real
scale. The kit uses 200 cm cells and 280 cm storeys. Match your mesh to the
[grid settings](reference.md#settings) for your project.

- A **cell piece** (foundation, floor, stairs, roof) is centred on its pivot, its floor at Z 0.
- An **edge piece** (wall, fence) runs 200 cm along Y, centred on its pivot, its floor at Z 0 and
  its outside toward +X.
- A **free piece** (furniture, decor) stands on its pivot. **Wall decor** faces +X from its pivot on
  the wall, and hangs centred where the player aims.

1. Import your mesh, then in the Content Browser click **Add > Miscellaneous > Data Asset**, pick
   **Bld Piece Definition** and name it `PD_Bookcase`. Save games look it up by
   asset name. Keep the name unique across catalogs and stable after release.
2. Open it and fill in what it is:

    | Field | Value |
    |---|---|
    | Display Name | `Bookcase` |
    | Category | `Furniture`, the build menu's tab |
    | Icon | your texture, square, 256 px or more |
    | Kind | `Furniture` |
    | Cost | `Wood` × `4` (see [costs](#make-pieces-cost-items)) |
    | Surface | Enable this if the bookcase has a flat top for decor |

3. Under **Finishes**, click **+** and set its **Mesh**. Each finish is a look the piece can be
   repainted to, with its **Name**; the first is the one it's built in. A wall's finish has a
   **Corner** too, the mesh filling the outside corner where two walls meet, and a **Lowered**
   mesh the view from above draws in its place.

    {% include figure.html src="piece.png" alt="The PD_Wall piece definition: Display Name Wall, its description, Category Walls, Icon T_Bld_Icon_Wall_Plaster, Kind Wall, Finishes with five elements, the first Plaster with its Mesh, Corner, Lowered and Lowered Corner meshes; Extent zero, Cost one Wood and two Stone, Max Health 0, Actor empty, Surface and On Ground unticked." caption="The kit's `PD_Wall`: one piece in five finishes." %}

4. Add it to your catalog ([below](#make-a-catalog-of-your-own)).

**Extent** is half the box the piece may not overlap, sitting on its pivot; left at zero, the
first finish's bounds are used. **On Ground** lets a free piece or a fence stand on bare ground
outside a house. The kit's 53 pieces in **Plugins > Building & Housing System > Pieces** are
examples to copy.

## Make a catalog of your own

The **Bld Catalog** is what a player builds from: its pieces in order, by tab.

1. Duplicate `DA_BldCatalog` into your project as `DA_MyCatalog` to keep the kit’s
   foundations and furniture. For an empty catalog, create a **Bld Catalog**
   through **Add > Miscellaneous > Data Asset**.
2. Add `PD_Bookcase` to **Pieces**. **Categories** sets the order of the tabs.
   Any additional categories appear after those tabs.
3. Set **Bld Builder > Catalog** on the character to `DA_MyCatalog`. Compile and save.
4. Press Play and build a foundation. Open **Furniture** with the build menu
   and place the bookcase on the foundation. The base should sit flush with the floor.
   If a gap remains, check the pivot and collision bounds.

To give a player more pieces as they play, call the builder's **Set Catalog** with a bigger one
on the server, from the game mode say; the player's machine gets it. Add every catalog whose
pieces may be in a save to **Catalogs** in the settings, so a load finds them before any player
has joined.

## Guide the next placement

To give players a building plan like the demo’s, preview one piece at a time.
Try a wall on the first foundation of a new house.

1. Get the player’s **Bld Builder** and the **Bld Building** they started.
   Find the foundation in **Get All Pieces** and read its **Where > Cell**.
2. Use **Make Bld Placement** with that cell and **Side** `0` for the +X edge
   or `1` for +Y. **Rot** `0` and `1` face opposite ways on an edge.
3. Call **Preview Placement** with `PD_Wall`, that building, the placement
   and finish index `0`. The builder holds the preview on that edge while
   the camera moves. For the very first foundation, leave **Building** empty
   and pass the new house’s world transform in **New Building**.
4. Let the player **Commit**. The server still checks placement, access and
   payment. **On Done** confirms the edit. On a guest, it can arrive
   before the updated pieces. Watch **On Changed** on the building or
   recheck the layout while the plan is open, as the demo does. Advance
   once the piece is present. Use **On Refused** to explain a failed step.
5. Call **Cancel** to leave the preview or **Select** to return to free placement.

For a custom cursor, call **Snap** on the building with a world-space hit.
If it succeeds, pass the returned placement to **Preview Placement**.

## Make pieces cost items

The builder checks for **Bld Cost Payer** on its owning actor first,
then on the controller, pawn and player state. At each step it tries the
actor before its components. The first match handles payment.

The server charges on placement. Removing a piece returns its **Refund Share**,
while undoing a paid placement returns the full amount. With no payer, pieces
are free by default. Enable **Require Payer** to block that fallback and leave
**Creative** off to charge players.

An item in a cost is a **Name**, your own id for it: an item asset's name, a data table row, a
tag's name. The kit's pieces cost `Wood` and `Stone`.

1. Open `BP_ThirdPersonCharacter`, and in **Class Settings > Implemented Interfaces** add **Bld
   Cost Payer**.
2. Add a variable `Materials`, an **Array** of **Bld Cost**, and tick **Replicated** in its
   details. The owning client needs the counts for its preview. Start with
   `Wood` × `20` and `Stone` × `20`.
3. Implement the interface: **Has Items** is a function (double-click it under **Interfaces** in
   **My Blueprint**), **Take Items** and **Refund Items** are events (right-click the graph and
   search them). Each loops over **Cost** and, for each of its elements, finds the element of
   `Materials` with the same **Item**:
    - **Has Items**: return false if one is missing or its **Count** is less, else true.
    - **Take Items**: lower its **Count** by the cost's (**Set Members in Bld Cost**, then **Set
      Array Elem**).
    - **Refund Items**: raise it by the cost's, or **Add** the cost's element if there's none.

**Take Items** and **Refund Items** are called on the server. A ghost that the player can't pay
for turns red: "Not enough materials".

```cpp
#include "BldPiece.h"

UCLASS()
class UMyPurse : public UActorComponent, public IBldCostPayer
{
    GENERATED_BODY()
public:
    virtual bool HasItems_Implementation(const TArray<FBldCost>& Cost) const override
    {
        return !Cost.ContainsByPredicate([this](const FBldCost& Need) { return Count(Need.Item) < Need.Count; });
    }
    virtual void TakeItems_Implementation(const TArray<FBldCost>& Cost) override
    {
        for (const FBldCost& Need : Cost) { Add(Need.Item, -Need.Count); }
    }
    virtual void RefundItems_Implementation(const TArray<FBldCost>& Cost) override
    {
        for (const FBldCost& Back : Cost) { Add(Back.Item, Back.Count); }
    }
    // Count and Add read and change your inventory's counts, replicated to the owner.
};
```

### With Inventory, Equipment & Crafting System

[Inventory, Equipment & Crafting](/docs/inventory-crafting/) holds the items, and the payer
turns a piece's cost into them.

1. On `BP_ThirdPersonCharacter`, add **Bld Cost Payer** in **Class Settings > Implemented
   Interfaces**, and a variable `BuildItems`, a **Map** from **Name** to **Inv Item
   Definition**: `Wood` to your `DA_Wood`, `Stone` to your `DA_Stone`.
2. **Has Items**: for each element of **Cost**, **Find** its **Item** in `BuildItems` and compare
   **Count Item** with self against its **Count**.
3. **Take Items**: for each element, **Take Item** with self, the found item and **Count**.
4. **Refund Items**: for each element, **Give Item** with self, the found item and **Count**.

Return false from **Has Items** if a name has no matching definition. Keep
**Drop Rest** enabled on **Give Item** so refunds that won’t fit land at the
player’s feet. The inventory replicates supplies to their owner for the preview.

**Try it.** Give the character four Wood and place the bookcase on an existing
floor. With **Creative** off, the next bookcase should be unaffordable. Undo
the placement and check that all four Wood return.

## Make a piece do something

A doorway's door, a bed to sleep in or a chest to open is an actor of yours that stands where the
piece does.

1. Make the actor's Blueprint, `BP_Bed`, with what it does. Its pivot goes where the piece's does.
2. Set it as the piece definition's **Actor**.

The building spawns one per piece, on the server and replicated if the actor replicates, else on
every machine, and destroys it with the piece. Its **Owner** is the building: **Get Owner**, cast
to **Bld Building**, then **Can Use** with the player's id says whether the house lets them in.
The kit's `PD_Doorway` does this with **Bld Door**, whose leaf swings open for the pawns its house
lets in: players, and NPCs where its access is Use or Build.

## Save and load

On the server, one node saves every building in the world, and one loads them back:

- **Save Buildings to Slot** and **Load Buildings from Slot**, slot `Buildings` unless you name
  one;
- or **Save Buildings**, which returns them as bytes for a save game of your own (a variable of
  type **Byte** array), and **Load Buildings** with those bytes.

The plugin saves buildings only. If players spend materials, store their
inventory and the building bytes in the same snapshot. On restore, check
the Boolean result of **Load Buildings** before applying the inventory.
This keeps a failed load from changing a player’s supplies.

A successful load replaces the world’s buildings and clears the builders’
undo and redo histories. If a piece definition is missing, the current
buildings stay in place. Restore the original asset name or add its catalog to
**Project Settings > Plugins > Building & Housing > Catalogs** and retry.
A **Bld Prefab Spawner** with **Skip If Loaded** places nothing once a save is loaded, as the save
holds its building already.

```cpp
#include "BldWorld.h"

// on the server
Save->Buildings = UBldLibrary::SaveBuildings(this);
// ...
UBldLibrary::LoadBuildings(this, Save->Buildings);
```

## Make a prefab and place it

A **Bld Prefab** is a building kept as an asset: built once in play, placed by a level or built
whole by your game.

1. Click **Add > Miscellaneous > Data Asset**, pick **Bld Prefab** and name it `PF_Shop`. Set its
   **Catalog** to the one its pieces are in.
2. In your level's Blueprint, on a key of your choosing, call **Store in Prefab** with the
   building (**Get Buildings**, the one you built) and `PF_Shop`.
3. Play, build the shop, press the key, and stop. Save `PF_Shop` in the Content Browser: it now
   holds the building.

To place it, drag a **Bld Prefab Spawner** into a level and set its **Prefab**: the building goes
up as play starts, turned as the spawner is. From your game, **Spawn Prefab** places one at a
transform, with an owner, on the server.

The spawner's **Owner Id** gives the building an owner; left empty, it's nobody's, and players
use it but don't build on it. Its **Access** lets them build too.

## Let others use or build on a house

Placing the first piece makes the player the owner. Choose **New Building Access**
on the builder to set the initial permissions. For an owned house, **Access**
controls what other players can do.

| Access | Others |
|---|---|
| Owner Only | Neither use nor build. |
| Use | Open its doors and use what's in it. |
| Build | Build on it too. |

For a level prefab with an empty **Owner Id**, anyone can use the doors.
Choose **Build** to let players edit it as well.

Call **Set Access** on the server. Use **Set Owner Id** there to transfer ownership.
**Can Use** and **Can Build** answer for a player's id, from **Get Player Id** on their builder.

By default the builder uses the player state’s unique network ID and falls back
to its name. For persistent ownership, create a **Blueprint Class** with
**Bld Builder Component** as its parent. Override **Get Player Id** and return
a stable account ID that agrees across machines and sessions. Replace the
character’s original builder with your subclass and assign the catalog.

## Let players build only in zones

1. Tick **Require Zone** in the [settings](reference.md#settings).
2. Drag a **Bld Zone** into the level and scale its **Box** over the plot.
3. To keep a plot for one player, set its **Owner Id**.

Outside a zone, the ghost turns red: "You can't build here".

## Damage and repair pieces

Pieces take no damage unless their definition's **Max Health** is above 0.

1. Set **Max Health** on the pieces that can break, `200` for a wall.
2. On the server, when a hit lands, cast the **Hit Actor** to **Bld Building**, call **Get Piece
   At** with the hit's **Hit Component** and **Hit Item**, and **Apply Damage** to that id.
3. Bind the building's **On Piece Destroyed** for the dust and the sound.

At zero health the piece is destroyed. Attached furnishings and decor come
down with it. Other structural pieces that lose support remain in place
unless **Fall Unsupported** is enabled. Use **Repair** to restore health
before the piece breaks.

## Build from above

For a top-down or isometric game, call the builder's **Set View** with **Top Down** when your
camera goes above. Walls between the camera and the player lower to half walls, and the storeys
above the player's go, so they see in. <kbd>Page Up</kbd> and <kbd>Page Down</kbd> show the
storey above or below (**Step Storey**). While the mouse cursor shows, the builder aims under it.

{% include figure.html src="demo-above.jpg" alt="The view from above into a cottage with its near walls lowered: a bed, a table, a chair, a hearth, a rug, a barrel and a potted tree, the player by the table." caption="The demo from above: the near walls lowered." %}

Set the view back with **Third Person** or **First Person**. **Cutaway Width** and **Cutaway
Range** in the settings say how wide a band of walls lowers and how near a building must be.

## Use your own input

Change the default bindings under **Project Settings > Plugins > Building & Housing**.
When opening a separate inventory or guide, call **Set Input Suspended** with
`true`. Call it again with `false` on close to restore building controls.
To use your own actions instead, untick **Bind Default Input** and call the builder's functions
from them: **Toggle Building**, **Commit**, **Cancel**, **Rotate**, **Select Next**, **Next
Mode**, **Toggle Menu**, **Undo**, **Redo** and **Step Storey**. Its mappings sit at the settings'
**Input Priority**, building's own one above, so they take their keys only while building.

## Use your own UI

There are two ways:

1. **Replace a widget.** Make a Widget Blueprint whose parent is **Bld HUD Widget** (or **Bld
   Menu Widget**). Left empty, it draws the plugin's look, and its **Refresh** event fires after
   each change for what you add. Given a designer tree of its own, it keeps yours and you fill it
   in **Refresh** from its **Builder**. Set it as **Hud Class** (or **Menu Class**) in the
   settings.
2. **Build your own.** Clear **Hud Class** and **Menu Class**, make any widgets, and read the
   builder: **Get Mode**, **Get Selected**, **Get Aim** (its **Verdict**'s **Why** is the red
   line), and the catalog's **Get Categories** and **Get Pieces**. Redraw on its **On Mode
   Changed** and **On Choice Changed**; your buttons call **Select**, **Set Finish**, **Set Mode**,
   **Undo** and **Redo**.

## Play it in multiplayer

Set **Play > Number of Players** to `2` and **Net Mode** to **Play As Listen Server**.

1. Place a foundation in the host window. Check that the guest sees it.
2. Set the building’s **Access** to **Owner Only** on the server. Aim a wall
   at the foundation as the guest and check the refusal.
3. Call **Set Access** with **Build** on the server. Place the wall as the guest.
   Both windows should now show the wall.
4. Undo from the guest window. The host’s foundation should remain.

The server checks each edit, charges the payer and keeps separate undo
histories. If it refuses a predicted placement, the preview disappears and
**On Refused** gives the reason. Call **Set Access**, **Apply Damage**,
**Spawn Prefab** and **Load Buildings** on the server.
