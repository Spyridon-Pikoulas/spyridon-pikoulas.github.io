---
layout: guide
title: "Changelog · NPC Behavior & Daily Life System"
nav: Changelog
order: 9
permalink: /docs/npc-daily-life/changelog/
description: "The versions of NPC Behavior & Daily Life System and what each one changed."
---

# Changelog

Each version, newest first. [Install](install.md#update-it) says how to update.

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
