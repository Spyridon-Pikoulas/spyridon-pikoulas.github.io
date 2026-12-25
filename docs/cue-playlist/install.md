---
layout: guide
title: "Install · Cue Playlist"
nav: Install
order: 2
permalink: /docs/cue-playlist/install/
description: "Enable Cue Playlist and open the sample Blueprint and river map in Unreal Engine 5.6 to 5.8."
---

# Install Cue Playlist

1. Install **Cue Playlist** from your Fab Library to the engine version used by your project. The plugin supports Unreal Engine 5.6, 5.7 and 5.8.
2. Open your project. Under **Edit → Plugins**, search for `Cue Playlist`, enable it and restart Unreal.
3. In the Content Browser, turn on **Settings → Show Plugin Content** and **Show Engine Content**.

## Open the example

Under **Cue Playlist → Demo**, open **L_River**. Select the **Lanterns on the River** actor in the Outliner. The editor shows a preview card. Press **Play** with one player and game audio enabled to see the animated river.

Open **BP_RiverLantern** and select its **Music** component. The magnifying glass beside **Playlist** takes you to the four-row asset in **Demo → River**. Open the **Event Graph** to see how **Send Lantern** calls **Advance**.

{% include figure.html src="send-lantern.png" alt="The sample Event Send Lantern calls Advance on the Music component." caption="The player controller sends one event. The Cue Player handles the timing." %}

For your own level you only need a playlist and a Cue Player. The map, lantern and illustrations can stay in the plugin.

## C++ projects

Blueprint setup works without editing C++. To use the component from C++, add `CuePlaylist` to your game module’s dependencies and include `CuePlaylist.h`. The runtime classes are `UCuePlaylist` and `UCuePlayer`. The menu and asset builder live in the editor module.

To remove the plugin, remove the components, asset references and C++ dependencies from your game first. Save, disable the plugin and restart.
