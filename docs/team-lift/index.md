---
layout: guide
guide: "Team Lift"
title: "Team Lift"
nav: Lantern workshop
order: 1
permalink: /docs/team-lift/
description: "Take both handles on one keyboard, or carry the lantern with a partner in a network game."
---

# Team Lift

Two players take opposite handles on a case. Steer together to clear a narrow gate, then lower the lantern onto a brass plate to open the shutter.

{% include figure.html src="workshop-blocked.png" alt="The red courier is up against the left post. Teal has room to move, but the case has stopped." caption="The red courier needs more room. Back up together, then step right to line up with the arrows." %}

[Get it on Fab](https://www.fab.com/listings/7bbff4a0-c9cf-4258-886c-ec2dfb923268) ·
[Try the Windows demo](https://github.com/heyheythere-games/team-lift-demo/releases/latest) · [Install Team Lift](install.md) · [Build a delivery in Third Person](quickstart.md)

## Play both couriers

1. In the Windows demo, press **Space** to start. In Unreal, open `L_Workshop` under **Team Lift → Demo**. Set **Net Mode** to **Play Standalone** with one player and press **Play**.
2. Tap <kbd>E</kbd> for red, then <kbd>Enter</kbd> for teal. The second grip starts the lift.
3. Hold <kbd>W</kbd> and <kbd>Up</kbd> together. Release the keys when the pair stops at the left post.
4. Back up with <kbd>S</kbd> and <kbd>Down</kbd>. Sidestep with <kbd>D</kbd> and <kbd>Right</kbd> until the case lines up with the brass plate.
5. Go forward together. Stop when you see **On the brass plate** and tap either grip key once. The lantern lights and the shutter rises.

{% include figure.html src="workshop-lit.png" alt="The two couriers stand beside the glowing lantern on the plate. The shutter has lifted." caption="The shutter opens once the case is down on the plate. Either courier can lower it." %}

If you set the case down short, take both handles again. Try holding opposite directions to see what the other courier chose.

| Role | Move | Grip or lower |
|---|---|---|
| Red on one keyboard | WASD | E |
| Teal on the same keyboard | Arrows | Enter |
| [Network game](install.md#connect-two-computers), each player | WASD | E |

Press <kbd>I</kbd> for Controls, <kbd>G</kbd> for the Guide and <kbd>H</kbd> to hide or show the HUD. Press the same key again to toggle it. The host can restart with two taps of <kbd>R</kbd> within three seconds.

## Build your own puzzle

Use two Characters on a static, level floor. Keep your cameras and movement bindings. A load can face any direction when placed. It keeps that heading while carried.

- [Make the first delivery](quickstart.md) and print the load name on the server.
- [Fit a different case](how-to.md#fit-a-different-case), change the input or open a door.
- [Check the floor and clearance](concepts.md#leave-room-to-lower) if a route looks wide enough but the group stops.

## Inside the plugin

| Folder | What it contains |
|---|---|
| `Content/Demo` | Workshop map, lantern, couriers and scenery |
| `Source` | TeamLift runtime, TeamLiftGraph editor node and TeamLiftDemo workshop code |
| `Docs` | Offline quickstart |

The workshop runs in a Blank project. The template pose uses Simple Quinn or Manny from your Third Person project. The plugin targets Windows and Mac. The Third Person walkthrough uses Unreal Engine 5.6.1 on Windows.

[Reference](reference.md) · [Troubleshooting](troubleshooting.md) · [Email support](mailto:spyridwn.pd@gmail.com)
