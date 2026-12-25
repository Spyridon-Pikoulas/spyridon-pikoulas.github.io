---
layout: guide
guide: "Cue Playlist"
title: "Cue Playlist"
nav: Lanterns on the River
order: 1
permalink: /docs/cue-playlist/
description: "Hear how one gameplay event moves a score from a repeating passage through an outro into the next cue."
---

# Cue Playlist

A boss falls halfway through a bar. Your game calls **Advance** once. The band finishes the loop, plays the ending you wrote and moves into the next cue.

<video controls playsinline preload="none" style="width:100%;height:auto;aspect-ratio:16/9" aria-label="Lanterns on the River. Four cues connected by the player." poster="/docs/cue-playlist/shots/quay.jpg" src="/docs/cue-playlist/shots/river.mp4"></video>

[Get it on Fab](https://www.fab.com/listings/134fcc48-bfe6-425b-bf9d-1ed6ea6446fe) · [Play the 45-second journey](/docs/cue-playlist/shots/river.mp4) · [Try the Windows demo](https://github.com/heyheythere-games/cue-playlist-demo/releases/latest) · [Use your own music](quickstart.md)

## Listen for the change

The lantern lights up when you send it. Watch the diamond on the music bar. The crossing starts when the diamond reaches the end of **Loop**. The next scene appears as the outro ends.

| Time in the video | What to listen for |
| --- | --- |
| 0:00 · Quay | Glass bells over harp. The intro gives way to a six-second loop. |
| 0:12 · Reeds | A pipe takes the melody. The player sends the lantern during the intro. You still hear one full loop. |
| 0:24 · Rapids | The drums start immediately. This cue has no intro. |
| 0:33 · Dawn | Strings carry the tune onto the lake. One more crossing takes you back to Quay. |

In the game, wait before sending the lantern. The loop can play as many times as you want. Try pressing again during a crossing. You still arrive at the next stop.

## Play it yourself

Extract **LanternsDemo-Win64.zip**, run **LanternsDemo.exe** and press a key to begin. To play inside Unreal, [open the river map](install.md#open-the-example).

| Action | Keyboard or mouse | Gamepad |
| --- | --- | --- |
| Send the lantern | Space or left click | Bottom button |
| Controls | I | D-pad down |
| Guide | G | D-pad right |
| Show or hide the display | H | D-pad up |
| Return to Quay | R twice | Top button twice |

In the Windows demo, press **Esc** to pause or resume. Press **Q** while paused to quit.

## Build your score

- [Make a playlist from Sound Waves](quickstart.md) and trigger a change in a Blank level.
- [Drive a transition from the music](playback.md) with the same state the lantern uses.
- [Replace a loop and package the game](troubleshooting.md) without rebuilding your playlist by hand.
