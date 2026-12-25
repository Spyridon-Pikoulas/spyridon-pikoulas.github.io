---
layout: guide
title: "Beds and jobs for two residents · Procedural Village Generator"
nav: Beds and jobs
order: 6
permalink: /docs/village-generator/residents/
description: "Connect Village Generator and NPC Behavior in Blueprint. Give Ada and Ben separate jobs and beds and keep both residents working after the village changes."
---

# Beds and jobs for two residents

Give Ada and Ben separate jobs and beds. Change the seed and watch
both residents walk to their new workplaces and homes.

{% include figure.html src="resident-house.jpg" size="wide" alt="Ada asleep on the near bed and Ben on a second bed across the room." caption="Seed 42. The residents share a house. Each has a bed of their own." %}

Enable [Village Generator](install.md) and
[NPC Behavior & Daily Life](/docs/npc-daily-life/install/), sold separately.
We tested Village 1.2.2 and NPC Behavior 1.2.1 in a single-player
Third Person Blueprint project on UE 5.6.1. If your Fab Library still has
Village 1.2.1 and NPC Behavior 1.2.0, you can follow the same steps on
the ground floor. Ben may pause at the door before going inside.

## Make the doorways walkable

1. Follow [sections 1 and 2 of the quickstart](quickstart.md). Keep one
   **VG Village** at the origin, seed `42`, **Type** and **Kit** empty,
   and **Auto Doors** on.
2. Before adding a volume, open **Project Settings → Navigation Mesh**.
   Set **Runtime Generation** to **Dynamic**, **Max Simplification Error**
   to `0.6` and leave **Agent Radius** at `35` cm.
3. Under **Nav Mesh Resolution Params → Default** (entry 1), set
   **Cell Size** to `12` and **Cell Height** to `5`. Keep
   **Agent Max Step Height** at `35`.
4. Centre a **Nav Mesh Bounds Volume** at `0, 0, 350` covering
   29,000 × 29,000 × 2,000 cm. For a 200 cm cube, use scale `145, 145, 10`.
   Press <kbd>P</kbd> and check for green [paths through the doors](troubleshooting.md#villagers-stay-outside).

## Refresh places on the server

The village claims a **place** for an actor. NPC Behavior reserves an
**NL Spot** for that actor’s **Save Id**. Make claims on the server.
They aren’t saved or replicated.

1. Choose **Blueprint Class → All Classes → NL Character**. Name it
   `BP_Resident`. Add `Bed` and `Job` as **NL Spot Object Reference**
   variables and two custom events, `ClaimBed` and `ClaimJob`.
2. From **Event BeginPlay**, branch on **Has Authority**. On True,
   **Bind Event to On Generated** targeting **Find Village**.
3. From the red **Event** pin add a custom event, `RefreshPlaces`.
   Leave its Village output unused. Call `ClaimBed` then `ClaimJob`.
   Compile.
4. After the bind, also call `RefreshPlaces` once with **Find Village**’s
   return value as **Village**. The village may already exist.

{% include figure.html src="resident-start.png" size="wide" alt="BeginPlay binds the server to On Generated, then calls Refresh Places immediately. The event calls Claim Bed and Claim Job." %}

## Claim the bed

From `ClaimBed`, check `Bed` with the **Is Valid** macro with white
execution pins. On **Is Valid**, **Destroy Actor** targeting `Bed`.
Wire both the destroy output and **Is Not Valid** to **Get Home**.
Set **Target** to **Find Village** and **Resident** to **Self**.
Branch on **Return Value**. Leave False open.

{% include figure.html src="resident-claim.png" size="wide" alt="ClaimBed removes the previous NL Spot before asking the village for this actor’s Sleep place." caption="Destroy only the previous spot. Get Home returns a surviving claim or takes a new one." %}

1. On True, **Spawn Actor from Class** with **Class** set to **NL Spot**.
   Expand **Break VG Place** on **Place**. Feed **Approach** into
   **Make Transform → Location**. Break the place’s **Transform** and
   use its **Rotation**. Leave scale at `1, 1, 1`.
2. Wire **Make Transform** into **Spawn Transform**. Store the actor
   in `Bed`. On that spot set **Kind** to `NPC.Spot.Sleep` and
   **Reserved For** to **Brain → Get Save Id**.

{% include figure.html src="resident-approach.png" size="wide" alt="Make Transform combines Approach with the place rotation to spawn NL Spot." caption="Approach is the walkable point beside the bed. The place’s Transform is on the mattress." %}

## Align the sleeper

Use **Inverse Transform Location** to get the mattress position relative
to the spot. Wire **Make Transform** into **T** and **Break Transform →
Location** into **Location**. Add the vector `-10, 0, -4` cm. Feed the sum
to **Set Body Offset** on `Bed` after **Set Reserved For**.

{% include figure.html src="resident-pose.png" size="wide" alt="The spawned Bed gets its Sleep tag and owner. Inverse Transform Location and a small vector adjustment supply Body Offset." caption="The adjustment moves Quinn and Manny towards the pillow and down onto these mattresses. Tune it for other meshes." %}

{% include figure.html src="resident-mattress.jpg" size="wide" alt="Side view of Ada lying on the mattress with her head on the pillow." caption="Check from the side. The body moves onto the bed while the walk target stays on the floor." %}

## Claim a job

Repeat the claim graph from `ClaimJob` with `Job` in place of `Bed`.
Use **Get Work Spot** with **Worker** set to **Self** and **Role Name**
left at **None** for any work.

{% include figure.html src="resident-job.png" size="wide" alt="ClaimJob removes a previous Job before Get Work Spot claims a new place for Self." %}

Spawn at **Approach** with the place’s rotation. Store the new spot in
`Job`. Set **Kind** to `NPC.Spot.Work`, use the same **Reserved For**
wiring and leave **Body Offset** at zero. Compile and save.

{% include figure.html src="resident-workplace.png" size="wide" alt="Job uses the new NL Spot, a Work tag and the resident’s Save Id." %}

## Place Ada and Ben

Place two `BP_Resident` instances. Set each mesh first, then **Animation
Mode → Use Animation Blueprint** and **Anim Class** `ABP_Unarmed`.
On **Brain** select **Role** `R_Villager`. Enable **Show Plugin Content**
if needed. Give each brain its own **Save Id**.

| Display Name and Save Id | Mesh | Location in cm |
|---|---|---|
| Ada | `SKM_Quinn_Simple` | -350, -220, 100 |
| Ben | `SKM_Manny_Simple` | -350, 220, 100 |

Save and press **Play**. Enter each command separately in the console
(<kbd>&#96;</kbd>).

1. Run `Npc.Speed 0` to hold the clock, then `Npc.Time 8` and
   `Npc.Debug Ada`. Let both reach work. Check Ben with `Npc.Debug Ben`.
2. Run `Village.Inside`. The Output Log lists two Work and two Sleep
   claims by actor name. Look for four **NL Spot** actors in the play
   world’s Outliner.
3. Run `Npc.Time 22.5`. Both should settle on their beds. Hide the panel
   with `Npc.Debug off`.

In Village 1.2.1 Ben sometimes paused against the open door for five seconds.
In 1.2.2 [the path goes around the panel](concepts.md#doors).

{% include figure.html src="resident-work.jpg" size="wide" alt="Ada at her assigned outdoor job at 08:00, with Work highlighted on the NPC panel." %}

## Change the village

1. Run `Npc.Time 12.5`. Wait until both are up and idle. This level has
   no meal spots. Rebuilding while they sleep can leave them posed in empty space.
2. Keep both residents clear of new walls. Run `Village.Seed 56`.
   Once the layout changes, run `Npc.Time 8`.
   Wait for both to reach work, then run `Npc.Time 22.5`.
3. Repeat `Village.Inside`. Expect four replacement spots. Our residents
   moved from house 35 to separate houses.

<div class="gallery">
{% include figure.html src="resident-ada.jpg" alt="Ada sleeping beside a window in the new village." caption="Seed 56 · Ada in house 23." %}
{% include figure.html src="resident-ben.jpg" alt="Ben sleeping in a separate room next to a table." caption="Seed 56 · Ben in house 22." %}
</div>

## Check a different layout

A Sleep claim can be a floor position if a bed couldn’t fit.
On seed 7 both residents got floor positions. If **Approach** and
the **Transform** location coincide, inspect the room before applying
a mattress offset.

The pictured rooms are on the ground floor. NPC Behavior 1.2.1 checks a
walking character’s feet against the spot’s height. Standing directly
underneath an upstairs bed no longer counts as arriving.

If Ada stays downstairs, run `Npc.Why Ada`. In the Output Log, `On the way`
means she’s still trying to get there and `At it` means she’s using the spot.
Press <kbd>P</kbd> and check for a continuous green path up to **Approach**.
Fix gaps or pick a reachable ground-floor spot.

If you remove a resident permanently, destroy its two spots and call
**Release All Places** on the village with that resident as **Claimer**.
This example keeps both residents throughout.
