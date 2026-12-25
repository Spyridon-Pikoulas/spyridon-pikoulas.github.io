---
layout: guide
title: "GAS Ability & Status Effect System"
guide: "GAS Ability & Status Effect System"
nav: Overview
order: 1
permalink: /docs/ability-status/
description: "The guide to GAS Ability & Status Effect System, an Unreal Engine 5.6 to 5.8 plugin of ready abilities and status effects on Epic's Gameplay Ability System, usable from Blueprint alone, replicated and saved."
---

# GAS Ability & Status Effect System

Add **AS Ability System** to a character, put **Fireball** in the first slot and press
<kbd>1</kbd> in Play. That’s enough for a first cast in Unreal’s Third Person template.
The plugin includes the C++ source, Blueprint controls and a playable training ground
for Unreal Engine 5.6–5.8.

[Get it on Fab](https://www.fab.com/listings/1111c772-f590-4c64-bcc0-af0b26844262) · [Download the Windows demo](https://github.com/heyheythere-games/ability-status-demo/releases/latest) · [Install the plugin](install.md)

{% include figure.html src="demo-ground.jpg" size="wide" alt="Fireball hits a dummy on the training ground. The ability bar shows nine spells." caption="Fireball hits a training dummy. Burning keeps dealing damage after the impact." %}

## Choose how to integrate it

| Your starting point | What to use |
|---|---|
| A character with no ability system | Follow the [quickstart](quickstart.md) for a hotbar, targets and your first custom spell. |
| A character already using GAS | Add [AS Attribute Set](how-to.md#use-it-with-your-own-ability-system-component) to receive damage, healing and statuses. The supplied casts, slot controls, events and HUD require **AS Ability System**. |
| A game with its own UI | [Bind your widgets](how-to.md#restyle-or-replace-the-hud) or subclass the supplied HUD. |
| AI that should use the same spells | [Set up a Behavior Tree or State Tree](how-to.md#let-an-enemy-cast-back). |

## What it does

**Abilities** are data assets. Choose a projectile, area, cone, chaining beam, self cast
or channel. Set costs, charges, cooldowns and effects. You can also
[override the cast in Blueprint](how-to.md#write-what-an-ability-does-in-blueprint) or trigger it on a hit.

**Statuses** are Gameplay Effect Blueprints. Adjust stacks, duration, immunity and
cleansing. Try a fourth application of Chilled to see it turn into Frozen. See
[all 14 statuses](effects.md) and [how armor, resistance and shields affect damage](concepts.md#damage-and-resistances).

<div class="gallery">
{% include figure.html src="demo-frost.jpg" alt="Three dummies chilled by Frost Nova, frost at their feet and the Chilled icon with its stacks over each health bar." caption="Two Frost Novas in quick succession freeze a target." %}
{% include figure.html src="demo-barrier.jpg" alt="The player inside a blue hexagonal bubble beside a poisoned dummy, the shield shown in the health bar and the Shielded icon above it." caption="Barrier's shield takes damage before health." %}
</div>

## What's in the zip

| Folder | What it holds |
|---|---|
| `Source/AbilityStatus` | The plugin: the ability system component, abilities and archetypes, the attribute set, the status effects, the damage calculation, the HUD, save, replication and the debugging tools. |
| `Source/AbilityStatusEditor` | The **AS Ability** entry in the Content Browser, checks on save, and the packaging of the statuses' icons, effects and sounds. |
| `Content/Abilities` | The fourteen abilities: Fireball, Frost Nova, Poison Cloud, Chain Lightning, Heal, Barrier, Blink, Haste, Dash, Frost Bolt, Ignite, Thorns, Grasp and Frost Aura. |
| `Content/Effects` | The fourteen status effects, `GE_Bleeding` to `GE_Weakened`. |
| `Content/FX`, `Content/Icons` | 43 Niagara systems for the abilities and statuses, and their 28 icons. |
| `Content/Audio` | 43 sounds: a cast for each school of magic, flights, loops, impacts and a sound for each status. |
| `Content/Input`, `Content/UI` | The nine slots' and the lock's input actions and their mapping context; the cooldown sweep's, the ground circle's and the lock marker's materials. |
| `Content/Glint` | The glint's material, `M_ASGlint`. |
| `Content/Demo`, `Source/AbilityStatusDemo` | The training ground, `L_Demo`, its town and its code: the player, the dummies, the Duelist's Behavior Tree and the Warden's State Tree, and the demo's keys. |

The plugin enables **Gameplay Abilities**, **Enhanced Input**, **Niagara**, **StateTree**
and **GameplayStateTree**. It runs on Windows and Mac, in Blueprint-only and C++ projects.

## Play the demo

In the Windows demo, press a key to begin. In Unreal, [show plugin content](install.md#find-its-content),
open **Plugins > GAS Ability & Status Effect System > Demo > L_Demo** and press **Play**.
The level uses its own game mode. It uses Third Person mannequins and animations
when available. In a Blank project you play as the included adventurer.
Try Fireball on a **Training Dummy**, then on the **Fire-Warded** target
with red rings and a flame crest. Watch which one starts burning.

If you change the spawn points, keep at least one **AS Demo Start** in the level.
It tells Unreal which characters, targets, spells and guide pictures to package.

Press <kbd>Tab</kbd> for the spellbook, <kbd>I</kbd> for controls or <kbd>G</kbd> for the
illustrated guide. The nine spells use keys <kbd>1</kbd>–<kbd>9</kbd>. Ignite and Thorns
trigger automatically. Lock on with <kbd>T</kbd> or middle mouse and cycle with the wheel.
On a controller, click the right stick to lock and flick it to switch targets.

{% include figure.html src="demo-book.jpg" size="wide" alt="The spellbook lists nine spells with their keyboard and controller buttons, effects, costs and cooldowns." caption="Open the spellbook with Tab or View. While it’s open, X saves, Y loads and B closes the book on a controller." %}

### Five things to try

The training goals are optional. Each player can complete them in any order during the session.

| Goal | Try this |
|---|---|
| Burn a target | Face a Training Dummy. Hold <kbd>1</kbd> for a second and release. Compare the burn with a hit on the Fire-Warded dummy, which resists fire and cannot burn. |
| Stack Poisoned five times | Hold <kbd>3</kbd>, place the circle under a dummy and release. Let the dummy stand in the cloud. |
| Freeze a target | Move within 6 m. Press <kbd>2</kbd> and cast again as soon as the 2.5 s cooldown ends. Look for Frozen in place of Chilled. |
| Absorb a hit | Press <kbd>6</kbd> to cast Barrier, then hit the Duelist. Watch the shield value drop as the Frost Bolts land. |
| Cleanse a debuff | Step into the Warden’s frost aura, step out with Chilled active and press <kbd>5</kbd> to Heal. |

{% include figure.html src="demo-freeze.jpg" size="wide" alt="Three frozen dummies in a Frost Nova circle. The training panel shows three goals complete." caption="The next goal appears as soon as the dummies freeze. You can also keep experimenting with other spells." %}

The Duelist casts from a **Behavior Tree**. The Warden uses a **State Tree** to pull
targets into its aura. Both use the same [ability assets](reference.md#abilities)
as player characters.

<kbd>F5</kbd> saves character state and <kbd>F9</kbd> restores it. Training goals belong to the
session. **Pressing R twice deletes the demo save and starts over.**

In the editor, press <kbd>'</kbd> for the Gameplay Debugger. For multiplayer, <kbd>F1</kbd>
hosts a listen server and <kbd>F2</kbd> joins one on this PC.

## Where to go next

- [Build Ice Lance](quickstart.md#4-make-an-ability-of-your-own) and freeze a target.
- [Track a successful cleanse](how-to.md#count-a-successful-cleanse), [create a passive or trigger](how-to.md#make-a-passive-or-triggered-ability), [save a character](how-to.md#save-and-load-abilities-and-statuses)
  or [test with two players](how-to.md#play-it-in-multiplayer).
- Check the [API reference](reference.md), [troubleshooting guide](troubleshooting.md)
  and [changelog](changelog.md).

Questions and bug reports are welcome in the listing's comments on Fab, or by email to
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
