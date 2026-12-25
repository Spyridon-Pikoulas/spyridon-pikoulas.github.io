---
layout: guide
title: "Retakes and saves · Wildlife Field Guide"
nav: Retakes and saves
order: 5
permalink: /docs/wildlife-field-guide/saves/
description: "Keep one photograph per discovery, change the picture without repeating rewards and choose where the journal is saved."
---

# Retakes and saves

One photograph can capture several animals and illustrate several pages.
If your first picture of
[Daystar](daystar.md) catches it blooming, the species page and the pollen
note both use that image. A later bloom retake can replace just the pollen
picture. The species page keeps the original.

## Reward the discovery

Bind **On Discovered** on the **Wildlife Guide** component. Break its
**Wildlife Page** and check **Species Id** and **Note Id**.

| Species Id | Note Id | What the player earned |
|---|---|---|
| `Daystar` | None | First sighting |
| `Daystar` | `Pollen` | The bloom note |

For one seed per species, grant only when **Note Id** is None.
For one seed per page, grant on both events. A first shot can earn both.
Retaking a picture and loading the journal never grant either again.

Use **On Journal Changed** to refresh your UI. **Get Pages** gives you
the saved text and **Photo Id** for each page. Pass that ID to **Get Photo**
to display the image. **Get Next Hint** takes a species ID and returns
the first hint whose note is still missing.

## Replace a photo

The widget opens a comparison when the shot captures only known pages.
Take a shot during the same activity to replace its note picture. To update
a first sighting, photograph the subject without a matching activity.

{% include figure.html src="retake.jpg" size="wide" alt="Two pictures of Bracken in the same pose appear side by side for the At ease page." caption="Enter accepts the new picture. Esc keeps the original. The first sighting stays as it was." %}

With your own UI, handle **Retake** from **On Photo Finished**.

1. Show **Get Retake Photo** alongside the current picture for each page
   in **Get Retake Pages**.
2. When the player decides, call **Resolve Retake** once. Check **Keep**
   to use the new image for all listed pages. Clear it to keep the originals.
3. Wait for **Replaced**, **Discarded** or **Save Failed**. Another shot
   can’t start while a choice or write is pending.

## Let the guide save

During loading, call **Open Slot** on the guide with a plain slot name
such as `Nursery` and **User Index** 0. Check the return value and read
**Problem** even on success.

- A new slot starts empty. A successful discovery or replacement saves
  automatically. **On Discovered** waits for the write to succeed.
- Reserve `Nursery_Wildlife_A` and `Nursery_Wildlife_B` for this journal.
  Only one guide can own the slot at a time.
- The guide opens the newest valid copy. If it had to recover, show the
  warning. If neither existing copy is readable, opening fails without
  overwriting either. Keep the shutter disabled until a valid slot opens.
- On **Save Failed**, the preceding journal remains intact. Let the player
  retry the shot. Finish any retake and wait for **Is Busy** to clear
  before travelling or quitting.

## Save with the rest of your game

For a purchase, quest or reward that must load alongside its evidence,
keep the default in-memory journal. Skip **Open Slot**.

1. Add a **Wildlife Journal** variable to your SaveGame Blueprint.
   Once the photo is finished, store **Capture Journal** and your game
   state together, then use your usual save operation.
2. After loading, call **Restore Journal** with that variable. If it fails,
   inspect **Problem** before changing the save. On success the guide
   uses in-memory storage, even if a slot was open earlier.

A game-owned save includes the image bytes. Its serialization cost belongs
to your save path. The built-in slot timings below apply only to **Open Slot**
and the guide’s own writer.

## Budget for a growing album

Each retained exposure stores one PNG, at most 800 pixels on its longer
edge. Pages sharing a photograph share its bytes. The built-in writer
packs images on a worker and writes the full journal asynchronously.
**Open Slot** reads and checks both copies synchronously.

| Pictures | Shutter to finish | Open Slot |
|---|---|---|
| 10 | 83 ms | 2 ms |
| 25 | 83 ms | 6 ms |
| 50 | 87 ms | 12 ms |
| 100 | 107 ms | 23 ms |

We photographed the same flower under 100 different IDs on Windows DX12
in UE 5.6.1 at 1600 × 900 with a Ryzen 9 9950X and RTX 4060.
At 100 photos, both save files together used
68.5 MiB. The median slowest frame per shot was 9.09 ms against 8.23 ms
at idle. These are medians from ten shots and three reopens at each size.
Image detail, hardware and other work running at the same time affect the
result. Measure with your own scenes.
