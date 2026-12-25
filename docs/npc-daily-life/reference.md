---
layout: guide
title: "Reference · NPC Behavior & Daily Life System"
nav: Reference
order: 8
permalink: /docs/npc-daily-life/reference/
description: "Every setting, actor, component, data asset field, consideration, step, Blueprint node, event, gameplay tag and Npc console command of NPC Behavior & Daily Life System."
---

# Reference

Every setting, field, node and command of NPC Behavior & Daily Life System. The
[quickstart](quickstart.md) walks through a first NPC, [Concepts](concepts.md) explains the
words, and the [how-tos](how-to.md) answer the common tasks. Distances are in centimetres and
hours are game hours on the plugin's clock.

## Settings

**Project Settings > Plugins > NPC Life**.

| Setting | Default | What it does |
|---|---|---|
| Start Hour | 8 | The clock at the start of play, 0 to 24. |
| Minutes Per Second | 1 | Game minutes a real second: 1 is an hour a minute, 60 an hour a second, 0 a stopped clock. |
| Days Per Season | 28 | Days a season lasts, Spring first; 0 for no seasons. Day 1 is a Monday. |
| Player Faction | none | The faction of a player's pawn that carries none of its own. None is `NPC.Faction.Player`. |
| Attitudes | none | Rules of **A**, **B** and an **Attitude** (Friendly, Neutral or Hostile), each both ways, checked before the town's. |
| Town Attitudes | on | The plugin's factions' rules after yours: bandits hostile to villagers, guards, players and companions, who are friends to each other. |
| Near Distance | 4000 | A brain within this of a player thinks every **Near Interval**. |
| Far Distance | 12000 | Beyond this, every **Far Interval**; between the two, every **Mid Interval**. |
| Near Interval | 0.5 s | |
| Mid Interval | 1.5 s | |
| Far Interval | 4 s | |
| Think Budget | 1 ms | The most a frame spends thinking; the brains due past it wait for the next frame. |
| Talk Range | 800 | A talk ([Begin Talk](#brain-nodes)) ends when the talker is further than this. |
| Talk Behavior | `BH_Talk` | What an NPC does while talked to. |
| Detail By Distance | on | NPCs far off or out of view animate and move less often ([Concepts](concepts.md#how-often-brains-think)). |
| Detail Near | 3000 | Further than this from every player, or out of view: Reduced. |
| Detail Far | 7000 | Further than this, or out of view and past Detail Near: Minimal, no shadow or bubble. |
| Label Distance | 1200 | How far from the camera a bubble shows what the NPC is doing, fading over the last 2 m; 0 for any distance. |
| Speech Distance | 2500 | The same for what it says. |
| Panel Distance | 1500 | How far from the camera the score panel shows, while its NPC is in view; past it, or out of view, the panel fades out, and back in on the way back. 0 for any distance. |
| Glints | on | Every [NL Glint](#nl-glint) shown; off hides them all. |
| Glint Material | `M_NLGlint` | The glints' look: a material with **Color**, **Phase** and **Strength** parameters, drawn as a sprite; the fade scales Strength. |

Two factions no rule pairs are neutral to each other; a faction is friendly to itself.

## NL Character

An actor: **Place Actors > NL Character**, or a Blueprint class made from it. A Character with
a brain, a mesh that poses, and the plugin's AI Controller.

| Component | What it is |
|---|---|
| Brain | An NL Brain: its mind ([below](#brain)). |
| Mesh | An NL Pose Mesh: your skeletal mesh and Anim Blueprint, posed by tag ([below](#nl-pose-mesh)). Empty until you set them. |
| Character Movement | An [NL Movement Component](#nl-movement-component): it turns and starts as a person does. |

| Field | Default | What it is |
|---|---|---|
| Max Health | 100 | Its full health; shoves and Apply Damage take from it, and **Health** reads what's left. |
| Health Per Second | 1 | What comes back a second. |

At 0 health it is down: it stops, cowers, and no one fights it until it's back over half. It walks
at 170 cm/s (**Max Walk Speed**) and runs at the brain's **Run Speed**. It answers the [NL Combatant](#nl-combatant)
interface with its health and whether it's down; its **NL Attack** returns false, so it shoves.
**Get Pose Mesh** returns its mesh.

## NL Movement Component

The NL Character's Character Movement, and one any Character takes (its class's **Character
Movement** component class). The body comes round eased to where it walks rather than snapping, and
it slows for a sharp turn, so it faces where it goes and never walks sideways; it eases into a walk
and out of it, a step or two each way. Standing, it turns to the facing its brain or a spot asks
for. Its other fields are Character Movement's: **Max Walk Speed** 170, **Max Acceleration** and
**Braking Deceleration Walking** 500, **Rotation Rate** 360° a second.

| Field | Default | What it is |
|---|---|---|
| Turn Time | 0.3 s | About how long the body takes to come round to a new heading. |
| Turn Speed Kept | 0.3 | Of its speed kept while it faces well away from where it heads; 1 never slows. |

**Face To (Yaw)** turns it to a yaw once it stands. **Get Turn Speed** gives how fast it turns now,
in degrees a second, + to its right, for an Anim Blueprint that leans or steps with it.

## NL AI Controller

The controller of an NL Character, and one to give your own pawn (**AI Controller Class**). Its AI
Perception:

| Sense | Value |
|---|---|
| Sight | 2500 cm, within 70° of ahead; lost past 3000 cm |
| Hearing | 2000 cm |

It tells hostile, neutral and friendly apart by the brains' factions, so an NPC sees and hears
everyone, and acts on the hostiles it sees and the noises of anyone but a friend.

## Brain

**NL Brain**, the Brain of an NL Character, or on any actor through **Add** (search
`NL Brain`). Its mind runs on the server.

| Field | Default | What it is |
|---|---|---|
| Display Name | the actor's label | Its name in the debugger and to the `Npc` commands. |
| Role | none | Its faction, needs, behaviours, day plan and anim set. |
| Behaviors | none | Beside the role's. |
| Conversations | none | Beside the role's. |
| Needs | none | Beside the role's; one of the same name replaces the role's. |
| Faction | none | In place of the role's when set. |
| Schedule | none | In place of the role's day plan when not empty. |
| Anim Set | none | In place of the role's when set. |
| Save Id | the actor's name | Its key in a save. Set it on NPCs you spawn. |
| Momentum | 0.15 | Added to the current behaviour's score. |
| Arrive Radius | 40 | Horizontal arrival distance in cm. [Go To Spot](#steps) also checks height. |
| Area | none | What **Roam** keeps to: an actor's bounds. An NL Spawner sets itself on those it sends. |
| Walk Speed | 0 | cm/s; 0 leaves the movement component's. The brain turns on the component's **Use Acceleration for Paths**, so an Anim Blueprint that walks only while accelerating, as the Third Person template's does, steps along paths instead of sliding. |
| Run Speed | 450 | cm/s, for steps that run. |
| Hand Socket | `hand_r` | The mesh socket a behaviour's **Held Prop** goes on; a mesh without it shows none. |
| Show Bubble | on | What it's doing and saying, over its head. |
| Bubble Class | the plugin's | A Widget Blueprint made from [NL Bubble](#widgets). |
| Label Distance | 0 | Its own over the settings', when above 0. An NL Spawner gives its crowd a short one. |
| Panel Class | the plugin's | A Widget Blueprint made from [NL Score Panel](#widgets). |
| Head Height | 95 | Over the actor's origin: where the bubble and the panel sit. A pose that lays the body down, such as Sleep, carries them over its head. |
| Panel Pivot | -0.22, 0.6 | Where the score panel sits on the head's point, as a share of its size. |
| Alarm Time | 1.5 s | Seeing a hostile close by this long fills its suspicion (alarmed at 0.8 of it); at the edge of sight, about three times as long. |
| Calming | 0.08 | Suspicion lost a second once nothing is sensed. |
| Target Memory | 8 s | How long a target out of sight is still chased. |
| Leader | none | A companion's leader, for **Follow** and the **Leader Distance** consideration. |
| Command | none | `NPC.Command.Follow` or `NPC.Command.Wait`, for the **Command** consideration. |

### Brain events

| Event | Outputs | When |
|---|---|---|
| On Behavior Changed | Brain, Old, New | it switches behaviour (server, and clients as it replicates). |
| On Step Event | Brain, Event | an [Event step](#steps) runs. |
| On Anim Tag Changed | Brain, Tag | its animation tag changes, on the server and every client. |
| On Alert Changed | Brain, Alert | it turns Calm, Suspicious or Alarmed. |
| On Barked | Brain, Words | it says something. |
| On Talk Started, On Talk Ended | Brain, With | Each machine reports changes it observes to the [current talker](#brain-nodes). Handle pawn destruction separately. A disconnect can leave the NPC free without an immediate **On Talk Ended** event. |

### Brain nodes

| Node | What it does |
|---|---|
| Think | Scores every behaviour now and switches to the best. |
| Request Think | Thinks on the next frame rather than when due. |
| Warp | As after a skip in time: calms it (no suspicion, no target), ends its bark, lets it repeat a conversation it held lately, thinks, then stands at the chosen behaviour's spot at once, in its pose. |
| Pin Behavior (Behavior), Unpin | Runs a behaviour whatever the scores say, till it ends or **Unpin**. |
| Is Pin Done | The pinned behaviour has ended (or none is pinned), and whether its steps all succeeded. |
| Get Scores | The last think's scores, best first, each with its terms. On a client, only while the score panel is open on the server. |
| Get Current Behavior, Get Current Label, Get Current Icon | What it's doing; the label is `Idle` for nothing. |
| Get Current Step Text | What the current step says it's doing (server). |
| Is Doing | False while walking to the bed. True when [Use Spot starts](troubleshooting.md#the-npc-stops-downstairs). |
| Get All Behaviors | Every behaviour it chooses among: the role's, then its own. |
| Get All Conversations | Every conversation it can open: the role's, then its own. |
| Get Talker | The current actor, or none. [Check on the server](how-to.md#hand-the-npc-to-your-dialogue-system) before starting or ending a talk. |
| Begin Talk (With) | Faces **With** and can replace a current talker. Returns false on a client or when the NPC is down, alarmed or busy with an Urgent or Combat behaviour. |
| End Talk | Ends the current talk on the server. It can also end automatically beyond **Talk Range**, when the talker disappears or when danger interrupts. |
| Get Detail | Full, Reduced or Minimal, by its distance from the players. |
| Get Need (Need), Set Need (Need, Value), Get Need Label | A need's level, 0 to 1; -1 when it has no such need. |
| Remember (Fact, Subject, Strength, Half Life) | Remembers a fact, or strengthens it to **Strength**. Half Life 0 never fades. Past 64 facts the faintest goes. |
| Recall (Fact, Subject), Recall Any (Fact) | How strongly it remembers a fact about a subject, or about anyone; 0 if not. |
| Forget (Fact, Subject) | Forgets it; no subject forgets it about everyone. |
| Get Facts | Everything it remembers. |
| Get Suspicion, Get Alert | 0 to 1, and Calm, Suspicious or Alarmed from it. |
| Get Target, Can See Target, Get Last Sensed Location | The hostile it's after or afraid of, and where it last saw or heard something. |
| Alarm (Against, Where) | Alarms it against an actor: your own game's alarm bell. |
| Hear (Instigator, Where, Loudness) | A noise for this brain only. |
| Get Faction | Its faction, its own or its role's. |
| Get Planned Activity, Get Plan Block | The current scheduled activity and its block. |
| Get Next Plan Block | The next block starting later today, taking day and season filters into account. Returns false if none remains. |
| Set Anim Tag (Tag), Get Anim Tag | Plays a tag (none stops). Behaviours and steps set it themselves. |
| Get Body Offset | Where the body is drawn from where it stands, while at a spot with a **Body Offset**. |
| Bark (Words, Seconds), Get Bark | Says words over its head, seen on every client. |
| Show Score Panel (Show) | The `Npc.Debug` panel over it. |
| Get Name String | Its display name. |
| Describe Score (Score) | `Hungry 0.72 × Hours 1.00 × Weight 1.20 + 0.15` |
| Get Save Id, Save State, Load State (State, Place) | One NPC's [save](#save). |
| Move To (Where, Run), Stop Moving, Has Reached (Where, Radius), Is Moving | For steps of your own: walks on the navmesh, straight there without one, or is put there without an AI Controller. |
| Face To (Facing), Face Toward (Where) | Turns it while it stands. |
| Get Spot, Get Home | The current behaviour's spot; and what it guards, its last spot or where it began. |
| Set Doing (Now, Offset) | Marks it as doing the behaviour: needs fill and the panel says so. |

## NL Spot

An actor: **Place Actors > NL Spot**. The NPC stands on it facing its arrow.

| Field | Default | What it is |
|---|---|---|
| Kind | none | The behaviours' **Spot** it serves: `NPC.Spot.Work` and so on. |
| Capacity | 1 | How many use it at once. |
| Spread | 0 | With room for more than one, its users stand on a ring of this radius round it, facing in. |
| Anim Tag | none | Played while an NPC uses it, over the behaviour's own. |
| Body Offset | 0 | Local shift in cm while using the spot. X is forward, Y right and Z up. Keep the [walk target](concepts.md#spots) on the floor. |
| Only For | none | Restricts the spot to a role. |
| Reserved For | none | Restricts the spot to a single Brain **Save Id**. |
| Route, Order | none, 0 | A patrol point's route and its place on it. |

**Has Room For (User)** and **Get Stand Transform (User)** answer for a step of your own. **Users**
lists who has it.

## NL Path

An NL Spot drawn as a spline (**Place Actors > NL Path**): a lane, a street, a wall walk. Kind
`NPC.Spot.Street`, **Capacity** 6. A walker stands at its nearest point to join it.

| Field | Default | What it is |
|---|---|---|
| Spline | | The way. **Closed Loop** on it for a way round. |
| Lane | 60 | cm a walker keeps right of the line. |

## NL Spawner

An actor (**Place Actors > NL Spawner**) that keeps a crowd in its box, on the server.

| Field | Default | What it is |
|---|---|---|
| Area | 10 × 10 × 2 m | The box: where they roam, and arrive without Entries. |
| Kinds | none | Each a **Class** (a pawn with an NL Brain), a **Role** and a **Weight** to pick it by. |
| Count | 8 | How many, when Hours is empty. |
| Hours | none | **From**, **To** and **Count**: the first that holds now says how many; none at hours none holds. |
| Entries | none | Actors they arrive at and leave from; none, anywhere in the box out of view. |
| Every | 1.5 s | Between two arriving, or two leaving. |
| Full At Start | on | The crowd there as play begins. |
| Label Distance | 600 | Its crowd's: what they're doing shows over those near the camera only. 0 leaves each brain's. |

| Node or event | What it does |
|---|---|
| Set Count (Count, Now) | How many from now on, over Count and Hours; -1 goes back to them. **Now** fills or empties it at once, in view or not. |
| Get Wanted, Get Crowd | How many it wants now; who it has. |
| Prepare (Pawn) | Override in a Blueprint child: set each pawn up before it begins play. |
| On Spawned | After each arrives. |

## NL Pose Mesh

The NL Character's mesh: a skeletal mesh that bends its bones to the NPC's animation tag, over
whatever its Anim Blueprint plays, on a skeleton with the UE5 mannequin's bone names.

| Field | Default | What it is |
|---|---|---|
| Poses | none: the plugin's | An [NL Pose Set](#nl-pose-set) of your own. |
| Over Montages | off | Poses over a playing montage too; off, a montage takes over. |
| Blend Time | 0.35 s | Base time to blend gestures. The built-in Sit and Sleep transitions take longer. |
| Walking Speed | 40 | cm/s over which the NPC counts as walking, and a pose not kept **While Moving** fades. |
| Stances | on | Standing idle a while with no pose, it takes a stance and changes it now and then: at ease, the weight on one leg or the other, the hands together before the waist (`NPC.Anim.Stand.*`). |
| Look At | on | Its head turns, now and then, to a player in front of it within **Look Range**, else to an NPC near it; to whoever it talks with, always. |
| Look Range | 600 | How near a player comes before it looks. |
| Lean | on | It leans into its turns and a little forward as it sets off and walks. |

Each NPC has its own pace. A seated villager can still turn to look at you.
The built-in Sleep pose fades out head turns and leaning as the villager lies down.
With the default **Blend Time**, the built-in Sleep pose takes about 1.26 seconds
to settle and 0.98 seconds to rise. A custom **NL Pose Set** uses the base time.

**Set Pose Tag (Tag)** poses a tag whatever the brain plays (none goes back to the brain's).
**Get Posed Tag** gives the tag being posed and how far. **Snap Poses** takes the next moment's poses
whole, without Blend Time, so an NPC you teleport lands in its pose; the brain's **Warp** does it.

The plugin's poses: Block, Cower, Eat, Guard, Look, Sell, Sell.Wait, Shove, Sit, Sleep, Sow, Talk,
Water, Wave, Work and Work.Crank, each `NPC.Anim.<name>`, and the stances `NPC.Anim.Stand.` Easy,
WeightLeft, WeightRight and HandsClasped.

## NL Glint

A component (**Add**, search `NL Glint`): a small twinkling sparkle on what the player can talk to
or use. It fades in while the player's pawn is within **Range** and it is within **View Angle** of
the middle of the view, and out again, on each player's own screen; a dedicated server draws none.
Place it where it should shine, such as over a shoulder.

| Field | Default | What it is |
|---|---|---|
| Glint On | on | This one shown. |
| Range | 400 | How near the player's pawn comes before it shows: the distance the player can use it from. |
| View Angle | 35° | How far off the middle of the view it still shows. |
| Fade Seconds | 0.35 | How long it takes to fade in or out. |
| Size | 16 | Its width and height. |
| Color | pale gold | Its colour. |

**Set Glint On (On)** turns this one on or off; **Is Glint Shown** says whether it shows now, and
**Is In Reach** whether the player is within Range with it in view, shown or not: what a use key may
act on. For
every glint at once, **Set Glints Shown** on the **NL Subsystem** node, `Npc.Glints`, or the
**Glints** setting.

## NL Behavior

A data asset (**Add > Miscellaneous > Data Asset > NL Behavior**), or a Blueprint class made from
it whose **On Started** and **On Ended** events add to it.

| Field | Default | What it is |
|---|---|---|
| Label | | Its name on the bubble and the panel. |
| Icon | none | Its picture on the bubble. |
| Activity | none | What a day plan calls it, for the **Day Plan** consideration. |
| Priority | Normal | Idle, Normal, Urgent or Combat. The best score wins whatever it is; only a higher one takes over from a behaviour that isn't Interruptible. |
| Interruptible | on | Off, it runs its steps to the end once chosen unless a higher priority wins. |
| Weight | 1 | Multiplies the considerations. |
| Considerations | none | [Below](#considerations). With none it scores its **Weight** all the time. |
| Spot | none | The kind of spot it's done at; none, where the NPC is. |
| Any Spot | off | Any free spot of the kind rather than the nearest, as Wander does. |
| Anim Tag | none | Played while at the spot, unless the spot has its own. |
| Restores | none | Each need it fills, by how much a game hour, while doing it at its spot. |
| Steps | none | [Below](#steps), run in order. With none, Go To Spot then Use Spot. |
| Loop | on | Starts the steps over when they're done; off, it ends and the brain chooses again. |
| Cooldown | 0 s | Before it can be chosen again after it ends. |
| Held Prop, Held Transform | none | A mesh carried on the brain's **Hand Socket** while doing it. |

### The plugin's behaviours

In **Plugins > NPC Behavior & Daily Life System > Behaviors**.

| Behaviour | Scored by | Does |
|---|---|---|
| **Work** (`BH_Work`) | the day plan, rested, fed, the spot's distance | works at a work spot |
| **Eat** (`BH_Eat`) | Hunger and time of day (07:00–21:00), weight 2.4. The day plan halves the score outside an Eat block. | eats at an eat spot; Food +1.5 an hour |
| **Sleep** (`BH_Sleep`) | Sleep block on the day plan, tiredness, weight 1.1 | lies down at a sleep spot; Energy fills |
| **Chat** (`BH_Socialise`) | Socialise block on the day plan, loneliness, weight 0.9 | holds conversations at a talk spot; Social fills |
| **Sit down** (`BH_Sit`) | Leisure in the day plan (0.3 off it), tiredness, weight 0.6 | sits at a sit spot; Energy fills a little |
| **Wander** (`BH_Wander`) | always 0.12 (Idle) | strolls to any wander spot |
| **Take cover** (`BH_TakeCover`) | alarm, a foe within 30 m (Urgent) | runs to a cover spot away from the foe and cowers |
| **Call for help** (`BH_CallForHelp`) | a foe in sight within 25 m, not one it was called to (Combat, weight 1.5, not interruptible, 30 s cooldown) | calls friends within 30 m |
| **Patrol** (`BH_Patrol`) | Patrol in the day plan (0.2 off it), weight 0.5 | walks its route's patrol points |
| **Investigate** (`BH_Investigate`) | suspicion from 0.3 to 0.8 (Urgent) | asks who's there and goes to look |
| **Chase** (`BH_Chase`) | a foe within 30 m, its own health (Combat) | runs at the foe and shoves; stands over it once it's down |
| **Flee** (`BH_Flee`) | a foe within 30 m, hurt, weight 1.3 (Combat) | yields and runs 18 m away, looking back once |
| **Follow** (`BH_Follow`) | its leader's distance, the Follow command or none, no foe within 15 m, weight 0.8 | keeps within 3 m of its leader |
| **Wait here** (`BH_Wait`) | the Wait command, no foe within 15 m, weight 1.2 | stays put, looking round |
| **Help out** (`BH_Assist`) | a foe within 20 m, its own health (Combat) | chases and shoves it |
| **Bar the way** (`BH_Block`) | a foe within 15 m, hurt, weight 1.1 (Combat) | stands between the foe and its leader, hands up and apart, palms out |
| **Stroll** (`BH_Stroll`) | Leisure in the day plan (0.3 off it), weight 0.5, 120 s cooldown | walks a street spot, an NL Path, end to end |
| **Browse** (`BH_Shop`) | always 0.6, 40 s cooldown | looks over any shop spot for 12 game minutes |
| **Look round** (`BH_Roam`) | always 0.3 (Idle) | walks to a point in its Area and looks round |
| **Talking** (`BH_Talk`) | the settings' Talk Behavior, run by **Begin Talk** | stands facing the talker |

Open one for its exact considerations; each one's terms are on the score panel.

## NL Role

A data asset (**Data Asset > NL Role**).

| Field | What it is |
|---|---|
| Label | Its name on the panel. |
| Faction | An `NPC.Faction` tag. |
| Needs | Each with a **Name**, a **Label**, a starting **Value** (0 to 1, default 1) and **Per Hour** (default 0.05), what it falls a game hour. |
| Behaviors | What its NPCs choose among. |
| Conversations | What its NPCs say to each other at a **Converse** step. |
| Schedule | The day plan: blocks of **From**, **To** (wrapping past midnight), **Activity**, and **Days** and **Seasons** (any when empty). The first block that holds wins. |
| Anim Set | The animations its tags play. |

The plugin's roles, in **Plugins > NPC Behavior & Daily Life System > Roles**: `R_Villager`, `R_Guard`, `R_Bandit`,
`R_Companion` and `R_Visitor`, a spawner's shopper ([Concepts](concepts.md#roles-and-day-plans)). The villager's needs:

| Need | Starts at | Falls an hour |
|---|---|---|
| Food | 0.8 | 0.05 |
| Energy | 0.85 | 0.04 |
| Social | 0.55 | 0.04 |

## NL Conversation

A data asset (**Data Asset > NL Conversation**), in a role's or a brain's **Conversations**.

| Field | Default | What it is |
|---|---|---|
| Lines | none | Each a **Speaker** (Opener or Replier), its **Text** (`{Name}`, the one spoken to; `{Subject}`, whom Tells is about) and **Seconds** (0, by its length). |
| Considerations | none | Scored on the opener and multiplied: 0 rules it out, higher makes it likelier. |
| Replier Role | none | Only with an NPC of this role. |
| Tells | none | A fact the opener must remember about someone, which the replier remembers after at 0.8 of its strength. |
| Repeat After | 300 s | Before either of the two holds it again. |

The plugin's, in **Conversations**: `CV_Greeting`, `CV_Weather`, and `CV_Gossip`, which passes on
`NPC.Fact.Seen`: "Did you see Vex about today?"

## NL Anim Set

A data asset (**Data Asset > NL Anim Set**): your animations by tag. The plugin ships none.

| Field | Default | What it is |
|---|---|---|
| Slot | `DefaultSlot` | The Anim Blueprint slot a **Sequence** plays in. |
| Entries | none | Each a **Tag**, a **Montage** or a **Sequence**, **Loop** (on: played until the tag changes; off, once) and **Play Rate** (1). |

A tag finds its own entry or its nearest parent's.

## NL Pose Set

A data asset (**Data Asset > NL Pose Set**): poses of your own for an NL Pose Mesh, made
of bone turns rather than animations. Each pose is a **Tag**, **Bones** (each a **Bone** name, a
**Turn** and a **Swing** in degrees in the character's upright frame, where Pitch swings a hanging
limb forward, Yaw turns it to the right and Roll swings it to the character's left, the swing's **Phase**, and
**From Rest**, which turns the bone from the skeleton's rest pose rather than from what the Anim
Blueprint plays), **Rate** (swings a second), **Body Turn** and
**Body Shift** (the whole body, as for lying in bed) and **While Moving** (kept while walking). A
tag finds its own pose or its nearest parent's.

## Considerations

Added to a behaviour's **Considerations**. Each reads one input from 0 to 1 and shapes it; the
score is the behaviour's **Weight** times all of them.

Every consideration has:

| Field | Default | What it is |
|---|---|---|
| Label | a word for what it reads | Its name on the score panel: Base, Hours, Plan, Near, Day, Foe near, Told, Tags, Alarmed or Wary, Health or Hurt, Leader away or By leader; a Need's is the need's label, a Memory's its fact's last part. |
| Invert | off | 1 minus the input: hunger from Food, tiredness from Energy. |
| Exponent | 1 | The input raised to it, 0.1 to 8. |
| Floor | 0 | The least it gives: Floor + (1 − Floor) × input<sup>Exponent</sup>. |
| Curve | none | Over input 0 to 1, in place of Exponent and Floor when it has keys. |

| Consideration | Fields | Input |
|---|---|---|
| Constant | Value 1 | Value. |
| Hours | From 8, To 17, Ramp 1 | 1 from **From** to **To** on the clock (past midnight when To is less; all day when equal), falling to 0 over **Ramp** hours either side. |
| Day Plan | Off Plan 0 | 1 while the day plan names the behaviour's **Activity**, **Off Plan** otherwise. |
| Need | Need | The need's level. Invert it for the lack. |
| Spot Distance | Range 4000 | 1 at the behaviour's spot, 0 at **Range**; 1 for a behaviour with no Spot. |
| Day | Days | 1 on a day whose weekday or season tags match any of **Days**. |
| Memory | Fact, Subject, About Target | How strongly it remembers **Fact** about **Subject** (anyone when none), or about its target. |
| Alert | From 0.8, To 1 | 1 while suspicion is from **From** to **To**. |
| Target | Range 3000, Must See | 1 with a target at hand, 0 at **Range** or with none. |
| Health | | Its [NL Combatant](#nl-combatant) health; 1 without. Invert for hurt. |
| Leader Distance | Range 800 | The leader's distance as a share of **Range**; 0 with no leader. |
| Command | Command, Or No Command | 1 while its **Command** matches; none matches no command. With **Or No Command**, no command matches too. |
| Owner Tags | Tags | 1 while the actor has any of the tags (its Gameplay Tag Asset Interface, or an Ability System's tags through it). |

A Blueprint class made from **NL Consideration** overriding **Get Input (Context)** is one more:
**Context** holds the **Brain**, the **Behavior**, **Has Spot** and **Spot Distance**.

## Steps

Added to a behaviour's **Steps** and run in order on the server. A step that fails ends the
behaviour.

From 1.2.1, **Go To Spot** compares a walking or falling character’s
feet with the spot’s height. It allows **Max Step Height** plus Unreal’s
small floor clearance. Place the spot on the [walkable floor](concepts.md#spots).

Other movement modes use the actor’s centre and allow collision half-height
plus **Max Step Height**. Owners without Character Movement use **Arrive
Radius** in place of step height. Plans that skip **Go To Spot** bypass this check.

| Step | Fields | What it does |
|---|---|---|
| Go To Spot | Run, Give Up 60 s | Walks to the spot and faces along its arrow. Fails if the NPC cannot reach it within **Give Up**. |
| Use Spot | Anim Tag, Game Minutes 0 | Does the behaviour there: plays the spot's tag (or its own, or the behaviour's) and fills the behaviour's **Restores**, for **Game Minutes** (0: until the brain chooses something else). |
| Wait | Seconds 3, Random 0, Anim Tag | Waits, plus up to **Random** more. |
| Bark | Lines, Seconds 3, Wait | Says one of the lines over its head; goes on at once unless **Wait**. |
| Event | Event | Fires the brain's **On Step Event** with the name, and goes on. |
| Remember | Fact, About Target (on), Subject, Strength 1, Half Life 24 | Remembers a fact about its target or **Subject**. |
| Patrol | Spot, Route, Wait At Point 3 s, Wait Anim | Walks the route's points of kind **Spot** in **Order** (the nearest point's route when none), waiting at each, until something else wins. |
| Investigate | Look 4 s | Goes where it last saw or heard something and looks round. |
| Chase | Reach 140 | Runs at the target till within **Reach**; fails once it's lost. A target down it walks up to and stands over, for the 4 s the brain keeps it. |
| Attack | Reach 180, Damage 15, Push 450, Recover 1 s | One attack: the actor's [NL Attack](#nl-combatant), or a shove (Apply Damage and a push back), then a pause. |
| Flee | Distance 1800, Refuge, Look Back 1.2 s, Look Seconds 0.6 | Runs from the target till that far, to a navigable point, or to the nearest spot of the **Refuge** route (a camp, a hideout); **Look Back** seconds in, it stops to look back. |
| Take Cover | Spot | Runs to the nearest free cover spot farther from the target than from itself. |
| Call For Help | Radius 3000, Lines, Seconds 1.5 | Alarms the friends within **Radius** against its target; waves and says a line. |
| Block | Distance 250, Seconds 4 | Stands between the target and what it guards, hands up and apart, palms out. |
| Follow | Distance 300, Run Distance 800 | Keeps within **Distance** of its leader, running past **Run Distance**. |
| Converse | Range 500, Pause 4 s, and Use Spot's | Uses the spot, and after **Pause** (up to twice it, so pairs side by side don't speak in step) holds a conversation with the nearest NPC at a Converse step within **Range** and at the same spot; done when it's over, or after **Game Minutes** with none. |
| Walk Path | Lengths 1, Run | Walks the behaviour's spot, an [NL Path](#nl-path), **Lengths** times its length from where it joins, turning at its ends. |
| Roam | Radius 1500, Room 150, Linger 3 s, Random 5 s, Anim Tag | Walks to a random point in the brain's **Area**, or within **Radius** of its home, **Room** clear of other NPCs, where they're bound, and the spots; stands there **Linger** plus up to **Random** seconds. |
| Attend | | Stands facing the talker till the talk ends: `BH_Talk`'s. |
| Run State Tree | State Tree | Runs a State Tree (State Tree Component schema) and ends as it does. |

A Blueprint class made from **NL Step** overrides **Start (Brain)** and **Update (Brain, Delta
Seconds)**, each returning **Running**, **Succeeded** or **Failed**, **Stop (Brain, Interrupted)**
and **Describe**. Each NPC doing a behaviour has its own copy of its steps.

## State Tree

In the **NPCLifeStateTree** module, enabled with the plugin.

| Node | Fields | What it does |
|---|---|---|
| Run NPC Behavior (a task) | Actor, Behavior, End With Behavior | Pins the behaviour on the actor's brain while the state is active. With **End With Behavior** the state ends as the behaviour does, succeeded or failed. |
| NPC Alert (a condition) | At Least (Alarmed), Invert | The actor's brain is at least that alert. |

## NL Subsystem

The world's NPC life: the clock, the brains and the spots. In Blueprint, the **NL Subsystem** node.

| Node | What it does |
|---|---|
| Get Hour, Get Day, Get Day Tags, Get Clock Text | The hour 0 to 24, the day from 1, its weekday and season tags, and `08:00`. |
| Set Time (Hour, Day) | Sets the clock (server); day 0 keeps the day. Every brain thinks again. |
| Advance Hours (Hours) | Advances the built-in clock on the server by more than 0 and at most 24 hours. Applies the current activities to needs over the interval and advances the day across midnight. |
| Set Speed (Minutes Per Second), Get Speed | The clock's pace; 0 stops it. |
| Set Clock (Clock) | An object with the [NL Clock](#nl-clock) interface as the clock; none for the plugin's own. While yours runs, **Set Time** does nothing, **On New Day** doesn't fire and **Load World** leaves the hour to you. |
| On New Day | An event at each midnight, with the new day. |
| Get Brains, Find Brain (Name) | Every brain; one by display name, save id or actor name. |
| Find Nearest Brain (Where, Held, Margin) | The brain nearest a place. With **Held**, the one you hold keeps its place till another is **Margin** (100 cm) nearer, so a panel that follows the nearest doesn't flick between two. |
| Warp All | Every NPC at the spot of what it would do now. |
| Get Think Stats | How many brains thought last frame and in how many ms. |
| Get Spots | Every NL Spot. |
| Set Glints Shown (Shown), Are Glints Shown | Every [NL Glint](#nl-glint) in the game shown or hidden; the **Glints** setting is where it starts. |
| Save World, Load World (Save, Place) | The clock, active NPCs and named residents ([save](#save)). |
| Get Role Plan (Role, Block) | Returns true and the current schedule block when one matches, even without a pawn. |
| Register Resident (Save Id, Revive) | Registers a unique ID on the server. Enable **Revive** to start a removed resident fresh. |
| Place Resident (Save Id, Spot, Role, Character Class, Transfer) | Spawns at a registered NL Spot. Defaults to NL Character. Reuses a live pawn and moves it only with **Transfer**. Returns none on failure. |
| Find Resident (Save Id) | The server’s live pawn, or none while absent or removed. |
| Remove Resident (Save Id) | Discards the saved state and destroys the pawn. The removal persists across saves. |

## Library

Nodes for any actor, under **NPC Life**.

| Node | What it does |
|---|---|
| Get Brain (Actor) | Its brain, or its pawn's when given a controller. |
| Get Subject Id (Actor) | Uses the NPC’s Save Id, the player’s session number prefixed with `Player_`, or the actor’s name. For returning players, [use a saved subject](how-to.md#save-and-load-the-npcs). |
| Remember About (NPC, Fact, About, Strength, Half Life) | The NPC remembers a fact about an actor. |
| Recall About (NPC, Fact, About) | How strongly, 0 to 1. |
| Get Faction (Actor) | Its brain's faction, an `NPC.Faction` tag among its **Tags**, or for a player's pawn the **Player Faction** setting. |
| Get Attitude (A, B) | Friendly, Neutral or Hostile, by their factions and the settings. |
| Get Health (Actor), Is Defeated (Actor) | By [NL Combatant](#nl-combatant); 1 and false without it. |
| Make NPC Noise (Location, Loudness 1, Instigator, Range 2000) | Raises suspicion. Supply **Instigator** for a footstep an NPC can remember, or leave it empty for an anonymous noise within **Range** × **Loudness** cm. See [Distract a guard](how-to.md#distract-a-guard). |
| Get Tag Leaf (Tag) | `Alarm` from `NPC.Fact.Alarm`. |

## Interfaces

### NL Clock

For your game's time of day, passed to **Set Clock**.

| Function | Returns |
|---|---|
| Get NL Hour | The hour, 0 to 24. |
| Get NL Day | The day, from 1. |
| Get NL Day Tags | Its weekday and season tags, or your own for the **Day** consideration and the day plan's **Days**. |

### NL Combatant

For your game's combat, on an NPC or the player's pawn.

| Function | Returns |
|---|---|
| Get NL Health | 0 (down) to 1 (unhurt). |
| NL Attack (Target) | True if it attacked; false leaves it to the shove. |
| Is NL Defeated | True once out of the fight. |

## Save

| Struct | Fields |
|---|---|
| NL World Save | Hour, Day, Brains, Resident Ids, Removed Residents |
| NL Brain Save | Id, Needs, Facts, Command, Transform |
| NL Fact | Fact, Subject, Strength (0 to 1; forgotten under 0.05), Half Life (game hours; 0 never fades) |

**Load World** and **Load State** restore needs, memory and command on the server.
Both return false on a client. **Place** restores an ordinary NPC’s position.
After **Load World**, [place each resident](how-to.md#keep-one-resident-across-streamed-levels)
when the destination is ready.

## Widgets

| Class | What it is |
|---|---|
| NL Brain Widget | The base of both: **Set Brain**, **Brain**, and the **Refresh** event a few times a second. |
| NL Bubble | Over an NPC: its behaviour's icon and label and **?** or **!** as it grows wary; what it says in a speech bubble in their place. Labels further than the **Label Distance** fade, and where two meet the one behind rises clear, or hides if one rise won't do; speech goes before labels. |
| NL Score Panel | The `Npc.Debug` panel: the clock, needs, day plan, senses and memory, and every behaviour's score with its terms. |

A Widget Blueprint made from either with an empty designer draws the plugin's own; with a designer
tree of its own, it shows that and fills it in **Refresh**.

## Gameplay tags

The plugin's, beside your own in **Project Settings > Gameplay Tags**.

| Tags | Used by |
|---|---|
| `NPC.Spot.` Work, Sit, Sleep, Talk, Eat, Wander, Patrol, Post, Cover | Spots' **Kind** and behaviours' **Spot**. |
| `NPC.Activity.` Sleep, Work, Eat, Socialise, Leisure, Patrol | Behaviours' **Activity** and day plan blocks. |
| `NPC.Faction.` Villager, Guard, Bandit, Player, Companion | Roles, brains and actor **Tags**. |
| `NPC.Fact.` Seen, Heard, Hurt, Helped, Alarm | Memory. |
| `NPC.Command.` Follow, Wait | A companion's **Command**. |
| `NPC.Day.` Monday to Sunday, `NPC.Season.` Spring to Winter | The **Day** consideration and day plan blocks. |

### Animation tags

`NPC.Anim.` Work, Water, Sow, Sell, Eat, Talk, Sit, Sleep, Look, Guard, Wave, Shove, Block and
Cower: each has a pose on the NL Pose Mesh, and an [anim set](#nl-anim-set) entry plays
your animation instead.

| Tag | Set by |
|---|---|
| Work, Eat, Sit, Sleep | the behaviours of the same name, at their spots |
| Talk | Chat, at its spot |
| Look | wandering, waiting, investigating, and at patrol points |
| Wave | calling for help |
| Shove | attacking |
| Block | barring the way |
| Cower | taking cover, and an NPC that's down |
| Water, Sow, Sell, Sell.Wait, Work.Crank | the demo's farmer, farmhand, baker and grocer, and the well's windlass |
| Guard | none: for a guard post's spot of yours |
| Stand.Easy, Stand.WeightLeft, Stand.WeightRight, Stand.HandsClasped | none: the NL Pose Mesh takes them itself as it stands idle (**Stances**); turn it off where your Anim Blueprint has idles of its own |

The brain remembers by itself:

| Fact | About | Half life |
|---|---|---|
| `NPC.Fact.Seen` | a hostile it saw | 24 h |
| `NPC.Fact.Heard` | who made a noise it heard | 6 h |
| `NPC.Fact.Alarm` | whom it was alarmed against: a friend's call for help or its own, being hurt, or **Alarm** | 1 h |
| `NPC.Fact.Hurt` | who hurt it | 48 h |

## Console commands

Typed in the console (<kbd>&#96;</kbd>) while playing. An NPC's name is its display name, save id
or actor name, in any case.

| Command | What it does |
|---|---|
| `Npc.Time <hour> [day]` | Sets the clock (`9.5` for 09:30); every NPC thinks again. |
| `Npc.Speed <minutes>` | Game minutes a real second; 0 stops the clock. |
| `Npc.Warp` | Every NPC at the spot of what it would do now. |
| `Npc.Debug <name>` \| `all` \| `off` | The score panel over an NPC, every NPC, or none; each shows while its NPC is in view and within the [Panel Distance](#settings). |
| `Npc.Need <name> <need> <0-1>` | Sets a need. |
| `Npc.Fact <name> <fact> [subject] [strength]` | The NPC remembers a fact: a tag, or `Seen` for `NPC.Fact.Seen`. |
| `Npc.Command <name> [command]` | Tells a companion `Follow` or `Wait` (an `NPC.Command` tag); none forgets it. |
| `Npc.Why [name]` | The chosen behaviour, current step and best eight scores with their terms in the Output Log. |
| `Npc.Score <name> <behaviour>` | One behaviour's score, term by term, from a think it runs then, which may switch the NPC. |
| `Npc.Spots` | Every spot, its kind and who has it, and how many brains thought last frame in how long. |
| `Npc.Noise [loudness] [x y z]` | A noise NPCs hear, at the camera unless placed; friends hear it too. |
| `Npc.Glints 0` \| `1` | Every glint hidden or shown. |
| `Npc.Detail 0` \| `1` | Every NPC in full detail, or by distance (the **Detail By Distance** setting). |

A wrong name or tag answers with the ones there are.

## Gameplay Debugger

Press <kbd>'</kbd> (apostrophe) while playing, looking at an NPC; the **NPCLife** category shows
its name and role, the clock, what it's doing and its step, its day plan, needs, senses and target,
memory, and its scores. Inspect named residents on the server.

## Data validation

On saving a behaviour, role, conversation or anim set (or **Validate Assets**), the editor reports:

| Message | Meaning |
|---|---|
| consideration *n* is empty, step *n* is empty | An empty slot in the list. |
| no considerations, so it scores its Weight at every moment | It always competes at its weight. Right for Wander; add a consideration otherwise. |
| a Weight of 0 is never chosen | |
| a Floor of 1 makes it no factor at all | |
| it restores needs, which fill only during a Use Spot step, and has none | Add a **Use Spot** step, or clear the steps for the default two. |
| Go To Spot does nothing in a behaviour with no Spot | Set the behaviour's **Spot**. |
| a behaviour slot is empty, a day plan block names no activity, every need wants a name of its own | In a role. |
| *tag* plays nothing | An anim set entry with no montage or sequence. |
| every entry wants a tag of its own | An anim set entry with no tag, or one another entry has. |
| *conversation* has no lines, has an empty line | In a conversation. |
