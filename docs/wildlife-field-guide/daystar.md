---
layout: guide
title: "Make a new subject · Wildlife Field Guide"
nav: Make a new subject
order: 3
permalink: /docs/wildlife-field-guide/daystar/
description: "Photograph a flower while it’s closed, then catch the bloom to earn a second journal page."
---

# A flower with two pages

Use any Blueprint actor with two visible states. We built a potted flower
from simple shapes in the Third Person template for this example. You’ll
need a [working shutter](quickstart.md) and your own actor. The plugin
ships with a deer and a kingfisher.

{% include figure.html src="daystar-bud.jpg" size="wide" alt="The Third Person character beside a closed pink flower in the player’s viewfinder." caption="The active game camera takes the picture. Anything visible in the scene, including the player, can appear in the photo." %}

## Write the pages

Add `Garden.Open` under **Project Settings → Gameplay Tags**.
In the Content Browser choose **Add → Miscellaneous → Data Asset**,
pick **Wildlife Species** and name it `DA_Daystar`.

Set **Species Id** and **Common Name** to `Daystar`. The **Description**
is the first sighting text. Add one entry to **Behaviours**.

| Field | Example |
|---|---|
| Id | `Pollen` |
| Activity | `Garden.Open` |
| Heading | A feast at noon |
| Text | When the petals open, bees can reach the bright gold pollen at the centre of the flower. |
| Hint | Look for the golden centre as the petals open. |

{% include figure.html src="daystar.png" size="wide" alt="DA_Daystar with the Pollen note expanded in the Wildlife Species editor." %}

Keep IDs stable after release. All copies of the flower should share
`DA_Daystar`. Using the same ID on two different species assets can block
the shot. Give each behaviour its own ID and tag within that species.

## Place two samples

In the flower Blueprint, add **Wildlife Subject** as a child of the
root or mesh. Name it `Subject`, place it at the centre of the flower
head and assign `DA_Daystar` as **Species**. Leave **Activity** empty.

Our upright flower has a thick head and a thinner stem. With **Socket**
empty, offsets are relative to `Subject`. Both samples are **Required**.

| Sample | Offset in cm | Radius |
|---|---|---|
| Flower head | 0, 0, 0 | 40 cm |
| Stem | 0, 0, −39 | 16 cm |

{% include figure.html src="samples.png" alt="Wildlife Subject with two required samples, Minimum Clear 2 and Minimum Size 0.045." caption="Adapt these values to the size and shape of your actor. Put both points inside visible geometry." %}

Leave **Minimum Clear** at 2 and **Minimum Size** at 0.045.
[Adjust the samples](subjects.md) if the plant is smaller or its head moves.

## Mark the bloom

Add two custom events. Drag from `Subject` to call **Set Activity**.
Wire `BloomStarted` to **Set Activity** with **Next** set to `Garden.Open`.
Wire `BloomEnded` to a second **Set Activity** with **Next** cleared to None.
Call the first event when the petals are fully open and the second as
they begin to close.

{% include figure.html src="activity.png" alt="BloomStarted sets Garden.Open. BloomEnded clears the activity on the same Wildlife Subject." caption="Call these events from your animation or interaction logic. The tag records what is visible. Your game animates the petals." %}

## Try both states

1. Place the flower in view. With the petals closed, press **F** once.
   Open the journal with **Tab**. You should see **Daystar** and the hint
   about the golden centre. Press **Tab** again to return.
2. Open the flower, then photograph it again. **A feast at noon** should
   appear as a second page. If you got a comparison instead, check the tag
   on `Subject` when the shutter fires. The match must be exact.
3. Reframe the open flower and shoot again. Choose **Use new photo**.
   Restart with the same slot. The bloom page should use the new
   picture and the first sighting should still show the bud.

{% include figure.html src="daystar-note.jpg" size="wide" alt="The player’s open-flower photograph alongside the unlocked A feast at noon note." %}

[Attach a reward to the new page](saves.md#reward-the-discovery).
