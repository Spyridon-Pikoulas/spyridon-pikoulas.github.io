---
layout: guide
title: "Quickstart · NPC Behavior & Daily Life System"
nav: Quickstart
order: 3
permalink: /docs/npc-daily-life/quickstart/
description: "Give a villager a job, a lunch break and a bed in Unreal Engine's Third Person template. Inspect the scores driving each decision and change her routine."
---

# Give Ada a working day

Start with [the plugin enabled](install.md) in the Third Person template. You’ll place
one villager, three destinations and a navigation volume. The score panel will show why
Ada chooses work, food or sleep. You can do it entirely in the editor.

{% include figure.html src="panel.jpg" size="wide" alt="Ada working in the arena with her needs, plan and behaviour scores displayed." caption="The goal for the first morning. Work wins and the panel shows which other choices are available." %}

## 1. Place a villager

1. Open **Window > Place Actors** and search for `NL`. Drag **NL Character** onto the floor south
   of the player start, near X `-1200` and Y `0`. Leave her capsule resting on the ground.
   Name her `Ada` in the Outliner.

    {% include figure.html src="place.png" alt="The Place Actors panel searched for NL, listing NL Character, NL Spot, and the demo's NL Demo Sky, NL Demo Villager and NL Demo Walker." caption="**NL Character** and **NL Spot** in **Place Actors**. The NL Demo ones are the demo town's." %}

2. In **Details**, select **Mesh**. Set the skeletal mesh first, then the animation fields.

    | Field | Value |
    |---|---|
    | Skeletal Mesh Asset | `SKM_Quinn_Simple` |
    | Animation Mode | **Use Animation Blueprint** |
    | Anim Class | `ABP_Unarmed` |

    {% include figure.html src="mesh.png" alt="The NL Character's Mesh component in Details: Animation Mode Use Animation Blueprint, Anim Class ABP_Unarmed, Skeletal Mesh Asset SKM_Quinn_Simple." caption="The template's Quinn, walking with its own Anim Blueprint." %}

3. Select **Brain**. Give Ada the supplied villager role and the name the debugger will use.

    | Field | Value |
    |---|---|
    | Display Name | `Ada` |
    | Role | `R_Villager` |

    {% include figure.html src="brain.png" alt="The Brain component in Details: Display Name Ada, Role R_Villager, and below them Behaviors, Needs, Faction, Schedule and Anim Set left empty for the role's." caption="The Brain: her name and her role. What's left empty comes from the role." %}

The role gives Ada a work schedule and three needs, **Food**, **Energy** and **Social**.
Leave **Behaviors** and **Schedule** on the component empty to use the role as supplied.

## 2. Place her spots

Drag three **NL Spot** actors into the level. Give each a name in the Outliner,
choose its **Kind** in Details and set the horizontal coordinates in centimetres.
Keep Z on the floor. The arrow shows which way Ada will face.

| Actor | Kind | X | Y | Yaw |
|---|---|---|---|---|
| `WorkSpot` | `NPC.Spot.Work` | −1100 | −900 | 180° |
| `EatSpot` | `NPC.Spot.Eat` | −1100 | 900 | 180° |
| `SleepSpot` | `NPC.Spot.Sleep` | −1300 | 0 | 0° |

**Give Ada her own bed.** Select Ada’s Brain and set **Save Id** to `Ada`.
On `SleepSpot`, set **Reserved For** to `Ada` too. Leave this field empty on
the work and meal spots so other villagers can use them.

{% include figure.html src="spot.png" alt="The NL Spot's Details: Kind NPC.Spot.Work, Capacity 1, Spread 0, Anim Tag empty, Body Offset 0, Only For empty, and the Patrol section folded." caption="A work spot. Its arrow is the way the NPC faces while she works." %}

Add a **Nav Mesh Bounds Volume** from **Place Actors > Volumes**. Scale it to cover
the arena floor and all three spots. Press <kbd>P</kbd> in the viewport. The green
area should connect Ada to each spot. If there are gaps or the green area is
missing, use **Build > Build Paths** and check again. Save the level.

## 3. Play

Press **Play** and face south. The clock starts at 08:00 and advances one game minute
per real second. Open the console with the backtick key and enter `Npc.Debug Ada`.

**Morning.** Watch Ada move to the work spot. Her plan favours **Work** and she has enough
food and energy. **No free Sit spot** means she can't sit here. You only placed three kinds
of spot, so several choices should score zero.

**Lunch.** Enter these commands one at a time.

```text
Npc.Time 12
Npc.Need Ada Food 0.3
```

The first moves the clock to noon, when the morning work block ends. Jumping the clock
skips the intervening hours of hunger. The second sets Food to 30%, so **Eat** scores
highly. Watch Food rise at the eat spot.

{% include figure.html src="eat.jpg" size="wide" alt="Ada at the food spot at noon with Eat selected in the score panel." caption="Watch the score for Eat fall as Food fills." %}

**Bedtime.** Enter `Npc.Time 22.5` to jump to 22:30. Ada finds the sleep spot.
The bare spot sets her pose and position. Your level supplies the bed.

{% include figure.html src="sleep.jpg" size="wide" alt="Ada lies down at the sleep spot during the overnight Sleep block." caption="The sleep window runs from 22:00 to 06:00, across midnight." %}

Enter `Npc.Debug off` to close the panel. For a breakdown in the Output Log, enter
`Npc.Why Ada`. The Gameplay Debugger also has an **NPCLife** category. Press the
apostrophe key while looking at Ada.

{% include figure.html src="debugger.jpg" alt="The Gameplay Debugger shows Ada’s current action, day plan, needs, memories and scores." caption="The NPCLife category in the Gameplay Debugger." %}

## 4. Change her routine

Stop Play. Copy `R_Villager` into your project's Content folder, call it `R_Ada`
and assign it to Ada's **Brain > Role**. In the copy, change the morning Work block
from **08:00–12:00** to **09:00–12:00**.

Play again and enter `Npc.Debug Ada`. Compare the Work score at 08:00 with the score
after `Npc.Time 9`. The work spot stayed in the same place. Changing the schedule
changed when Ada could use it.

If she chooses Work but stays still, [check the navmesh](troubleshooting.md#the-npc-chooses-a-behaviour-but-doesnt-walk-there).
If Work scores zero, [check the spot](troubleshooting.md#no-free-spot) and the hour.

## Next

- [Use your own character and animations](how-to.md#use-your-own-character-and-animations).
- [Make a behaviour of your own](how-to.md#make-a-behaviour-of-your-own).
- [Concepts](concepts.md): brains, behaviours, roles, day plans and spots.
