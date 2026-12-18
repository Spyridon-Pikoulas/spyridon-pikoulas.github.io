---
layout: guide
title: "Who saw the theft? · NPC Behavior & Daily Life System"
nav: Who saw the theft?
order: 7
permalink: /docs/npc-daily-life/witness/
description: "Build two Blueprint events so a bystander remembers who took a loaf, even after another villager takes the thief’s place."
---

# Who saw the theft?

Rye takes a loaf. Ada sees it, a wall blocks Ben’s view and Cal faces
away. Ask them later and only Ada can identify Rye.

{% include figure.html src="witness-02-theft.jpg" size="wide" alt="Rye in red holds the bread. Ada in green can see past the wall, Ben in blue faces the bricks and Cal in purple looks away. Kit stands by the right stall." caption="All five villagers are friendly. The theft happens at the counter behind the wall." %}

Your game decides when a theft succeeds and whom to question.
You’ll add two custom events to the bystanders. NPC Life supplies
the memory and speech bubbles.

## Set up the market

1. Make `BP_Witness` from [NL Character](how-to.md#use-your-own-character-and-animations).
    Place three instances for Ada, Ben and Cal. Place two more NL
    Characters for Rye and Kit. Give all five visible meshes. Leave
    **Role** and **Behaviors** empty so they stay where you put them.
2. On each **Brain**, set **Faction** to `NPC.Faction.Villager`.
    Use that villager’s name for both **Display Name** and **Save Id**.
    Keep **Show Bubble** on. Each NPC needs a distinct **Save Id**.
    [Get Subject Id](reference.md#library) uses this key to tell Rye
    and Kit apart, even when they stand in the same place.
3. Add `NPC.Fact.SawTheft` in **Project Settings → Gameplay Tags**.
4. Put a movable loaf beside Rye. Set the loaf to **No Collision** and the
    wall to **Block** on **Visibility**. Face Ada and Ben towards the
    loaf, with the wall only in Ben’s way. Turn Cal away.

## Check the view at the theft

In `BP_Witness`, add a **Custom Event** called `WitnessTheft` with
inputs **Who** (Actor, the thief) and **At** (Vector, the loaf’s world
position just before pickup).

1. Connect **Out Location** from **Get Actor Eyes View Point** to
    **From** on **Get Unit Direction (Vector)**. Connect **At** to **To**.
2. Take the **Dot Product** of that direction and **Get Actor Forward
    Vector**. Branch on a result of at least `0.5`. This accepts a point
    within 60° of the way the bystander faces.

{% include figure.html src="witness-facing.png" size="wide" alt="WitnessTheft sends At to Get Unit Direction. The dot product with the bystander’s forward vector must be at least 0.5 for the first Branch to pass." caption="Cal fails this first check even though the path to the loaf is clear." %}

From **True**, run **Line Trace By Channel** on **Visibility** from
**Out Location** to **At**. Tick **Ignore Self**. Use **Make Array**
to put **Who** in **Actors to Ignore**.

Branch on the trace’s **Return Value**. On **False**, the view is
clear. Call **Remember About** with **NPC** set to Self, **About**
to **Who** and **Fact** to `NPC.Fact.SawTheft`. Set **Strength** to
`1` and **Half Life** to `0` so the memory won’t fade.

{% include figure.html src="witness-sight.png" size="wide" alt="The first Branch leads to Line Trace By Channel. The second Branch connects False to Remember About with Self as NPC and Who as About." caption="The first Branch repeats from the previous picture. Ben’s trace hits the wall. Only Ada reaches Remember About." %}

## Ask about a suspect

Add a second **Custom Event** called `AskAbout` with **Who** (Actor).
Call **Recall About** with Self, the same fact and **Who** as the
suspect. Branch on **Return Value** greater than zero. Use **Get Brain**
on Self as the target of **Bark**. Set **Words** to “I saw the theft!”
on True and “I saw nothing.” on False. Set **Seconds** to `5` on both.
The reply replaces the name above the bystander’s head.

{% include figure.html src="witness-recall.png" size="wide" alt="AskAbout passes Who to Recall About. A value above zero triggers I saw the theft! Otherwise the bystander says I saw nothing." caption="Skip the trace here. The answer depends on what the witness saw at the time." %}

## Try both names

1. In the **Level Blueprint**, use **Make Array** with references to Ada,
    Ben and Cal. Connect **Event BeginPlay → Delay** (2 seconds) to
    **For Each Loop** over this array. On **Loop Body**, call
    **WitnessTheft** on **Array Element**. Pass Rye as **Who** and the
    loaf’s **Get Actor Location** as **At**.
2. From **Completed**, hide the loaf with **Set Actor Hidden In Game**.
    Use **Set Actor Location and Rotation** to move Rye around the wall
    and put Kit in Rye’s old place. Turn Ada away and let Ben and Cal
    see Rye.
3. Use a second **For Each Loop** on the same array. Call **AskAbout**
    on each bystander with Kit as **Who**. All three say “I saw nothing.”
4. From that loop’s **Completed**, add **Delay** (2 seconds) before
    a third loop calls **AskAbout** with Rye. Without the delay the
    new replies replace the first ones immediately.

{% include figure.html src="witness-04-thief.jpg" size="wide" alt="Kit asks about Rye. Ada has turned away from Rye but says I saw the theft! Ben and Cal can see Rye now and both say I saw nothing." caption="Only Ada remembers Rye. Nobody blames Kit for standing where the loaf disappeared." %}

> [!NOTE]
> Choose nearby bystanders in your pickup logic. The trace has no
> range limit. Call **WitnessTheft** once per bystander, skipping the
> thief. Pass a valid actor to **Who** on both events.

This fact records seeing a person steal at least once. Track an
incident ID as well if you need to distinguish separate thefts.
We tested the two events locally on UE 5.6.1 with NPC Life 1.0.0 and 1.2.0.
The screenshots use NL Demo Villagers. A script moved them, called
the events and used **Bark** for Rye’s confession and Kit’s question.
