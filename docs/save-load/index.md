---
layout: guide
title: "Save & Load System"
guide: "Save & Load System"
nav: Overview
order: 1
permalink: /docs/save-load/
description: "Try a save in the village, restore a character and a physics cube in Unreal’s Third Person template, then add slots, autosaves and migration to your own project."
---

# Save & Load System

Give a chest a **Saveable** component and mark its remaining coins with
**SaveGame**. Empty it in the village, travel to the farm and return.
The chest should still be empty. Write a slot and you can leave the game
and come back to the same chest.

[Get it on Fab](https://www.fab.com/listings/5451cfe0-10b0-43b2-8b0d-57253624b748) ·
[Try the Windows demo](https://github.com/heyheythere-games/save-load-demo/releases/latest) ·
[Install the plugin](install.md) · [Make a save in the Third Person template](quickstart.md)

{% include figure.html src="demo-village.jpg" size="wide" alt="The village market with a cottage, crates and a well beside the path." caption="The village is one end of the demo’s World Partition map. The farm is 600 metres away." %}

## Try a save

To keep earlier demo saves, copy `Saved/SaveGames/SaveLoadDemo` before playing.
**F5** replaces the quicksave. Autosaves rotate during play and travel.
These examples leave manual saves intact.

Unzip the Windows download, run **SaveTryout.exe** and press **Enter**. In the editor,
[show plugin content](install.md#enable-it-in-your-project), open
**Plugins > Save & Load System > Demo > L_Village** and press **Play**.

1. Face the chest and press <kbd>E</kbd> or **X**. The lid opens and you
   collect **12 coins**.
2. Quicksave with <kbd>F5</kbd> or **LB**. Wait for the save to finish.
3. Press <kbd>E</kbd> or **X** again to close the lid.
4. Quickload with <kbd>F9</kbd> or **RB**. The lid should be open and the
   12 coins should still be in your pocket.

To keep a separate copy, press <kbd>Tab</kbd> or **Y** and choose **New save**.
Open the menu again and switch to Load with <kbd>Tab</kbd>, a bumper or the
button on screen. Select the manual save you just made.

{% include figure.html src="demo-slots.jpg" size="wide" alt="The demo’s slot menu with a thumbnail and information for each saved game." caption="Use the slot name, thumbnail and progress summary to tell saves apart." %}

## Try a change that takes you between maps

- **Level streaming.** Break a crate and use the waystone to reach the farm.
  Return to the market. The crate should stay gone even if you didn’t write a
  slot between visits.
- **Spawned actors.** Let the hens out at the farm. Save and load there.
  Look for the same group of hens and check that another flock hasn’t spawned.
- **Map travel.** Enter the cottage and open the larder with <kbd>E</kbd>
  or **X**. Take an apple, close the door and reopen it. The apple should
  stay gone when the room streams back in.
- **Migration.** Load **Before the update** to see how an older save works
  with the current lantern and hen classes.

<div class="gallery">
{% include figure.html src="demo-cells.jpg" alt="The waystone at the farm." caption="World Partition streams out the village while the session keeps its records." %}
{% include figure.html src="demo-hens.jpg" alt="Spawned hens in the farm pen." caption="Each hen has an identity the save can restore." %}
{% include figure.html src="demo-larder.jpg" alt="The cottage larder with apples and barrels." caption="The larder streams separately from the main room." %}
{% include figure.html src="demo-inspector.jpg" alt="The inspector listing actor records over the demo." caption="Open the inspector to compare the live session with what you see." %}
</div>

## When the guest leaves before you save

Run **SaveTryout.exe** twice on one Windows PC with demo **1.1.1**.
Both windows use the same save folder. Use **E** at a door or item prompt.

1. **Host.** Press **Enter**, then **F1**. Leave the outdoor chest closed.
2. **Guest.** Press **Enter**, then **F2** to join. Open the outdoor chest.
   Once you have **12 coins**, press **F2** to leave. Quit with **Esc**, then **Q**.
3. **Host.** After the guest leaves, enter the cottage and open the larder.
   Take **one apple**. Back into the main room, then move towards the open
   door on the left. Press **E** at **Shut the larder**. Look for **4 marked
   actors streamed out**. Press **F5**, wait for the save to finish and quit
   with **Esc** followed by **Q**.
4. **Host.** Relaunch, press **Enter**, then **F1**. Once hosting, press **F9**
   and wait for the cottage to load.
5. **Guest.** Relaunch, press **Enter**, then **F2** to rejoin in the cottage.
   You have **12 coins**. The host has **one apple**.
6. **Host.** Reopen the larder. Only one loose apple remains. Use the front door
   to take both players outside. Shut and reopen the chest. It stays empty.

<div class="gallery">
{% include figure.html src="demo-rejoin.jpg" alt="The blue guest rejoins inside the cottage. The host sees the restore message and has one apple." caption="The host sees the guest return in the cottage, even though the guest left in the village." %}
{% include figure.html src="demo-empty-chest.jpg" alt="The outdoor chest is empty. The guest has 12 coins and the host has one apple." caption="The guest sees 12 coins in the top right and one apple above the host." %}
</div>

On **1.1.0**, have the host return outside and step clear of the doorway before the guest rejoins.

The demo uses a single guest ID. In your own game, [give returning players stable IDs](how-to.md#play-it-in-multiplayer).

## Demo controls

| Action | Keyboard | Gamepad |
|---|---|---|
| Use / drop an apple | E / Q | X / B |
| Open slots | Tab | Y |
| Switch Save and Load inside the menu | Tab | LB / RB |
| Quicksave / quickload in the world | F5 / F9 | LB / RB |
| Inspect records | F3 | D-pad up |
| In-game guide | G | D-pad right |
| Controls | I | D-pad down |

Press <kbd>R</kbd> twice to start over. The demo keeps the slot files.

## Add it to your project

You can keep your game instance, game mode and character. The plugin adds
a game instance subsystem and a **Saveable** actor component.

| If you need to… | Start here |
|---|---|
| Save an actor and its variables | [Chest example](how-to.md#save-your-own-actors) |
| Track state across maps | [Scopes and sessions](concepts.md#scopes) |
| Decide when to save | [Save and quit](how-to.md#save-and-load-from-your-own-blueprints) · [Autosave](how-to.md#autosave) |
| Show a progress summary on each card | [Slot menus](how-to.md#make-a-save-and-load-screen) |
| Keep each player’s state separate | [Multiplayer](how-to.md#play-it-in-multiplayer) |
| Support an older save | [Updates and migration](how-to.md#ship-an-update-that-changes-saves) |
| Investigate a failed load | [Troubleshooting](troubleshooting.md) · [Report fields](reference.md#sl-report) |

## What's in the zip

- **SaveLoad** contains the runtime, slot menu, inspector, storage and migration
  tools. **SaveLoadDemo** contains the example game and its controls.
- **Content/Demo** contains `L_Village`, `L_Cottage` and the streamed
  `L_Cottage_Larder`. In a Blank project you play as the included animated
  traveller. If your project has Quinn and the Third Person animation
  Blueprint, the demo uses them instead.
- **Docs/README.md** includes an offline quickstart. The installation guide
  explains how to [package the example](install.md#package-the-playable-example)
  or [leave it out of your game](install.md#ship-without-the-example).

For Blueprint and C++ projects in **Unreal Engine 5.6, 5.7 and 5.8**.

[Blueprint reference](reference.md) · [Version history](changelog.md) ·
[Email support](mailto:spyridwn.pd@gmail.com)
