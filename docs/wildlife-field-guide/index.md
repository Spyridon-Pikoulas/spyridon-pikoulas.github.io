---
layout: guide
title: "Wildlife Field Guide"
guide: "Wildlife Field Guide"
nav: Woodland walk
order: 1
permalink: /docs/wildlife-field-guide/
description: "Build a photo journal in Unreal Engine. Try the woodland walk, then connect your own camera and actors to new field notes."
---

# Wildlife Field Guide

Photograph a doe and the game saves her first sighting as a journal page.
Press **Tab** to open the book. Catch her grazing and you earn a note
about the way she feeds. Every picture comes from your game camera.

[Get it on Fab](https://www.fab.com/listings/50a96a50-cce9-40c3-990d-ce1dc78cf143) ·
[Play the Windows demo](https://github.com/heyheythere-games/wildlife-field-guide-demo/releases/latest)
· [Use your own camera](quickstart.md) · [Add a subject](daystar.md)

{% include figure.html src="walk.jpg" size="wide" alt="Bracken stands in the meadow near a brook. The viewfinder shows zero of seven pages and a hint to watch her ears." %}

## Try the woodland walk

In the Unreal editor, enable **Wildlife Field Guide** and restart.
In the Content Browser **Settings**, show **Plugin Content** and, for
an engine installation, **Engine Content**. Open **Wildlife Field Guide
Content → Demo → Woodland → L_Woodland** and press **Play** with one player.
The Windows demo starts here too.

1. Wait until Bracken stands still with her head level. Keep her muzzle
   and body in frame and press **F**. A first shot during a recognised
   pose earns two pages.
2. Open the book with **Tab**. Read **Watch for**. Close the book and try
   again when her muzzle dips into the grass.
3. Follow the left bank. Find the blue kingfisher on the bare branch,
   zoom in and wait for it to turn. Two sightings and five behaviour
   notes fill the seven pages.

{% include figure.html src="book.jpg" size="wide" alt="The journal displays a photo of Bracken and the At ease note. The hint suggests looking for her muzzle in the grass." caption="The photograph shows the scene before the game's HUD is drawn." %}

## Controls

| Action | Keyboard and mouse | Gamepad |
|---|---|---|
| Walk and look | WASD and mouse | Left and right sticks |
| Zoom in or out | Wheel up or down | RB or LB |
| Take a picture | Left click or F | RT |
| Open journal | Tab | Y |
| Turn pages | Left or Right | D-pad or shoulders |
| Scroll a long note | Up, Down or wheel | D-pad Up or Down |
| Enlarge photo or accept retake | Click or Enter | A |
| Back or keep original | Esc, Tab or right click | B or Y |
| Return to start | R | D-pad Up |
| Trail map and menu | P | Menu |

The walk saves new pages and accepted retakes automatically to
`WildlifeWalk`, user 0. Returning to the start resets your viewpoint
and zoom. Your pictures stay in the book, even after you quit and return.

## Build your own

- [Connect your player controller](quickstart.md) to the viewfinder and book.
- [Make a flower with two pages](daystar.md) using an actor from your game.
- [Tune framing and visibility](subjects.md) for a moving animal.
- [Give a reward once](saves.md) and choose how to store the journal.

For help, [email support](mailto:spyridwn.pd@gmail.com) with your Unreal
version, camera settings and the message shown when you take the shot.
