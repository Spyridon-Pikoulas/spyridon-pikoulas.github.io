---
layout: guide
title: "Concepts · NPC Behavior & Daily Life System"
nav: Concepts
order: 5
permalink: /docs/npc-daily-life/concepts/
description: "How NPC Behavior & Daily Life System's parts fit together: brains and scores, behaviours, steps and considerations, roles and day plans, spots, needs and memory, senses and factions, animation tags, multiplayer and save."
---

# Concepts

How the parts fit together, and the words the other pages use. Read it once you have played the
[quickstart](quickstart.md) and want to make NPCs of your own.

## The brain and its scores

An **NL Brain** chooses what an NPC does. It comes with **NL Character**, or you can
add it to your own pawn. Open `Npc.Debug Ada` during the [quickstart](quickstart.md)
and read the scores from left to right.

1. **Can Ada do it?** A behaviour that needs a spot must find one she can claim.
   If the only chair is taken, Sit scores zero before hunger or time matters.
2. **How useful is it?** The brain multiplies the behaviour's **Weight** by each
   **consideration**, a value between zero and one. For example, a weight of 1.2
   with two factors of 0.5 and 1 gives a score of 0.6. Any zero factor rules it out.
3. **Should she switch?** A positive score for the current behaviour gets **Momentum**
   added, 0.15 by default. In the example, a running action with a score of 0.6 rises
   to 0.75. A rival at 0.7 won't interrupt it.

The highest eligible score wins. **Priority** controls which choices can interrupt an
action with **Interruptible** off. Only a higher priority can take over while it is held.
Use `Npc.Why Ada` to see the individual factors in the Output Log.

## Behaviours, steps and considerations

Each **NL Behavior** data asset describes a possible action. Its considerations and
weight set the score. **Spot** specifies the kind of destination, if any. **Steps**
run in order. A failed step ends the behaviour. **Loop** repeats the sequence.

A behaviour with no steps walks to its spot and stays there, which is all Work, Eat and Sleep
need. While the NPC is at the spot the behaviour plays its **Anim Tag** and fills the needs in its
**Restores**. Its **Held Prop** is in the hand from the moment it's chosen, on the way too.

{% include figure.html src="behavior.png" alt="The Eat behaviour asset with its considerations, spot type, animation tag and Food restoration." caption="The considerations decide when to eat. Restores sets how quickly Food recovers." %}

### Why Tom waits for lunch

In the [field example](index.md), Tom is watering the crops at 09:30 with 70% Food.
Read the **Eat** row alongside the settings in `BH_Eat`.

| Factor | How the example scores |
|---|---|
| Hungry | Invert Food to get 0.30 hunger. An exponent of 1.5 gives about 0.164. |
| Plan | Tom is in his Work block, so eating gets half its usual score. |
| Hours | The current hour is inside the 07:00–21:00 window, giving a factor of 1. |
| Weight | Multiply those factors by 2.4. The panel rounds the result to **0.20**. |

Watering scores **0.92** and wins. Giving Tom a loaf fills Food, so Hungry drops
to zero. To allow fewer early lunches, reduce the off-plan value in a copy of
`BH_Eat`. To rule them out entirely, set it to zero.

Other **considerations** can read distance, memory, suspicion, health, orders or
tags. **Steps** can move an NPC, play a line, run a State Tree or fire a Blueprint
event. You can [add your own step or consideration](how-to.md#write-a-step-or-a-consideration-in-blueprint).

## Roles and day plans

An **NL Role** data asset supplies a faction, needs, behaviours, a day plan and
animations. Use the same role for a group of workers and set individual differences
on each Brain.

A **day plan** is a list of activity blocks. Each has a start and end hour and can
apply only on certain **Days** or **Seasons**. A block can cross midnight. If several
match, the first one wins.

The **Day Plan** consideration scores 1 when the current block matches the behaviour's
**Activity**. Otherwise it returns **Off Plan**. With **Off Plan** set to zero, Ada
can't choose Work during her lunch break. Whether she eats depends on her other scores
and whether an eat spot is available.

The supplied Sleep and Chat behaviours use the **Sleep** and **Socialise** blocks.
Moving those blocks in the role also moves the times when the behaviours can score.
Eat has a broader daytime window. It scores at half strength outside the planned
meal, so Ada can still seek food when hungry.

{% include figure.html src="role.png" alt="The villager role with needs, behaviours and five scheduled blocks." caption="R_Villager has two work blocks, with a lunch break from 12:00 to 13:00." %}

| Role | Choices | Schedule |
|---|---|---|
| `R_Villager` | Work, eat, sleep, chat, sit, wander, stroll, take cover and call for help | Sleep 22–06, work 08–12 and 13–17, eat 12–13, socialise 17–21 |
| `R_Guard` | Patrol, investigate, call for help, chase and flee | Patrol all day |
| `R_Bandit` | Patrol, investigate, chase and flee | Patrol all day |
| `R_Companion` | Follow, wait, help and block | Follows orders |
| `R_Visitor` | Shop, roam and take cover | The spawner controls arrival times |

## The clock

The **NL Subsystem** keeps the hour, day, weekday and season. It starts at 08:00 and
advances one game minute per real second by default.

| What you want | Control |
|---|---|
| Inspect a particular hour without changing needs | **Set Time** or `Npc.Time 12` |
| Jump ahead and apply the current activity's effect on needs | **Advance Hours** on the built-in clock |
| Watch NPCs reconsider their choices as time passes | **Set Speed** or `Npc.Speed 30` for 30 game minutes per second |

Advancing in one jump does not simulate a different activity for every skipped hour.
Use `Npc.Speed 1` to return to the default pace.

Your game's own time of day can drive it instead: give an object of yours the **NL Clock**
interface and pass it to **Set Clock** ([how-to](how-to.md#run-the-npcs-on-your-games-clock)).

## Spots

An **NL Spot** is a place in the level where a behaviour is done. Its **Kind** says which
(`NPC.Spot.Work`, `NPC.Spot.Sleep`), its arrow which way the NPC faces, and its **Capacity** how
many at once; with **Spread**, they stand on a ring round it facing in, as at a well.

To keep a bed for Ada, set its **Reserved For** to the **Save Id** on her Brain.
A role can also share a workplace with **Only For**. When both are set, a character
must meet both conditions.

A brain scoring a behaviour that needs a spot looks for the nearest free one of the kind. With
none free, the behaviour scores 0 and the panel says so: **No free Eat spot**. Once chosen, the spot is
the NPC's from the moment it sets out until it leaves, so two NPCs never walk to the same bed.

- **Only For** keeps a spot for one role: the baker's stall, the guard's post.
- **Body Offset** draws the body away from where the NPC stands while it's at the spot: onto the
  bed beside it, onto the bench behind it.
- **Anim Tag** plays over the behaviour's own: a work spot at a well plays Water.
- **Route** and **Order** make patrol points: a patrol walks a route's spots in order.

For the town bench, place one **NL Spot** per seat on walkable ground
60 cm in front of the corresponding socket (`Seat_1` or `Seat_2`). Point
the arrows out from the bench. Set **Kind** to `NPC.Spot.Sit`, **Capacity**
to 1 and **Body Offset** to `-60, 0, 0`. The two villagers can then sit
and leave independently. These values assume the original bench on level ground.
The built-in pose lets a villager step back as they sit. For close-ups
that need exact foot placement through the turn, use a custom animation.

For a bed, put the Sleep spot on walkable floor beside the mattress, on
the same storey. Point its arrow towards the foot of the bed. The NPC walks
to the spot. **Body Offset** positions the sleeper relative to that arrow.
In the town demo the mattress centre is 95 cm to the side and 60 cm up.
Use `0, 95, 60` for the bed on the right or `0, -95, 60` on the left.

Advance the clock through bedtime to check the route and seated pivot.
`Npc.Warp` skips the walk. If the NPC [stops downstairs](troubleshooting.md#the-npc-stops-downstairs),
check navigation before adjusting the pose.

Using [Village Generator](/docs/village-generator/residents/)? Spawn the
spot at **Approach** with the place’s rotation. Use **Inverse Transform
Location** to convert the mattress position into a local offset.

An **NL Path** is a spot drawn as a spline: a lane, a street, a wall walk. Its kind is
`NPC.Spot.Street`; the **Walk Path** step walks it from where the NPC joins it, keeping to the
right so two can pass, and turns at its ends.

When no NL Spot of the kind is free, an Epic **Smart Object** slot whose activity tags hold the
kind serves as one, if the project uses Smart Objects.

## Needs and memory

A **need** is a level from 0 to 1 that falls by **Per Hour** each game hour: Food, Energy and
Social for a villager. A behaviour's **Restores** fill it while the NPC does that behaviour at its
spot. Needs are names of your choosing; add Thirst or Faith to a role and a behaviour that reads
and fills it.

**Memory** is the facts an NPC remembers about a subject: `NPC.Fact.Seen` about the player,
`NPC.Fact.Hurt` about a bandit. Each has a strength from 0 to 1 that halves every **Half Life**
game hours, and is forgotten under 0.05. The brain remembers what it sees, hears, is hurt by and
is called to help against; your game adds its own facts (`NPC.Fact.Helped`, or a tag of yours)
with **Remember About**, and reads them back with **Recall About**, for dialogue or a quest.
**Get Subject Id** uses an NPC's Save Id or the player’s current session number.
For memories that must survive a reconnect, [use a persistent subject](how-to.md#save-and-load-the-npcs).

## Conversations and talk

An **NL Conversation** is a few lines for two: who says each, the **Opener** or the **Replier**. An
NPC doing a behaviour with a **Converse** step (the villager's Chat) waits a moment at its spot,
then opens a conversation with another at a Converse step at the same spot (a talker goes to the
spot someone already waits at): one of its role's or its own, picked by their considerations'
scores, and not one either of them held lately. They say the lines in turns in speech bubbles over
their heads, the speaker gesturing, both facing each other; either leaving ends it for both. A
conversation that **Tells** a fact (`CV_Gossip`) needs the opener to remember it about someone, and
the replier remembers it after, a little weaker: what one saw, the town soon knows.

Your dialogue system runs the player’s conversation. On the server,
[check who is talking](how-to.md#hand-the-npc-to-your-dialogue-system)
before calling **Begin Talk**. The NPC faces the player (`BH_Talk`) until
**End Talk**, an interruption or a walk beyond **Talk Range**. Other players
see the change in behaviour. [Ada’s example](dialogue.md) shows how to
open the line for just one player.

## Senses, alarm and factions

An **NL Character**'s controller sees 25 m, up to 70° either side of ahead, and hears noises within 20 m,
through Unreal's AI Perception. What it makes of an actor depends on their **factions**: hostile,
neutral or friendly.

A hostile in sight, or a noise, raises the brain's **suspicion**, from 0 to 1, and it falls again
once nothing is sensed. Under 0.3 the NPC is **calm**, under 0.8 **suspicious** (a **?** over its
head: guards investigate), and from there **alarmed** (a **!**: guards chase and call for help,
villagers take cover). A hostile in sight fills suspicion in **Alarm Time**, 1.5 seconds, close up,
so it alarms in about 1.2; at the edge of sight it takes about three times as long.

Factions are `NPC.Faction.*` tags. The role gives an NPC its faction, a player's pawn is
`NPC.Faction.Player`, and any actor can carry one among its Tags. The settings' **Attitudes** say
who is hostile to whom; with **Town Attitudes** on, bandits are hostile to villagers, guards,
players and companions, who are friends to each other. A brain's faction set in play counts at
once: a customer turned thief is a foe to whoever sees him.

## Fights

The fight behaviours are unarmed by default: Chase runs at the target, and Attack **shoves**:
Apply Damage and a push. An NL Character has health that the shove takes and that comes back a point a
second, and at 0 it is **down**: no one fights it until it's back over half, and whoever chased it stands
over it a moment. The Health consideration makes a hurt NPC flee.

Your own combat plugs in through the **NL Combatant** interface on the NPC: **Get NL Health** for
its health, **NL Attack** to play your attack instead of the shove, **Is NL Defeated** for out of
the fight ([how-to](how-to.md#plug-in-your-own-combat)).

## Animation by tag

The plugin ships no animation. Each behaviour, step and spot sets an **animation tag** on the
brain (`NPC.Anim.Work`, `NPC.Anim.Sit`, `NPC.Anim.Sleep`), and two things answer it:

1. **Your animations.** A role's **Anim Set** maps a tag to a montage, or to a sequence played in
   a slot of your Anim Blueprint. A tag finds its own entry or its nearest parent's, so
   `NPC.Anim.Work` covers `NPC.Anim.Work.Hoe`.
2. **The plugin's poses.** The NL Character's mesh, an **NL Pose Mesh**, bends the bones
   of any skeleton with the UE5 mannequin's bone names to a pose per tag, over whatever the Anim
   Blueprint plays: bent to work, seated, lying down, waving, arms out. A montage playing takes over.

So NPCs show what they do on the mannequin from the start, and your montages replace the poses
tag by tag ([how-to](how-to.md#use-your-own-character-and-animations)). On a skeleton of other
bone names, bind montages for the tags you use. **On Anim Tag Changed** is there for an Anim
Blueprint that plays tags its own way.

## Server and clients

In a networked game the brains run on the server: thinking, needs, memory, senses and steps.
Every client sees what each NPC is doing (its behaviour and animation tag), what it says, how
alarmed it is and whom it's after, and the server's clock. Opening the score panel
on the server shares scores for ordinary NPCs. Residents’ facts and scores stay private.

Make changes on the server. **Set Need**, **Remember** and **Set Time** can change
local values on a client without updating the server. **Load World** and **Load State**
return false on a client. Have the client request the change through a server event
on an actor it owns.

## Saving

**Save World** stores the clock, needs, memories, commands and positions in
**NL World Save**. **Load World** finds ordinary NPCs by [Save Id](how-to.md#save-and-load-the-npcs).
[Named residents](how-to.md#keep-one-resident-across-streamed-levels) keep their
state even when their level is absent. Your game chooses where they reappear.
**Save State** and **Load State** work on a single Brain.

## How often brains think

Brains near a player think every half second, those farther off every 1.5 or 4 seconds, and all
of them within a budget of 1 ms a frame: the brains due past it wait for the next frame. The
distances, intervals and budget are in the [settings](reference.md#settings). `Npc.Spots` prints
how many thought last frame and in how long.

Their bodies cost more than their brains, so with **Detail By Distance** an NPC more than **Detail
Near** (30 m) from every player, or out of view, animates and moves less often (**Reduced**), and
past **Detail Far** (70 m), or out of view and past Detail Near, less still and without its
shadow or bubble (**Minimal**). Near and in view again, it's back to full detail within a moment.

## Crowds

An **NL Spawner** keeps a crowd in its box: **Count** NPCs, or what its **Hours** say for the
hour, of the **Kinds** it's given, each a pawn class and a role. They arrive at an **Entry** (a
gate, a road) or anywhere in the box, where no player is looking, and when fewer are wanted the
furthest out of view leave. Each one's brain has the box as its **Area**, which **Roam** keeps
to, and a save id from the spawner, so one who leaves and comes back has its needs and memory as
it left.
