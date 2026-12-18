---
layout: guide
title: "Use your own camera · Wildlife Field Guide"
nav: Use your own camera
order: 2
permalink: /docs/wildlife-field-guide/quickstart/
description: "Connect a Blueprint player controller to the game camera, viewfinder and field journal in an existing project."
---

# Use your own camera

Open **Edit → Plugins**, enable **Wildlife Field Guide** and restart the
editor. These graphs use the Third Person template. Keep your pawn,
camera, game mode and existing input setup.

{% include figure.html src="plugins.png" size="wide" alt="The enabled Wildlife Field Guide 1.0.0 plugin with its kingfisher icon." %}

The shutter reads the active game view. Use one local player with a
perspective camera, deferred rendering and single-sample SDR output.
[Check the camera limits](subjects.md#camera-and-rendering) before you
build around it.

## Open the journal slot

1. Open the **Player Controller** Blueprint used by your game mode.
   Add a **Wildlife Guide** component and name it `FieldGuide`.
2. Create a custom event called `PrepareJournal`. You’ll wire it below.
3. At the end of your local **BeginPlay** setup, call **Open Slot** on
   `FieldGuide` with **Slot Name** `Nursery` and **User Index** 0.
   Branch on the return value. On success call `PrepareJournal`.
   On failure show **Problem** and leave photography disabled.

{% include figure.html src="slot.png" size="wide" alt="BeginPlay calls Open Slot on FieldGuide. Success calls Prepare Journal and failure prints the problem." caption="Print Text helps while developing. In a game, surface any recovery warning in Problem even when the slot opens." %}

For a [game-owned save](saves.md#save-with-the-rest-of-your-game), skip
**Open Slot** and call `PrepareJournal` after restoring your journal.

## Give the player the viewfinder

From `PrepareJournal`, **Create Widget** with **Class** set to
**Wildlife Journal Widget** and **Owning Player** set to **Self**.
Promote the return value to a variable called `Journal`.

1. From `Journal`, **Bind Event to On Journal Toggled**. Drag from its
   red **Event** pin and add a custom event called `JournalToggled`.
2. Continue the white execution wire from the bind node to **Bind Guide**
   with `Journal` as the target and `FieldGuide` as **Component**.
   Then **Add to Viewport** with `Journal` as the target.
3. On `JournalToggled`, branch on **Open**. When true, show the mouse cursor
   and **Set Input Mode UI Only** with **Self** as Player Controller and
   `Journal` as **In Widget to Focus**. When false, hide the cursor and
   **Set Input Mode Game Only**, or restore your previous input mode.

{% include figure.html src="widget.png" size="wide" alt="Player Controller creates and binds the journal, then routes focus between the widget and the game." caption="Use the toggled event for focus. A retake opens the comparison automatically, even if the player never pressed the journal key." %}

## Bind two buttons

In this example **F → Pressed** calls **Take Photo** on `FieldGuide`
and **Tab → Pressed** calls **Show Journal** on `Journal` with **Open**
checked. For Enhanced Input, use **Started** on your own actions.

The graph shows the successful path. Put an **Is Valid** node on each
**Pressed** wire and use `Journal` as the input object. Connect only the
valid output. If **Open Slot** fails, both buttons will stay inactive.

{% include figure.html src="controls.png" size="wide" alt="F takes a photo through FieldGuide and Tab opens the Journal widget." %}

**Keyboard Controls** and **Gamepad Controls** on the widget are labels.
Set them to match your bindings. Call **Set Gamepad** when changing devices.
To use the book with your own HUD, clear **Show Viewfinder**.

Press Play. You should see the framing marks. Press **Tab** to open the
empty book and **Tab** again to return to the game. In a standalone game
**Esc** also works. In the editor it can stop the play session. Next,
[make a flower the player can photograph](daystar.md).
