---
layout: guide
guide: "Floor Cutaway"
title: "Floor Cutaway"
nav: The inn
order: 1
permalink: /docs/floor-cutaway/
description: "Try two local views in the same inn. Cut away a roof and upper floor for the guest downstairs while the guest upstairs still sees the loft."
---

# Floor Cutaway

Send Juniper to the loft and leave Mara in the taproom. Juniper sees the floor under her feet. Mara sees the tables below it.

{% include figure.html src="split.jpg" alt="The same inn in split screen. Juniper stands by a bed in the loft on the left. Mara stands beside the stairs in the taproom on the right." caption="Two local players, one building. The wooden deck stays visible for Juniper while Mara looks down at the stone floor." %}

[Try the Windows demo](https://github.com/heyheythere-games/floor-cutaway-demo/releases/latest) · [Install](install.md) · [Hide your first roof](quickstart.md)

## Try the inn

Extract the entire Windows download and run `CutawaysDemo/CutawaysDemo.exe`. Press <kbd>Enter</kbd> at the title screen.

In Unreal, [enable the plugin](install.md) and open `L_Inn` under **Floor Cutaway → Demo**. In the **Play** options, set **Net Mode** to **Play Standalone** with one player, then press **Play**. The inn adds the other local player.

1. From outside, press <kbd>Space</kbd> to send Juniper to the loft and Mara to the taproom. Look for the wooden deck in one view and the stone floor in the other.
2. Press <kbd>T</kbd> to see where the same ray lands for each guest. One target sits on the boards upstairs and the other on the stone below.
3. Press <kbd>Space</kbd> again. As the guests cross on the stairs, their views and targets swap.
4. With Juniper back in the taproom, press <kbd>S</kbd> once. The roof returns in her view. Mara can still see inside.

{% include figure.html src="exit.jpg" alt="Juniper is outside with the red roof visible. Mara is still inside with the loft open." caption="Each player gets the roof back on leaving. Press **R** to bring both guests outside." %}

| Action | Keyboard | Gamepad |
|---|---|---|
| Juniper, one stop in or out | W or S | LB or LT |
| Mara, one stop in or out | Up or Down | RB or RT |
| Take opposite floors, then swap | Space | A |
| Show or hide the trace targets | T | X |
| Walk both guests outside | R | B |
| Controls | I | D-pad Down |
| Guide | G | D-pad Right |
| Hide or show the labels | H | Y |

## Use your own building

- [Hide a roof](quickstart.md) in a solo game or an existing split-screen project.
- [Add a loft](how-to.md#add-a-loft) and let the stairs set its transition.
- [Click through the roof](how-to.md#click-through-the-roof) without changing collision.

The plugin works with **separate mesh actors**. It cannot cut a single merged building apart. It uses the local player views your game already creates. The inn sets up two views for the example.

[How it works](concepts.md) · [Reference](reference.md) · [Troubleshooting](troubleshooting.md) · [Email support](mailto:spyridwn.pd@gmail.com)
