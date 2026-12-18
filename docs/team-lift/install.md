---
layout: guide
title: "Install · Team Lift"
nav: Install
order: 2
permalink: /docs/team-lift/install/
description: "Enable Team Lift, open the workshop and connect a second player on a local network."
---

# Install Team Lift

The workshop includes both couriers. You can try it before making any changes to your own character.

## Enable the plugin

1. In your Fab Library, install **Team Lift** to the Unreal Engine version your project uses.
2. Open the project. In **Edit → Plugins**, search for `Team Lift`, tick the plugin and restart the editor.
3. In the Content Browser, open **Settings** and enable **Show Plugin Content** and **Show Engine Content**.
4. Select **All** and search for `L_Workshop`. Open the map under **Team Lift → Demo**. [Try both roles on one keyboard](index.md#play-both-couriers).

A Blueprint project can use the engine installation directly. In your own level, look for **Team Load** and **Team Lift Target** in **Place Actors**. Add **Team Carrier** from the Character Blueprint’s **Components** panel.

## Connect two computers

Use matching copies of the project and plugin on two computers on the same local network. Run **Standalone Game** on each. In development builds with the Unreal console enabled, use the following commands.

1. On the host, open the console with <kbd>~</kbd> and enter `open /TeamLift/Demo/L_Workshop?listen`.
2. On the second computer, enter `open 192.168.1.25`, replacing the example address with the host’s LAN IPv4 address.
3. Check that each screen marks its own player. Both players use <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> and <kbd>E</kbd>.

{% include figure.html src="teal.png" alt="The guest sees Teal marked YOU and Red marked Blocked at the left post." caption="Read **YOU** to find your courier. Both players see which side is blocked." %}

For the [first delivery](quickstart.md), host your saved Third Person level instead. In the UE 5.6 template, the command is `open /Game/ThirdPerson/Lvl_ThirdPerson?listen`. If your game already connects players, use its normal host and join flow.

## Use C++ or package the workshop

Add the runtime module to your game module’s `.Build.cs` and rebuild. Use a public dependency if your public headers expose its types.

```csharp
PrivateDependencyModuleNames
    .Add("TeamLift");
```

For the workshop, include `/TeamLift/Demo/L_Workshop` in the maps to cook. Add `/TeamLift/Demo` under **Project Settings → Packaging → Additional Asset Directories to Cook** so the courier and lamp meshes are available by path. Your own puzzles can use the runtime without the workshop map.

## Update or remove

Back up the project and close Unreal before updating. Reopen a map and try a lift and a release. To remove the plugin, reconnect the original pose to **Output Pose**, remove Team Lift actors, components, references and module dependencies, then save. Disable the plugin and restart.
