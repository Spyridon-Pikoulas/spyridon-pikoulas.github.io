---
layout: guide
title: "Quickstart · Save & Load System"
nav: Quickstart
order: 3
permalink: /docs/save-load/quickstart/
description: "Save a character and a physics cube in Unreal’s Third Person template, move both, then restore their positions and inspect the save slot."
---

# Save and restore two positions

Start with a fresh **Third Person** project and [enable the plugin](install.md).
You’ll push a cube, save, then move both the character and the cube. Loading
should put them back where they were when you saved.

| Object | Saveable scope | Why |
|---|---|---|
| Character | **Player** | The record belongs to the player. |
| Cube | **Level** | The cube belongs to this map. |

## 1. Mark the character

1. Open `BP_ThirdPersonCharacter` in **Content > ThirdPerson > Blueprints**.
2. In **Components**, click **Add** and search for **Saveable**.

    {% include figure.html src="components.png" size="small" alt="The Third Person character with a Saveable component." caption="One Saveable covers the actor and its components." %}

3. Select **Saveable** and set **Scope** to **Player**. Leave **Save Transform** enabled.

    {% include figure.html src="saveable.png" alt="Saveable settings with Player scope and Save Transform checked." caption="Player scope keeps each player’s data separate." %}

4. **Compile** and **Save** the Blueprint.

## 2. Add a physics cube

1. In the template level, open **Window > Place Actors** and drag a **Cube**
   onto a flat stretch of floor a few steps in front of **Player Start**.

    {% include figure.html src="place.png" alt="Cube in the Place Actors search results." caption="Use the basic Cube shape." %}

2. In **Details**, set **Mobility** to **Movable**. Under **Physics**, enable
   **Simulate Physics** so you can push the cube.
3. At the top of **Details**, click **Add** and add **Saveable**.
   Leave its **Scope** set to **Level**.

    {% include figure.html src="cube.png" alt="The cube with a Saveable component." caption="This instance is identified by its level and actor name." %}

4. Save the level.

## 3. Bind three keys

Open **Blueprints > Open Level Blueprint**. Right-click the graph to add key
events for <kbd>F5</kbd>, <kbd>F9</kbd> and <kbd>Tab</kbd>. Connect each
**Pressed** pin as shown. Use the **Save Load** game instance subsystem
as the target for each call.

| Key | Node | Input |
|---|---|---|
| F5 | **Quicksave** | Writes the Quicksave slot |
| F9 | **Quickload** | Reads the same slot |
| Tab | **Show Slot Menu** | Set **Mode** to **Load** and connect **Get Player Controller** to **Player** |

{% include figure.html src="graph.png" size="wide" alt="The three key events connected to Quicksave, Quickload and Show Slot Menu using the Save Load subsystem." caption="The Level Blueprint for the example. Compile and save it." %}

**Free the editor shortcuts.** Unreal can use F5 for shader complexity and F9
for a screenshot. Choose other keys or put the following bindings in your
project’s `Config/DefaultInput.ini` and restart the editor.

```ini
[/Script/Engine.PlayerInput]
-DebugExecBindings=(Key=F5,Command="viewmode shadercomplexity")
-DebugExecBindings=(Key=F9,Command="shot showui")
```

## 4. Check the result

Press **Play**. Walk into the cube and step aside. Wait until it comes to rest.

{% include figure.html src="pushed.jpg" size="wide" alt="The character beside the pushed cube." caption="Notice the cube’s position against the floor grid." %}

Press <kbd>F5</kbd> and wait for the save to finish. Walk around the cube and
push it well away from its saved position.

<div class="gallery">
{% include figure.html src="saved.jpg" alt="The character and cube at the time of the quicksave." caption="At the quicksave." %}
{% include figure.html src="moved.jpg" alt="The character and cube have moved after saving." caption="After moving both." %}
</div>

Press <kbd>F9</kbd>. The map reloads. Compare the positions with the first
picture. You should see the earlier arrangement.

{% include figure.html src="loaded.jpg" size="wide" alt="The character and cube back at their saved positions." caption="Both transforms restored from one slot." %}

Press <kbd>Tab</kbd> and find **Quicksave** in the Load menu. Check the
thumbnail and level name. Close the menu with <kbd>Esc</kbd>.

{% include figure.html src="menu.jpg" size="wide" alt="The slot menu showing the Quicksave entry and its thumbnail." caption="The menu can show the contents of the slot header without loading the map." %}

## Next

- [Save a chest’s open state](how-to.md#save-your-own-actors) with a **SaveGame** variable.
- [Build your own slot screen](how-to.md#make-a-save-and-load-screen).
- For a fresh playthrough use **New Game**. **Open Level** keeps the current
  [session](concepts.md) when you travel.
- If the cube stays where you pushed it, check **Movable** and **Save Transform**
  first, then see [Troubleshooting](troubleshooting.md).
