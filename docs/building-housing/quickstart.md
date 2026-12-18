---
layout: guide
title: "Quickstart · Building & Housing System"
nav: Quickstart
order: 3
permalink: /docs/building-housing/quickstart/
description: "Build beside a furnished cottage in Unreal’s Third Person template. Add a builder, place a prefab, snap two foundations together and undo a wall."
---

# Build beside a cottage

Start with the **Third Person** template and the [plugin enabled](install.md).
You’ll place a finished house for the level and start a second one as the player.
You can do this with one component and a prefab spawner, without wiring a Blueprint graph.

## 1. Give the character a builder

1. Open `BP_ThirdPersonCharacter` in **Content > ThirdPerson > Blueprints**.
2. In **Components**, click **Add** and search for **Bld Builder**.
   Add the component and select it.

    {% include figure.html src="components.png" size="small" alt="BldBuilder listed in the Third Person character’s Components panel." caption="The builder belongs on the character you control." %}

3. In **Details**, set **Catalog** to `DA_BldCatalog`. If you can’t see the asset,
   [show engine and plugin content](install.md#enable-it-in-your-project).

    {% include figure.html src="builder.png" alt="Bld Builder settings with DA_BldCatalog selected." caption="The catalog supplies the pieces and tabs in the build menu." %}

4. **Compile** and **Save**. Leave **Require Payer** and **Creative** off.
   You can build for free until you [connect an inventory](how-to.md#make-pieces-cost-items).

## 2. Put a cottage in the level

1. Open the Third Person level. In **Window > Place Actors**, search for
   **Bld Prefab Spawner**. Drag one onto the floor about 13.5 metres to the left
   of **Player Start**, relative to the direction its arrow points.

    {% include figure.html src="place.png" alt="Bld Prefab Spawner in the Place Actors search results." caption="The spawner places a complete building when play begins." %}

2. Set **Prefab** to `PF_Cottage`. Rotate it 180° around Z relative to Player Start
   so the door faces the starting position. Leave **Owner Id** empty and set
   **Access** to **Owner Only**.

    {% include figure.html src="spawner.png" alt="Prefab Spawner settings with PF_Cottage selected and Owner Id empty." caption="An unowned, private cottage gives you a way to test access rules." %}

3. Save the level. Expect a small spawner icon in the editor. Press **Play** to
   see the furnished cottage.

## 3. Check access

Press <kbd>B</kbd> to build. Walk up to the cottage and aim at its foundation.
The red preview tells you why you can’t edit this house. The spawner has
reserved it, so you need a separate plot.

{% include figure.html src="cottage.jpg" size="wide" alt="The player aiming a foundation at the finished cottage with a red placement preview." caption="The cottage is protected by its access setting." %}

The builder aims through the centre of the screen. If the character blocks
your view, stop Play and select the **Camera Boom** in the character Blueprint.
For the over-the-shoulder view in these pictures, set **Socket Offset** to
`0, 160, 80` and **Target Arm Length** to `340`. Compile and play again.

## 4. Start your own house

1. Return to the open floor by Player Start. With **Foundation** selected,
   aim a few steps ahead. Click once when the preview turns blue.

    {% include figure.html src="ghost.jpg" size="wide" alt="A blue foundation preview on the open floor ahead of the player." caption="Leave room to the right for the next foundation." %}

2. Aim just beyond its right edge. The second foundation should snap level
   with the first. Click to place it.

    {% include figure.html src="two.jpg" size="wide" alt="Two adjacent foundations in the Third Person arena." caption="If the preview turns red over the second foundation, move your aim off the occupied cell." %}

3. Press <kbd>Tab</kbd> and choose **Walls** then **Wall**.

    {% include figure.html src="menu.jpg" size="wide" alt="The build menu open on the Walls tab." caption="Choose a plain wall to enclose one edge." %}

4. Aim at the far edge of the first foundation and click.
   Press <kbd>Z</kbd> to undo. Only the wall should disappear.
   Press <kbd>Y</kbd> to bring it back, then <kbd>B</kbd> to stop building.

    {% include figure.html src="wall.jpg" size="wide" alt="A wall standing on one of the player’s two foundations." caption="The start of a player-owned house." %}

## Next

- [Add a bookcase made from your own mesh](how-to.md#make-a-piece-of-your-own).
- [Charge for materials](how-to.md#make-pieces-cost-items) and [save the house](how-to.md#save-and-load).
- [Troubleshoot placement](troubleshooting.md#the-ghost-stays-red) if the preview stays red.
