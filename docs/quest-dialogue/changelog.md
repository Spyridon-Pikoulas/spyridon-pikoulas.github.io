---
layout: guide
title: "Changelog · Quest & Dialogue System"
nav: Changelog
order: 10
permalink: /docs/quest-dialogue/changelog/
description: "Each version of Quest & Dialogue System, newest first: its date, engines, what changed and what to do on updating."
---

# Changelog

Each version, newest first. [Install](install.md#update-it) says how to update.

## 2.5.1

- Linux is no longer supported. The plugin runs on Windows and Mac.
- Features and content are the same as in 2.5.0. Existing projects and saves need no changes.

## 2.5

- [Delivery objectives](how-to.md#deliver-two-apples) follow what the player carries and ask your bag to take the requested amount at hand-in. Existing pickup objectives still count events.
- [Export Actor Sheets](graph.md#prepare-a-recording-session) writes one CSV per speaker from the applied scripts. Existing scripts, save files and audio links need no conversion.
- Selecting a graph node now brings its line into view even when it’s far down the script.

## 2.4

- The [Test tab](graph.md#test-a-conversation) lets you follow a player across conversations,
  inspect quest progress, tags and values, and try a timed reply without waiting.
- **Back** rewinds one action. **Replay** repeats your inputs and stops if a line or menu
  changed. **Reset** starts with a fresh player.
- Dialogue assets open with **Script** beside **Test**. Switch to **Graph** and **Details**
  to edit a node.

## 2.3

Unreal Engine 5.6, 5.7 and 5.8.

- Quest changes you request from an event handler now run after the current change. For a quest chain, check the next quest in its own start event.
- The first timed quest now starts its countdown even when no other quests are active. Newly recorded history follows objective IDs after reordering. Older history still uses positions.
- Graph links match labels regardless of case. Reimport scripts to check for duplicate speaker IDs, out-of-range integers and fractional event counts.
- The default quest log now reads **Quest journal**. It separates abandoned quests from failed ones. Bind the optional `StateText` field in a custom log to show the selected quest’s state and tracking.
- The village camera gives speakers more room above the dialogue box. Sela reminds you who to visit. Finishing the gate challenge no longer leads to a line about Sela on the wrong path.
- For solo players and hosts, <kbd>F5</kbd> saves your position and pouch with your quests. Restarting keeps that save. Guest checkpoints last until restart or disconnect. This extra data belongs to the demo. In your own game, save your character and inventory alongside **QD Save Data**.

## 2.2 (November 2026)

Unreal Engine 5.6, 5.7 and 5.8, on Windows, Mac and Linux.

- [The talk camera](how-to.md#stage-a-talk): a talk is framed by a camera of its own, the two
  side by side at the start, whoever speaks close up, over the player's shoulder for choices, with
  bars above and below and a soft light on the face it frames. A script picks a shot with `do cam`
  (`close`, `two`, `over`, `wide`, or a camera you placed), and plays a Level Sequence with
  `do play`, the talk waiting for its end. The speakers turn to whoever speaks and move a hand with
  their lines.
- [Several speakers in one talk](how-to.md#several-speakers-in-one-talk): a Speaker Component's
  **Speaker Id** casts it in any talk near it whose script has lines under that id, so Pip chimes
  in when you talk to Mira. A speaker with no **Dialogue** or **Talk Event Tag** only joins
  others' talks: the talk key passes it by, and its glint stays hidden.
- Gestures for a script: `do anim Speaker Nod` plays **Nod**, **Shake**, **Wave**, **Shrug**,
  **Point**, **Bow** or **Think**, a montage by path, or one of the speaker's own **Animations**
  by name.
- [Values](how-to.md#count-things-in-dialogue): numbers a player holds for scripts, such as trust
  or batches brewed: `do set Trust + 1`, `if Trust >= 3`, and `{Trust}` in a line. `{Player}` is
  the player's name, and your game can give lines values of its own through **QD Value Source**.
  Values replicate to their player and save with the quests.
- The dialogue box: lines type out with a babble at each speaker's **Voice Pitch**, Continue
  showing the rest at once; `<b>`, `<i>` and `<hi>` in a line; the speaker's **Portrait** beside
  the line; the keys for what can be done; **Auto Advance** for lines that go on by themselves.
- [Timed](how-to.md#put-a-clock-on-it) choices and quests: `do timer 10` gives the next menu ten
  seconds, then takes its `{timeout}` option; a stage's **Time Limit** sends the quest where **Time
  Up** says, and an objective's fails it. The tracker and log show the time left.
- Notices across the top of the screen as a quest starts, moves on, completes or fails, with
  sounds, and sounds for a choice taken. Each is a setting, and the plugin's own six are in its
  `Sounds` folder.
- [Any number of quests tracked](concepts.md#the-quest-component) at once: a quest's page in the
  log says **Track** or **Untrack**, by mouse, keys or gamepad, and the tracker stacks each tracked
  quest's objectives, showing four and how many more past five. Starting a quest tracks it, as
  before; ending it untracks it. The Quest Component has **Set Tracked**, **Is Tracked**, **Get
  Tracked Quests** and **On Tracked Changed**, and scripts `do untrack Quest`.
- The quest log, laid out anew: quests listed by state, newest first, the tracked ones first and
  marked; Completed and Failed fold once they hold more than five, showing their counts, and the
  list makes widgets only for the rows in sight, so hundreds of quests scroll as fast as a few. Each
  quest's page has its **Picture**, title, **Category** and **Chapter**, description and stage text,
  then its objectives in the order they came, each with a mark. It blurs the game behind it. The
  tracker fades out while the talk camera frames a talk.
- The log shows an optional objective left open as failed, a red cross, once its quest fails or is
  abandoned, no longer as if it were still open; one let go on the way to a completed quest gets a
  quiet dash.
- The demo has Mira's apprentice Pip, portraits for its four people, a picture for each quest,
  a timed answer at Bram's gate and a count of Mira's remedies.

Quests, dialogues and saves from 2.1 load as they are. On updating, talks get the talk camera,
typing, notices and sounds: untick **Talk Camera** and **Notices**, set **Type Speed** to 0, and
clear the sounds in **Project Settings > Plugins > Quest & Dialogue** for 2.1's plain box. **Find
Nearest Speaker** now passes by a Speaker Component with no Dialogue or Talk Event Tag: if your code
sets the Dialogue only as the talk starts, set it before.
**QD Save Data**'s **Version** is now 2, with the player's **Values**, each quest's time left and
**Tracked Quests**; a save game of yours that copies it field by field must copy those too.
**Track Quest** now tracks a quest beside the others rather than in their place, and **Get Tracked
Quest** and **On Tracked Quest Changed** follow the latest tracked. When a tracked quest ends, no
other quest is tracked in its place.

## 2.1 (November 2026)

Unreal Engine 5.6, 5.7 and 5.8, on Windows, Mac and Linux.

- [Branching quests](concepts.md#branches): an objective's **Then** makes it a path out of its
  stage, to a stage of its choosing, **Complete** or **Fail**; a stage's **Then** says where the
  quest goes once the stage is done, so an ending can sit in the middle of the list. When a path
  is taken, the stage's other open objectives are **Skipped**, not failed; once every path out of a
  choice has failed, the quest fails. **Advance Quest** and `do advance` follow the stage's Then.
- Each stage has an **Id**. The Quest Component has **Go To Stage**, **Get Stage Id** and **Has
  Reached Stage**; scripts have `do goto Quest Stage` and the condition `Quest reached Stage`.
- [A quest's graph](graph.md#a-quests-graph) lays its stages out by their paths, and edits them:
  drag a stage's pin to a stage or an end to set where it goes, <kbd>Delete</kbd> a wire to set it
  back to **Next**. In Play, it lights the path the player took and rings where they are.
- The quest log shows the stages a quest has passed under the one it is at, and an ended quest's
  whole way, each objective as it was left: Skipped ones, and optional ones left undone, greyed
  with a dash. **Get Journal** gives the same for your own UI.
- The default widgets draw their marks (dot, tick, cross, dash) instead of taking them from the
  font, which drew the tick as √, and their panels are near opaque, so the world doesn't show
  through the text. The tracker steps aside while the quest log is open. `StateText` now holds
  only the state's name; its mark is drawn into a panel named `StateMark`, which your own log
  layout can add.
- Saving a quest checks its paths too: a stage without an Id or with one used twice, a Then to a
  stage that isn't there, a stage nothing goes to, and stages that go round with no way out.
- A [glint](how-to.md#show-what-the-player-can-talk-to) hides on whoever the player is talking
  to, and comes back when the talk ends.
- In the demo, Sela's Secret splits: keep her secret and show her token to Mira, or tell Bram at
  the gate. Each is an ending of its own; telling no longer fails the quest.

Quests and saves from 2.0 load as they are. Stages without an Id are named `Stage1`, `Stage2` and
so on, in order, as the quest loads. A 2.0 save is read as the quests were then, in a line: its
stage is found by position, and its path is every stage up to that one. Saves made from 2.1 find
stages and objectives by Id, so reordering them is safe. In a quest that players have 2.0 saves
of, add new stages after the existing ones, not before them. An objective's state now has a fifth
value, **Skipped**: a Blueprint **Switch** on it, or a UI of yours that colours objectives by
state, needs a case for it. A save game of yours that copies **QD Save Data** field by field
rather than whole must copy its new **Version**, and each quest record's **Stage Id**, **Path**,
**Objective Ids** and **Past**.

## 2.0 (November 2026)

Unreal Engine 5.6, 5.7 and 5.8, on Windows, Mac and Linux.

- [The graph](graph.md): a dialogue asset opens as a graph of its statements, with its script's
  text and the selected node's fields beside it. Editing, wiring, adding, labelling and deleting
  nodes writes the `.qds` file line by line and compiles it; the rest of the file stays as written.
  The text can be edited there too.
- A quest asset opens as a graph of what it needs, its stages and its ends, with the dialogue lines
  that start, advance, complete, fail or report to it.
- The demo's scripts ship in `Content/Demo/Dialogue`, beside their dialogue assets.
- In the demo, glowcaps picked before Mira's quest is taken count once it is; the controls card
  holds the general keys, and a conversation's keys show under its box.

Nothing to change on updating: scripts, dialogue assets and quests load as they are. A dialogue
opens with its nodes laid out for it; where you move them is saved in the asset.

## 1.1 (November 2026)

Unreal Engine 5.6, 5.7 and 5.8, on Windows, Mac and Linux.

- The [glint](how-to.md#show-what-the-player-can-talk-to), a sparkle on what the player can talk
  to or pick up: the **QD Glint** component, the **Glints** settings, **Set Glints Shown** and
  `Quest.Glints`. The demo's people and mushrooms carry one.
- [Gestures](how-to.md#show-a-hand-over-or-play-your-own-animations): `do give` and `do take` in a
  script hand something over, the speaker's hand meeting the player's; the **Gesture Component**
  plays your montages for them, or the plugin's own poses, and **Reach** for a pickup. The demo's
  player walks up to each glowcap and picks it.

Nothing to change on updating: glints show only on what you give a QD Glint, and gestures play
only where a script says `do give` or `do take`, or your Blueprint plays one.

## 1.0 (November 2026)

Unreal Engine 5.6, 5.7 and 5.8, on Windows, Mac and Linux. The first release:

- quests as data assets, with stages, objectives, requirements, five states, tracking and checks on
  save;
- progress by gameplay tags, from **Report Quest Event**, the Quest Trigger, talking and scripts;
- dialogue as `.qds` text scripts, with choices, conditions, actions, events, voice and
  localisation;
- a dialogue box, quest log and tracker, each replaceable by your own Widget Blueprint;
- replication to each player's own machine, and save into your save game or a slot;
- the Gameplay Debugger's **Quests** category and the `Quest.*` console commands;
- the demo village.
