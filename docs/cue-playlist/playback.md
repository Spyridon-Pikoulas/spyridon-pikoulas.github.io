---
layout: guide
title: "Playback state · Cue Playlist"
nav: Playback state
order: 4
permalink: /docs/cue-playlist/playback/
description: "Use Cue Player state in Blueprint or C++ to time feedback, scene changes and progress bars."
---

# Time the scene to the score

The game knows when the player presses a button. The Cue Player knows when the loop will end. Use both moments.

{% include figure.html src="queued.jpg" alt="The Quay lantern has lit up. Reeds is queued while the diamond is still inside Loop." caption="The player gets immediate feedback. Quay continues until the loop ends." %}

## Read the component

In an Actor Blueprint, drag from the **Cue Player** component and choose **Get Playback State**. Break the returned **Cue Playback State** struct.

| Output | Meaning |
| --- | --- |
| Cue Index | Current row, starting at 0. Stopped returns −1. |
| Cue Label | The row label. Automatically created rows keep their numeric prefixes. |
| Section | Stopped, Intro, Loop or Outro. A cue without an intro begins at Loop. |
| Section Progress | Fraction of the current section rendered, from 0 to 1. It starts over on each repeat. |
| Advance Pending | A change has been requested. It stays true through the outro and clears as the next cue starts. |

## Drive the crossing

1. On a send event call **Advance**. Light the lantern while **Advance Pending** is true. Another request during the same wait or outro leaves the destination unchanged.
2. While **Section** is **Outro**, use **Section Progress** as the alpha of a **Lerp** between two positions. A longer outro now gives you a slower crossing.
3. Keep the last **Cue Index** in a variable. When the current index is nonnegative and changes, switch the backdrop and update the variable. The final row wraps to row 0.

{% include figure.html src="passage.jpg" alt="The lantern crosses beneath a sky of floating lights. The marker is halfway through Outro." caption="The outro provides the time for the crossing. An intro in the next cue is optional." %}

For a one-row playlist, watch **Advance Pending** change from true to false during playback. The index is still 0. With short clips, the game can skip past the end of a section between ticks. Avoid testing for progress exactly equal to 1.

## Choose a pause policy

The component plays as a UI sound by default, so music can continue while gameplay is paused. Clear **Is UI Sound** to pause the music with the game. The example uses that option.

## Timing limits

Playback state follows the generated music. Output buffers can put the speakers slightly behind the reported position. Use the state for animation and interface feedback. Timing-critical rhythm input needs its own latency calibration. In multiplayer, each player runs a local score.

For C++, call `UCuePlayer::Advance()` and read `GetPlaybackState()`. The returned `FCuePlaybackState` has `CueIndex`, `CueLabel`, `Section`, `SectionProgress` and `bAdvancePending`.
