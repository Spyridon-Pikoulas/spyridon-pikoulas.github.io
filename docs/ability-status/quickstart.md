---
layout: guide
title: "Quickstart · GAS Ability & Status Effect System"
nav: Quickstart
order: 3
permalink: /docs/ability-status/quickstart/
description: "Add the ability component and a hotbar, make training targets and build Ice Lance in the Unreal Third Person template."
---

# Cast in your own map

Start with a **Third Person** project and the [plugin enabled](install.md). You’ll add the
component to a character, test it on three targets and build an ice spell. The setup uses
Blueprint properties without a custom event graph.

If your character already has a GAS component, [check which features work with it](how-to.md#use-it-with-your-own-ability-system-component)
before changing your character. To try the kit first, [open the training ground](index.md#play-the-demo).

## 1. Give your character abilities

1. Open `BP_ThirdPersonCharacter`, in `ThirdPerson/Blueprints`.
2. In the **Components** panel, click **Add** and pick **AS Ability System**.

    {% include figure.html src="component.png" size="small" alt="The Components panel of BP_ThirdPersonCharacter: the capsule with its arrow, camera boom, camera and mesh, then ASAbilitySystem, selected, and the character movement." caption="The component added, named **ASAbilitySystem** in the list." %}

3. In **Details**, find **Starting Abilities**. Add `DA_Fireball` at index 0. Compile and
   press **Play** to try your first cast with <kbd>1</kbd>. Stop Play and fill in the
   rest of the slots in order for the target exercise.

    | Index | Key | Ability asset |
    |---|---|---|
    | 0 | 1 | `DA_Fireball` |
    | 1 | 2 | `DA_FrostNova` |
    | 2 | 3 | `DA_PoisonCloud` |
    | 3 | 4 | `DA_ChainLightning` |
    | 4 | 5 | `DA_Heal` |

    {% include figure.html src="abilities.png" alt="The Details panel of the ASAbilitySystem component, under Ability System, Setup: Attribute Set Class None, and Starting Abilities with DA_Fireball, DA_FrostNova, DA_PoisonCloud, DA_ChainLightning, DA_Heal and DA_IceLance at index 0 to 5; Starting Values, Starting Effects and Team 0 below." caption="**Starting Abilities**: index 0 goes on key <kbd>1</kbd>, index 1 on <kbd>2</kbd>, and so on. The sixth, Ice Lance, comes in [step 4](#4-make-an-ability-of-your-own)." %}

4. Compile and save.

Press **Play**. Look for health, mana, stamina and five slots. Empty slots at the end stay
hidden. Press <kbd>1</kbd> and watch Fireball fly and its cooldown start. Stop Play to give
it a target.

{% include figure.html src="hotbar.jpg" alt="The three resource bars and six filled hotbar slots." caption="The hotbar after [step 4](#4-make-an-ability-of-your-own), with Ice Lance on key 6." %}

## 2. Make a target

1. In the Content Browser, right-click and pick **Blueprint Class**, then **Character**. Name it
   `BP_Target` and open it.
2. Select the **Mesh** component. Set **Skeletal Mesh Asset** to `SKM_Manny_Simple` and **Anim
   Class** to `ABP_Unarmed`. Set its **Location** Z to `-90` and its **Rotation** Z to `-90`, so it
   stands on the ground facing forward.

    {% include figure.html src="mesh.png" alt="The Details panel of BP_Target's Mesh component: under Transform, Location 0, 0, -90 and Rotation 0, 0, -90; under Animation, Anim Class ABP_Unarmed_C; under Mesh, Skeletal Mesh Asset SKM_Manny_Simple." caption="The target's mesh: the template's mannequin, standing on the ground." %}

3. Click **Add** and pick **AS Ability System**. Under **Starting Values**, click **+** twice and
   set the entries to **MaxHealth** `300` and **Health** `300`.

    {% include figure.html src="values.png" alt="The Details panel of BP_Target's ASAbilitySystem: Starting Values with two map elements, Element 0 with key ASAttributeSet.MaxHealth and value 300, Element 1 with key ASAttributeSet.Health and value 300." caption="**Starting Values**: each entry's key is an attribute, picked from its list, and its value the number it starts at." %}

4. Click **Add** again and pick **AS Overhead Bar**. Set its **Display Name** to `Target`.

    {% include figure.html src="parts.png" size="small" alt="The Components panel of BP_Target: the capsule with its arrow, ASOverhead and the mesh, then ASAbilitySystem and the character movement." caption="The target's components once both are added: **ASAbilitySystem** and **ASOverhead**." %}

5. Leave **Team** at `0` on both the player and the targets. Zero means no team, so
   the characters can affect one another. Matching nonzero teams make them allies.
6. Compile and save, then place three `BP_Target` instances a few metres in front of
   **Player Start**. Keep them close enough to catch all three in one Frost Nova.

## 3. Play

Press **Play** and face the targets.

1. Press <kbd>1</kbd>. The fireball bursts on a target. Damage numbers rise, and the target's bar
   shows the **Burning** icon and its seconds left.

    {% include figure.html src="burning.jpg" alt="Fireball hits a group of targets. The Burning icon appears over all three." caption="The burst reaches nearby targets. An exclamation mark indicates a critical hit." %}

2. Stand within 6 metres of the targets and press <kbd>2</kbd>. Frost Nova applies two
   stacks of **Chilled**. Cast again as soon as the slot lights up (2.5 seconds). Hit the same
   target before the first stack expires at 4 seconds to turn Chilled into **Frozen**.

    {% include figure.html src="frost.jpg" alt="Frost Nova hits three targets, with the Chilled icon above each health bar." caption="The first Nova deals 15 frost damage and adds two stacks per target." %}

3. Hold <kbd>3</kbd>. A circle follows your aim on the ground. Let go to leave a poison cloud there
   for six seconds. Poison stacks once a second on everything inside it.

4. Aim at one target and press <kbd>4</kbd>. Chain Lightning strikes it and jumps on to the others.

    {% include figure.html src="poison.jpg" alt="Chain Lightning hits three targets in the poison cloud for 28, 21 and 16 damage." caption="Each jump deals less damage. The green numbers show poison damage ticking independently." %}

5. Press <kbd>5</kbd>. Heal clears your debuffs and heals you over time.

While an ability cools down, its slot shows a sweep and the seconds left. When an ability can't be
used, look above the hotbar for the required mana, a targeting hint or the status blocking it.

To see what is going on, press <kbd>'</kbd> (apostrophe) for the Gameplay Debugger. Its
**AbilityStatus** category lists your attributes, each ability with what stops it now, your
statuses, and the last ability that failed and why.

{% include figure.html src="debugger.jpg" alt="The debugger shows Status.Silenced on the player and lists Fireball as the last failed cast." caption="The last failure names the blocking tag. Here, Silenced blocks every spell." %}

In the console (<kbd>&#96;</kbd>), `Ability.Effect Stunned` stuns the target under the crosshair, and
`Ability.List` writes everything to the log. The [reference](reference.md#debugging) lists the rest.

## 4. Make an ability of your own

1. In your project's Content folder, right-click and pick **Gameplay > AS Ability**. Name it
   `DA_IceLance` and open it.
2. Fill in:

    - **Display Name**: `Ice Lance`
    - **Icon**: `T_Ability_FrostBolt`
    - **Archetype**: **Projectile**
    - **Cost**: `10`, **Cooldown**: `1`, **Cast Time**: `0.3`
    - **Damage**: `20`, **Damage Type**: `Damage.Frost`
    - **Target Effects**: add one, with **Effect** `GE_Chilled` and **Stacks** `1`
    - **Projectile Speed**: `3000`
    - under **Presentation**, **Effect**: `NS_FrostBolt` and **Impact Effect**: `NS_FrostImpact`

    {% include figure.html src="ability.png" alt="Ice Lance uses the Projectile archetype. Each cast costs 10 mana and deals 20 frost damage with one stack of Chilled." caption="The Projectile section appears when you choose the Projectile archetype. Set the speed to 3000." %}

    {% include figure.html src="presentation.png" alt="The Presentation panel shows NS_FrostBolt under Effect and NS_FrostImpact under Impact Effect." caption="Use `NS_FrostBolt` for the projectile in flight and `NS_FrostImpact` when it lands." %}

3. Save. If anything is missing, the save says so in the **Message Log**.
4. Add `DA_IceLance` to the character’s **Starting Abilities** at index 5. Compile and play.
   Aim at a fresh target and press <kbd>6</kbd>. Look for frost damage and one **Chilled** stack.

    {% include figure.html src="lance.jpg" alt="Ice Lance deals 20 frost damage to the right-hand target. A blue Chilled icon joins the green Poisoned icon above its health bar." caption="Ice Lance on key 6. The target shows a new frost stack alongside the earlier poison." %}

5. Keep casting at the same target as soon as the cooldown ends. A fourth application while
   three stacks are still active turns Chilled into **Frozen**. If the stack count drops,
   move closer and try again. [Chilled and Frozen](effects.md) explains the timing.

Every field is described in the [reference](reference.md#abilities). The archetype decides how the
ability finds its targets: a projectile, an area, a cone, a beam, the caster itself, or a channel
held down.

## Where to go next

- [An enemy that casts back](how-to.md#let-an-enemy-cast-back): the same component on an AI.
- [React to the fight](how-to.md#react-to-damage-healing-and-death) in your own Blueprints: **On
  Damaged**, **On Healed** and **On Died**.
- [Save and load](how-to.md#save-and-load-abilities-and-statuses): one node each way.
- [Multiplayer](how-to.md#play-it-in-multiplayer): it already replicates; what to keep on the server.
- [Change a status's numbers, or make your own status](effects.md#change-a-status).
- [Play animations as abilities cast](how-to.md#play-an-animation-as-an-ability-casts).
