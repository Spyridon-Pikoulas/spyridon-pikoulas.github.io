---
layout: guide
title: "Install · Floor Cutaway"
nav: Install
order: 2
permalink: /docs/floor-cutaway/install/
description: "Enable Floor Cutaway in Blueprint and C++ projects and find the example level."
---

# Install Floor Cutaway

Enable the plugin in each project where you need cutaways. A Blueprint project can use the engine installation directly.

## Enable the plugin

1. From your Fab Library, install **Floor Cutaway** to the engine version used by your project.
2. Open the project. Choose **Edit → Plugins** and search for `Floor Cutaway`.
3. Tick **Floor Cutaway** and restart the editor when prompted.

    {% include figure.html src="plugins.png" alt="The Plugins window shows Floor Cutaway by heyheythere with the checkbox enabled." caption="The enabled plugin in Unreal Engine 5.6.1." %}

4. In **Place Actors**, search for `Floor Cutaway`. You can now [place a cutaway in your level](quickstart.md).

## Find the example

In the Content Browser, open **Settings**. Turn on **Show Plugin Content** and, for an engine installation, **Show Engine Content**. Select **All** and search for `L_Inn`. Open the level in the Floor Cutaway plugin and [try the controls](index.md#try-the-inn).

## Use the runtime from C++

In your module’s `.Build.cs` constructor, add the runtime module.

```cpp
PrivateDependencyModuleNames.Add("FloorCutaway");
```

Use a public dependency instead if your module’s public headers expose these types. Rebuild the editor target, then try the [mouse trace example](how-to.md#click-through-the-roof). Keep editor selection tools out of game modules.

## Package the inn

If you ship the example, include `/FloorCutaway/Demo/L_Inn` in the maps to cook. Add `/FloorCutaway/Demo/Guide` to **Project Settings → Packaging → Additional Asset Directories to Cook**. The in-game book loads its pictures by path. Open it with **G** in the packaged game to check all three pages.

## Update or remove

Back up the project and close the editor before updating the plugin for that engine. Reopen a map with a cutaway and walk through a transition to confirm the new version is active.

To remove the plugin, first remove cutaway actors, node calls, example asset references and C++ dependencies from your project. Save the affected levels and Blueprints. Disable **Floor Cutaway** under **Edit → Plugins** and restart.
