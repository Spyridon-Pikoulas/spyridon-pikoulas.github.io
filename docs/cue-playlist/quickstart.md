---
layout: guide
title: "First playlist · Cue Playlist"
nav: First playlist
order: 3
permalink: /docs/cue-playlist/quickstart/
description: "Build a two-cue score from five WAVs and move to the next cue from an Actor Blueprint."
---

# Change the music when a fight ends

Start in a Blank level. You will make the battle passage repeat and let the player hear the ending when the boss falls. Use a short delay to stand in for the boss until you wire up combat.

## Prepare five clips

Use **48 kHz stereo PCM16 WAVs**. Cut the loop so it can play twice in a row without an extra beat. Then audition the same loop followed directly by its outro. Trim any silence you don't want at either join.

| Section | Battle | Calm |
| --- | --- | --- |
| Intro | `01_Battle_Intro.wav` | Leave empty |
| Loop | `01_Battle_Loop.wav` | `02_Calm_Loop.wav` |
| Outro | `01_Battle_Outro.wav` | `02_Calm_Outro.wav` |

Want to try this before recording music? In **Cue Playlist → Demo → River**, copy Quay’s three Sound Waves and both Rapids waves into your game’s Content folder. Keep their original names. Quay plays first and Rapids goes straight into its loop.

## Create the asset

1. Import the five files into your project if you’re using your own music.
2. Select all five Sound Waves in the Content Browser. Right-click a selected wave and choose **Create Cue Playlist**.
3. Open the selected playlist next to the first loop. Confirm that there are two rows. Only the second row has an empty Intro. Save the playlist.

The number sets the initial order. To swap the cues later, drag a row in **Cues** and save. Leave the file names alone.

If your clips already have names you want to keep, right-click empty space in the Content Browser and choose **Miscellaneous → Data Asset → Cue Playlist**. Add a row per cue, give it a label and assign its waves. Every row needs a Loop and an Outro.

## Trigger a change

1. Create a Blueprint Class derived from **Actor**. Name it `BP_Score`.
2. Add **Cue Player** under Components. Select it and assign your new asset to **Playlist**.
3. In the Event Graph, connect **Event BeginPlay** to a **Delay** of four seconds. Drag **Cue Player** from Components into the graph as a reference. Drag from that reference to create **Advance**. Connect **Completed** on the Delay to **Advance**.
4. Compile, save and place one instance of `BP_Score` in the level. Press **Play**.

Playback starts automatically. With the example waves you’ll hear three seconds of bells and one six-second loop. The request lands a second into that loop. The crossing music begins at nine seconds and the drums enter at twelve.

## Connect the boss

Disconnect the Delay and connect a Custom Event called **Boss Defeated** to **Advance**. Give the boss a reference to the placed `BP_Score` and call **Boss Defeated** when its health reaches zero. The battle now lasts as long as the player needs.

Trigger the event once when the fight ends. A condition checked every frame can request another change as soon as the next cue starts.
