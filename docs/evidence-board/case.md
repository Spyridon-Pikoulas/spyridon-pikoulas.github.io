---
layout: guide
title: "Build a third case · Evidence Board"
nav: Build a third case
order: 2
permalink: /docs/evidence-board/case/
description: "Build The silent bell in the Third Person template. Reveal a hidden clue in play and open the board without replacing your player controller."
---

# Build a third case

Nia heard the noon bell. The tower rope has been in storage since dawn.
Let the player find the rope before they can question her account.

Use a Third Person project with [Evidence Board enabled](index.md#open-the-sample).
Create the following assets in your own Content folder. The two samples live
in the plugin’s **Cases** folder and can stay as they are.

## Define the evidence

Choose **Add > Miscellaneous > Data Asset**, pick **Evidence Case** and name
it `DA_Bells`. Enter `bell_tower` for **Case Id**, *The silent bell* for
**Title** and *Was the noon bell heard from the tower?* for **Prompt**.

Add three entries to **Cards**. Each takes a short stable ID and player-facing
text. **Art** accepts a Texture2D. Leave it empty to show the card number.

| Id | Title | Text | Known at Start |
|---|---|---|---|
| `watch` | Watch log | Nia heard the noon bell from the square. | Yes |
| `rope` | Bell rope | The rope has been in storage since dawn. | No |
| `keys` | Key ring | Only the night porter has a spare key. | Yes |

Add a **Relations** entry with Id `conflicts` and Label **Conflicts with**.
Then add one entry to **Rules**.

| Field | Value |
|---|---|
| Id | `other_bell` |
| Card A / Card B | `watch` and `rope` |
| Relation | `conflicts` |
| Question | Nia, could it have been the clock shop’s bell? |

{% include figure.html src="bells.png" alt="The DA_Bells asset with Known at Start cleared on the rope and the other_bell rule expanded." caption="The rule stores IDs. You can revise the clue text without changing your Blueprint." %}

Save the asset. **Check Case** returns an empty string for valid data.
**Check Standalone** warns that the rope needs an outside discovery.
That’s intentional here. A case in the sample’s **Case book** needs to work
entirely on the board.

## Give the player a board

1. Open `BP_ThirdPersonCharacter`. Add **Evidence Board Component** and
   name it `EvidenceBoard`. Set **Initial Case** to `DA_Bells` and compile.
   The component starts the case on BeginPlay.
2. In the Event Graph, connect **R** Pressed to **Discover Card** on this
   component. Set **Card Id** to `rope`. Later, replace R with the event
   for searching the storeroom.
3. On **B** Pressed, use **Create Widget** with **Evidence Board Widget**
   and **Get Player Controller** as **Owning Player**. Store the return
   value. On the widget, call **Bind Board** with `EvidenceBoard`.
4. Bind the widget’s **On Close Requested** to a custom event. Then
   **Add to Viewport**, show the controller’s mouse cursor and call
   **Set Input Mode UI Only** with the widget focused.
5. In your close event, **Remove from Parent**. In the template, hide
   the cursor and use **Set Input Mode Game Only**. In your game restore
   the input settings you started with.

The component owns the case. Keep it when you close the widget. Calling
**Start Case** on every open would erase the investigation.

## Try it

In Standalone Game, press **B**. Only the watch log and key ring appear.
Close the board, press **R**, then **B** again. Select **Watch log** and
**Bell rope** in either order. The new question appears in **Case notes**.

{% include figure.html src="question.png" size="wide" alt="The Watch log and Bell rope linked. The notebook asks Nia about the clock shop’s bell." caption="The rope appears third because the player discovered it last. Use IDs to track clues as the order changes." %}

[Let the player ask Nia the question](blueprint.md).
