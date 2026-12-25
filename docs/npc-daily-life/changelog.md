---
layout: guide
title: "Changelog · NPC Behavior & Daily Life System"
nav: Changelog
order: 10
permalink: /docs/npc-daily-life/changelog/
description: "The versions of NPC Behavior & Daily Life System and what each one changed."
---

# Changelog

Each version, newest first. [Install](install.md#update-it) says how to update.

## 1.2.2

- Linux is no longer supported. The plugin runs on Windows and Mac.
- Features and content are the same as in 1.2.1. Existing projects and saves need no changes.

## 1.2.1

- The built-in **Sit** pose keeps Manny and Quinn’s feet on the floor on the
  [town bench](concepts.md#spots).
- **Go To Spot** now checks height. This prevents a villager from going
  to sleep [a floor below the bed](troubleshooting.md#the-npc-stops-downstairs).

## 1.2.0

- [Named residents](how-to.md#keep-one-resident-across-streamed-levels) retain needs,
  commands and memories across streamed levels and saves. Existing NPCs work as before.
- [Lunch Run](index.md#lunch-run) lets you deliver bread in the field and meet Tom
  at the inn after his work spot unloads.

## 1.1.1

- Villagers turn towards a bed, sit and lie down. On waking, they swing their feet
  back to the floor before starting their next routine.
- The demo blends walking and jogging as speed changes. NPCs using avoidance can
  steer around a player standing in the way.
- Repeating steps can restart in the same update. NPCs following a path out of view
  keep receiving steering directions between movement updates.

## 1.1.0

- The demo includes a delivery from the bakery to the field. Talk to villagers with
  **E** or **Y** and use **Tab** or **View** to inspect their scores.
- The supplied Sleep and Chat behaviours use **Day Plan**. Eat still considers hunger
  during the day, with a higher score at a scheduled meal.
- **Get Next Plan Block** looks ahead in today's schedule. **Advance Hours** moves the
  built-in clock and applies changes to needs and memory, including across midnight.
- **Reserved For** on an NL Spot accepts an NPC's **Save Id** for a personal bed or workspace.
- Smart Objects skip unavailable slots. A pinned job reclaims a valid spot after
  a conversation. StateTree can report a failed start if the job is unavailable.

**Updating existing roles.** If your role uses the supplied Sleep or Chat behaviour,
give it a **Sleep** or **Socialise** block. Check the meal block on roles using Eat.
Copies of behaviour assets in your own Content folder keep their previous settings.

## 1.0.0 (November 2026)

Unreal Engine 5.6, 5.7 and 5.8, on Windows, Mac and Linux. The first release:

- the brain: utility scoring by considerations and weights, with momentum and priorities, run on
  the server within a time budget a frame;
- 20 behaviours for a town's day, its watch, its fights, a companion and a market's visitors, and 5
  roles with needs and day plans: villager, guard, bandit, companion and visitor;
- 13 considerations and 19 steps, and Blueprint children of both for your own;
- NL Spots with capacity, rings, body offsets, roles and patrol routes, NL Paths drawn as splines
  for lanes and streets, and Smart Objects as spots;
- conversations: NL Conversation assets of lines for two, said in turns in speech bubbles at a talk
  spot, three of them shipped, one passing on what the opener has seen; and **Begin Talk** for your
  dialogue system, the NPC facing the player till **End Talk**;
- NL Spawner: a crowd of NPCs kept in a box by the hour, arriving and leaving out of view, each back
  as it left;
- detail by distance: NPCs far from the players or out of view animate and move less often, without
  shadows far off;
- needs, memory with fading facts, sight and hearing through AI Perception, alarm, and factions with
  attitudes;
- NL Character, a ready NPC for the UE5 mannequin, and the Brain component for your own pawns;
- NL Movement Component: the body eased round to where it walks and slowed for sharp turns, so it never
  walks sideways, and eased starts and stops;
- animation by tag: your montages and sequences by anim set, and code poses for the mannequin's
  skeleton until you bind them, with life over them: idle stances, a head that looks at who comes
  near, a lean into turns, each NPC on its own pace;
- the plugin's own clock with weekdays and seasons, or your game's through NL Clock, with how-tos for
  Ultra Dynamic Sky and the engine's SunSky; your combat through NL Combatant;
- State Tree's Run NPC Behavior task and NPC Alert condition, and the Run State Tree step;
- replication, and save into your save game;
- the glint, a sparkle on what the player can use that fades in as the player walks up, on or off for
  one or for all;
- the score panel, shown while its NPC is in view and near; the bubbles, which fade with distance
  and keep clear of each other; the `Npc.*` console commands and the Gameplay Debugger's
  **NPCLife** category;
- the demo town, with its talkers, its crier on the lane and its market crowd.
