---
layout: guide
title: "Revisions and fixes · Cue Playlist"
nav: Revisions and fixes
order: 5
permalink: /docs/cue-playlist/troubleshooting/
description: "Reimport clips, estimate memory for cooked music and diagnose missing parts, clicks or silence."
---

# Revise a score

## Change the length of a loop

Reimport the new take on the existing Sound Wave and save the wave. Start a fresh play session. If you doubled a six-second loop to twelve seconds, send the request near its start. The outro should now arrive six seconds later.

When you next cook, Unreal follows the playlist’s references to the changed Sound Wave. Launch the new build to check the timing. A packaged game uses the cooked sample data and has no need for the original WAV files.

## Budget for audio

A minute of assigned music takes about **11 MiB** of resident stereo PCM data. A ten-minute score uses about 110 MiB before overhead. The cooked game also includes the referenced Sound Waves. A loop played for ten minutes still uses just the samples you assigned.

This works best for short scores. On a 44.1 kHz output device the mixer resamples the 48 kHz music. Keep the imported clips at 48 kHz.

## Fix a selection

| Symptom | What to check |
| --- | --- |
| No Create Cue Playlist action | Select imported Sound Waves and right-click one of them. Check that Cue Playlist is enabled. |
| Unknown suffix | Use the exact ending `_Intro`, `_Loop` or `_Outro`. |
| Two files fill the same part | Check both folder paths in the dialog. Deselect the duplicate take. |
| Two rows share a position | Give each cue a distinct number. The builder reads 2 and 02 as the same position. |
| Missing part | Match the entire name before the final underscore across the row. Intro alone may be absent. |

## Playback problems

**Silence.** Check that your actor is placed in the active level and that its Cue Player has a playlist. Check game audio in the Play settings. Validate the playlist and look for `LogCuePlaylist` in the Output Log. A stopped player reports index −1.

**A gap or a click.** Join two copies of the loop back to back in your audio editor. Then try the loop followed by the outro. Check tails, pickup notes, leading silence and the waveform in both channels. The player joins the clips at their cut points without adding a crossfade.

**An extra change.** Put a breakpoint on **Advance**. Repeated calls during the pending change count once. A call after the next cue starts is a fresh request.

**The wrong illustration.** Keep the example playlist and the lantern’s Stops array in their original order. The river’s titles, effects and Intro display depend on the original row positions. For your own game, create a separate playlist and [drive your own visuals](playback.md).

[Support](mailto:spyridwn.pd@gmail.com) · Include the engine and plugin versions, the clip names and the first unexpected change.
