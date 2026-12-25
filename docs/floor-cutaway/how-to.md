---
layout: guide
title: "How-to · Floor Cutaway"
nav: How-to
order: 4
permalink: /docs/floor-cutaway/how-to/
description: "Assign floor groups, set the changeover on the stairs and send a movement trace through hidden roofs."
---

# Work with your own building

Start with a [roof cutaway](quickstart.md), then give each storey its own list. These examples use a taproom at ground level and a loft 280 cm above it.

## Add a loft

1. Select the **Floor Cutaway** in the level. In **Details**, click **+** beside **Upper Floors**. Expand **Index [0]** and set **Show at Height** to `140`. Check that **Size Z** extends above the loft.
2. Select the upstairs deck, walls, beds and small props together. Include anything resting just above the landing. Leave the flight up from the taproom with the taproom.

    {% include figure.html src="loft-selected.png" alt="The roof is hidden in the editor. The deck, loft walls, beds and furnishings are outlined in orange, with the stairs left out." caption="Use the eye icons in the Outliner to hide the roof temporarily while you select the loft." %}

3. Right-click the selection in the viewport. Open the **Cutaway** submenu for your building. Under **Assign Selected Meshes**, choose **Upper Floor 1**.

    {% include figure.html src="loft-menu.png" alt="Upper Floor 1 appears beneath Roof in the Assign Selected Meshes section." caption="Use the first **Upper Floor 1** to assign. The counts at the bottom let you check the result when you reopen the menu." %}

4. Select the cutaway again. Expand **Upper Floors** to verify the **Pieces** count. Restore any editor visibility you changed, save the map and play. The loft should appear halfway up the stairs. The roof stays off until you leave.

    {% include figure.html src="height.png" alt="The building has one Upper Floors entry with Show at Height set to 140 cm and 54 Pieces." caption="**Index [0]** in Details is **Upper Floor 1** in the menu." %}

For another storey, add **Upper Floor 2**. With the next landing at 560 cm, try a transition at 420 cm. Assign the stairs between the loft and this new floor to **Upper Floor 1** so the next flight is visible from the loft.

## Move a whole group

1. Select the parent of the group and right-click it in the viewport.
2. Under **Assign Including Attached Actors**, choose the destination. All attached mesh descendants join that list. Future attachments need another assignment.
3. Under **Select Assigned Actors**, choose the same list. Check the selection in the Outliner.
4. If one piece belongs elsewhere, select it alone and assign it to the correct list. Choose **Remove from Cutaway** for a ground-floor piece. Use <kbd>Ctrl</kbd>+<kbd>Z</kbd> to undo an assignment.

## Set the changeover on the stairs

1. Select just the flight between the taproom and the loft. Include all the steps if the flight consists of several actors.

    {% include figure.html src="stairs.png" alt="A single flight of stairs selected in the taproom with the roof and loft temporarily hidden." caption="Either flight works here because both connect the same two landings." %}

2. Right-click. In the building’s menu, under **Use Selection Centre as Stair Transition**, choose **Upper Floor 1**.

    {% include figure.html src="stair-menu.png" alt="Upper Floor 1 beneath Use Selection Centre as Stair Transition in the Cutaway menu." caption="Choose the command in the stair section. It measures the selection and leaves the stairs on the ground floor." %}

3. Select the cutaway. Check the orange outline against the stairs. Tall railings can pull the centre upwards. Lower **Show at Height** if the floor appears too late. Raise it if the deck covers the player on the way up.

    {% include figure.html src="transition.png" alt="The selected cutaway shows an orange rectangle with diagonal lines crossing the stairs." caption="The diagonals mark the crossing height. Here the centre of a 280 cm flight is 140 cm above the floor." %}

4. Show the loft and roof in the editor again, save and play. Walk in both directions. The player’s feet determine the crossing height.

    {% include figure.html src="stairs.jpg" alt="Juniper and Mara cross on separate flights with different floors visible in the two views." caption="Watch the crossing in the inn by pressing **Space** once the guests are on opposite floors." %}

## Click through the roof

A standard mouse trace can stop on the roof even while the player sees the taproom. Change just the query used to pick a destination. Keep the floor’s collision so the upstairs player can stand on it.

{% include figure.html src="trace.jpg" alt="The same vertical trace hits Boards for Juniper and Stone for Mara, with a matching target in each view." caption="In the inn, press **Space**, wait for the guests to stop, then press **T**. The same trace hits two different floors." %}

1. In the local Player Controller’s click action, call **Convert Mouse Location to World Space**. Continue only on success.
2. Use **World Location** for **Start**. Multiply **World Direction** by `10000` and add **World Location** to get **End**. Increase the distance if the camera is more than 100 m from the floor.
3. Call **Trace Through Cutaways**. Connect that same controller to **Player** and use the two world points. For a split-screen reticle, deproject that player’s aim point instead.
4. Branch on the return value. On true, **Break Hit Result** on **Out Hit**. Use **Location** as the candidate destination for your movement code. Check that the character can reach it.

In C++, include `FloorCutawayLibrary.h` and `GameFramework/PlayerController.h`. This helper returns the hit for the local controller that received the click.

```cpp
bool PickInnTarget(APlayerController* Player, FHitResult& Hit)
{
    FVector Start, Direction;
    if (!IsValid(Player) || !Player->DeprojectMousePositionToWorld(Start, Direction))
    {
        return false;
    }
    const FVector End = Start + Direction * 10000.0;
    return UFloorCutawayLibrary::TraceThroughCutaways(Player, Start, End, Hit);
}
```

A separate blocking volume or capsule can still win the trace. The node only skips mesh components the cutaway hides for that player.

## Replace a piece at runtime

Update **Roof** or **Upper Floors** on the building, then call **Refresh Pieces** on it once after the changes. Also refresh if an assigned actor replaces its mesh components. Walking between floors and switching **Enabled** need no refresh.
