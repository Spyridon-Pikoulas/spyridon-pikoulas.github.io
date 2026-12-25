---
layout: guide
title: "Troubleshooting · Quest & Dialogue System"
nav: Troubleshooting
order: 9
permalink: /docs/quest-dialogue/troubleshooting/
description: "Fixes for the usual problems with Quest & Dialogue System, from E doing nothing to loading and multiplayer, and answers to the usual questions."
---

# Troubleshooting

Each problem as you'd notice it, its usual causes, and the fix. Start a check with the Gameplay
Debugger (<kbd>'</kbd> in Play): its **Quests** category shows what the player's quests and tags
really are.

## The Test tab stops or forgets a choice

- **Controls are dimmed.** Apply or revert any script draft in the conversations you’re testing.
- **A reply changed.** Replay pauses at the changed menu. Choose the reply again.
- **The next speaker ignores the choice.** Switch conversations inside the [same Test tab](graph.md#test-a-conversation). Each open dialogue editor has its own temporary player.

## E does nothing near an NPC

- **The NPC has no dialogue.** Its Speaker Component's **Dialogue** is empty.
- **A nearer Speaker has no dialogue.** The talk key goes to the nearest Speaker, with a Dialogue
  or not: set one, or remove the component.
- **You're too far.** The talk key reaches the nearest Speaker within **Talk Radius** (300 cm) of
  the pawn. Raise it in **Project Settings > Plugins > Quest & Dialogue**.
- **Your own input takes E first.** A mapping context of yours with a higher priority than the
  plugin's (1) and <kbd>E</kbd> mapped consumes the key. Raise **Input Context Priority**, or map
  the plugin's `IA_Talk` in your own context and clear **Input Context**.
- **The player isn't on Enhanced Input.** See the note in [Install](install.md#enable-it-in-your-project).
- **Talk Action is cleared** in the settings. Then only your own call to **Talk** or **Talk To
  Nearest** starts dialogue.

## The quest doesn't progress

Type `Quest.List` in the console (<kbd>&#96;</kbd>) and compare:

- **A delivery stays at 2/2.** This means the player has enough. Use [Hand In Objective](how-to.md#deliver-two-apples)
  on the server with the objective Id. If the count is stale, check the bag instance and call **Refresh Deliveries**.
- **The tag differs.** The report's tag must be the objective's **Event Tag** or a tag under it:
  `Kill.Wolf` counts for `Kill`, not the other way round.
- **The quest isn't active**, or the objective is in a later stage. Reports only count towards
  active quests' current stage. A refused Start is logged at Verbose only (see
  [Debugging](reference.md#debugging)).
- **The trigger never fires.** Its box overlaps actors whose collision object type is **Pawn**,
  so the pawn's capsule must be one, with **Generate Overlap Events** on (both are, on the
  template characters). The pawn must be one a player controls.
- **The call is on a client with Accept Client Requests off.** Then only the server's calls
  count. Report on the server.
- **No Quest Component is found.** **Get Quest Component** with an AI or an actor that isn't the
  player's returns nothing. Pass the player's pawn, controller or PlayerState.
- **Another path was taken.** As an objective with a **Then** completes, the quest leaves its
  stage, and the stage's other open objectives are Skipped: reports no longer count for them.
  The quest log shows them greyed, and the quest's [graph](graph.md#watch-it-in-play) lights the
  path taken while you play.

## The script doesn't import, or the asset doesn't change

- **The Message Log** (**Window > Message Log**, under **Asset Tools**) names the line of each
  mistake: an unknown label, quest, objective, stage or tag, a label written twice, a voice path
  with no sound. A script with mistakes still imports; fix the line and reimport.
- **The tag doesn't exist yet.** Add it in **Project Settings > GameplayTags** before importing
  a script that uses it.
- **Changes to the file don't show.** Right-click the asset and pick **Reimport**.
- **A quest, a stage's Id or a tag was renamed since the import.** A dialogue asset keeps its last import's
  messages, so **Validate Assets** doesn't catch it. Change the name in the script, then
  reimport it.

## The NPC says a line from the other branch

A label marks a destination. Reaching it during normal playback continues into the next line.
End each independent reply with `end` or jump to a shared ending. Open the dialogue graph and
follow the outgoing wire from the last line of the reply. If it reaches the other branch,
check the [labels and jumps](script.md#labels-and-jumps) in the source file.

## The cursor stays, or the game ignores input, after dialogue

The plugin switches to UI input while dialogue or the quest log is open and to Game Only input
after. If your game plays in Game And UI, for a cursor or a menu, set **Input Mode After Dialogue**
in the settings to **Game And UI**, or to **Previous** to get back whatever the player had. A game
that sets input modes itself can fight it: untick **Manage Input Mode**, and handle **On Dialogue
Started** and **On Dialogue Ended** on the Dialogue Subsystem yourself.

## The talk doesn't look as it should

- **The camera aims at the chest or above the head.** The shots aim at a `head` bone; a skeleton
  without one is framed at the pawn's eye height. Name the head bone `head`, or frame your own
  shots with placed cameras and `do cam`.
- **The camera doesn't move.** **Talk Camera** is off in the settings, or your game sets the view
  target itself during the talk.
- **Someone doesn't say their lines.** Their Speaker Component's **Speaker Id** must match the id
  before the colon in the script, and they must stand within **Cast Radius** of the one talked to;
  otherwise the one talked to says them.
- **`do cam` or `do play` with a name does nothing.** In a packaged game, a placed camera or Level
  Sequence Actor is found by a tag in its **Actor Tags**, not by the name the Outliner shows. The
  Output Log says what wasn't found.
- **A speaker keeps turning back.** Your own code turns them every frame; skip it while their
  Speaker Component's **Is In Talk** is true, or untick their **Turn In Talk**.

## No tracker on screen

- **Show Tracker** is off in the settings.
- **No quest is tracked.** A quest starting is tracked if its **Track on Start** is ticked or no
  quest is tracked. Otherwise call **Set Tracked** on it while it is active, or press **Track** in
  the quest log.
- **Your HUD covers it.** The tracker sits at the top right; a full-screen widget of yours above
  it hides it.
- **A talk is on.** The tracker fades out while the talk camera frames a talk, and back after.

## Loading doesn't bring quests back

- **It ran on a client.** **Load Save Data** works on the server only, and **Load Quests From
  Slot** returns false on a client.
- **The quest assets were renamed or moved** since the save. Quests are saved by path: once
  players have saves, keep their names and folders.
- **A quest loads at the wrong stage.** A save from before 2.1 finds its stage by position, so a
  stage inserted before it moves it; a later save finds it by Id, so a renamed Id loses it. See
  [Save](reference.md#save).

## Multiplayer

- **A change shows late on the client.** A client's change goes to the server and comes back with
  replication, a round trip later. Read the result in **On Quests Changed**, not right after the
  call.
- **Quests are lost on map travel.** A new PlayerState starts with an empty Quest Component. Save
  before the travel and load after, or, with seamless travel, carry them over in your
  PlayerState's **Copy Properties** event: **Get Save Data** from this one, **Load Save Data**
  into the new one.
- **A `do event` changes the world only for one player.** Dialogue runs on the player's machine;
  make the change through a server call of yours.

## The Gameplay Debugger or console key doesn't open

On keyboards other than US English, <kbd>'</kbd> and <kbd>&#96;</kbd> may be other keys. Set them
under **Project Settings > Engine > Gameplay Debugger > Activation Key** and **Project Settings >
Engine > Input > Console Keys**.

## FAQ

**Do I need C++?** No: every node is in Blueprint ([how-tos](how-to.md)).

**Can several quests run at once?** Yes, any number, and any number tracked: the tracker shows the
tracked ones, the quest log all.

**Can a quest be failed, abandoned or repeated?** Yes ([fail](how-to.md#fail-a-quest),
[repeat](how-to.md#make-a-quest-repeatable)).

**Can a quest branch?** Yes: a choice can lead to different stages and endings
([how](how-to.md#a-choice-with-two-endings)).

**Does it work in multiplayer?** Yes: the server owns each player's quests
([how](how-to.md#make-it-work-in-co-op)).

**Can I keep my own save system?** Yes ([how](how-to.md#save-quests-with-your-own-save-game)).

**Can I use my own dialogue box and quest log?** Yes ([how](how-to.md#give-the-ui-your-own-look)).

**Can the text be translated?** Yes ([how](how-to.md#translate-the-dialogue)).

**Is there a node graph for dialogue?** Yes. Open a Dialogue asset and select
[Graph](graph.md#try-one-edit). Editing a node updates the [script](script.md).

**Can a talk use my own cameras and cutscenes?** Yes: `do cam` cuts to a camera you placed, and
`do play` plays a Level Sequence, the talk waiting for its end ([how](how-to.md#stage-a-talk)).

**Can several characters speak in one conversation?** Yes
([how](how-to.md#several-speakers-in-one-talk)).

**Can I turn off the talk camera, the typing or the sounds?** Yes, each in **Project Settings >
Plugins > Quest & Dialogue** ([settings](reference.md#settings)).

**Can a choice or a quest be timed?** Yes ([how](how-to.md#put-a-clock-on-it)).

**Does a voice line get cut off?** No: a voiced line waits for its sound, unless the player skips
it.

## Still stuck

Ask in the listing's comments on Fab, or email
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com) with your engine version, what you did and
what the Output Log says.
