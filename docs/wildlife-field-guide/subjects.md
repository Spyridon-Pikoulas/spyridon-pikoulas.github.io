---
layout: guide
title: "Framing and visibility · Wildlife Field Guide"
nav: Framing and visibility
order: 4
permalink: /docs/wildlife-field-guide/subjects/
description: "Place samples on bones, choose a minimum size and diagnose why a photo missed a moving animal."
---

# Framing and visibility

The player can recognise a kingfisher by its head and body even when its
tail is hidden. Put samples at the points you want to see. The shutter
checks the scene depth at those points.

{% include figure.html src="watching.jpg" size="wide" alt="The zoomed camera frames a kingfisher with its head and orange breast clear of the branch." caption="The bird needs both its head and body visible. Its branch has no sample." %}

## Start with the mesh

Attach **Wildlife Subject** directly to the character’s mesh.
Use a bone or socket name in each **Socket** field to follow the pose.
**Offset** is local to that bone or socket. With no name, it is local
to the subject component.

Open **L_Woodland**, select each animal and inspect **Subject → Wildlife**.
Both use **Minimum Clear** 2.

| Animal | Required | Optional | Minimum Size |
|---|---|---|---|
| Bracken | Muzzle, radius 14 cm | Two Body points at local X +11 and −11 cm, radius 26 cm each | 0.13 |
| Kingfisher | Body, radius 7 cm and Head, radius 5.5 cm | None | 0.082 |

Bracken needs her muzzle and either body point. A pair of clear body
points alone won’t qualify. The bird needs both points.
Run **Check Subject** and read **Problem** for a missing socket,
bad sample count or incomplete species asset. **Check Species** checks
the text, IDs and rules separately.

## Choose a readable size

The guide tests samples within the middle 84% of the picture in each
direction. Keep the required points at least 8% from each edge.
**Minimum Size** compares the diagonal of the box around the framed
samples with the height of the picture. At 900 pixels high, 0.13 means
117 pixels. Zoom in if the animal is too small. Zoom out if the muzzle
leaves the frame.

**Radius** is the allowed distance in centimetres from a sample towards
the camera to the visible surface. Start just inside the animal’s body.
If a clear pose fails, check the bone and offset as it moves before
increasing the radius. A large value can let a nearby fence pass.

A visible solid wall can block the shot even with collision off.
An invisible collision box won’t block it. Thin objects between samples
and transparent surfaces that don’t write depth can be missed.

## Match the animation

In the walk, each animal’s **Poses** use seconds from its looping
**Observation** animation. During the gaps the game clears the tag.
A transition can still earn a first sighting.

| Animation | Activity windows in seconds |
|---|---|
| Bracken, 18 s | Idle 0–4, Grazing 5.5–11, Alert 12.5–16.5 |
| Kingfisher, 14 s | Watching 0–5.8, Preening 7.5–12.5 |

Open `DA_Species_Bracken` in **Demo**. The grazing rule expects
`Wildlife.Grazing`. In your own actor, call **Set Activity** when the pose
becomes recognisable. Clear it as the pose ends. An animation notify
can drive the [same two events as the flower](daystar.md#mark-the-bloom).

## Camera and rendering

Use a single local game view with a deferred perspective camera, SM5
or higher and single-sample SDR output. Forward rendering, MSAA, HDR
output, orthographic cameras, Scene Capture, split-screen and VR fall
outside this setup.

If the woodland looks brighter in a Blank project, compare the sample
map’s exposure with your own levels. The Windows demo uses extended
luminance range for auto exposure and has dynamic global illumination
off. To adjust just the sample, select the **Dusk** Post Process Volume
in the Outliner and tune **Exposure Compensation**.

- **Assess View** checks framing and size. An in-frame animal can still
  be hidden behind something.
- **Take Photo** returning true queues the next game view.
  **On Shutter** fires when the view and poses are fixed.
- **On Photo Finished** reports the result. Check its message before
  retrying. Handle **Retake** if you use your own
  [comparison screen](saves.md#replace-a-photo).
