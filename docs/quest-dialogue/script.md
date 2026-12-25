---
layout: guide
title: "Dialogue scripts · Quest & Dialogue System"
nav: Dialogue scripts
order: 6
permalink: /docs/quest-dialogue/script-format/
description: "The .qds dialogue script format of Quest & Dialogue System: speakers, lines, choices, labels, conditions, values and actions."
---

# Dialogue scripts

Write a conversation in a plain-text `.qds` file and drag it into the Content Browser.
After an external edit, right-click the asset and select **Reimport**. The [graph editor](graph.md)
writes changes directly to the same file.

The [quickstart](quickstart.md#3-write-the-dialogue) has a complete script for the Ring quest.
The example below illustrates the syntax. It assumes your project defines the `Gate` quest,
`Pass.Captain` tag and voice asset, and handles the `OpenGate` event.

A script runs from its first line down, one statement per line. A line that starts with `#` is a
comment; a `#` later in a line is part of it. Indentation and blank lines don't matter. The
keywords (`speaker`, `if`, `do` and its actions, `end`, `has`, `can start`, `is`, `reached`,
`and`, `not`, `timeout`) are lower case; quest names, states and stage Ids can be in any case.

```text
# Bram, the gatekeeper
speaker Bram: Bram the Gatekeeper

if Gate is completed -> open
Bram: Halt. Nobody passes without the captain's word.
* {has Pass.Captain} I have it here. -> pass
* {can start Gate} Can I help? -> help
* Goodbye.
Bram: Move along, then.
end

== help
do start Gate
Bram: Clear the wolves from the road and I'll think about it. | voice=/Game/Voice/Bram_Wolves
end

== pass
do complete Gate
do event OpenGate
== open
Bram: Go on through.
```

## Lines

```text
Speaker: What they say.
Speaker: What they say. | voice=/Game/Voice/Line_01
```

- The speaker is an id: letters, digits and `_`, not starting with a digit. It shows as the id
  with `_` turned into spaces unless a `speaker` statement names it.
- `| voice=` plays a sound asset with the line. The line moves on when the sound ends, unless
  options follow it; the player can skip it.
- A line waits for the player to continue, with the [dialogue box's keys](reference.md#ui). It
  types out first, at the settings' **Type Speed**; continuing shows the rest at once.
- `{Name}` shows a [value](#values) or one your game gives, and `{Player}` the player's name:
  `Pip: That's batch {Remedies}!`
- `<b>bold</>`, `<i>italic</>` and `<hi>picked out</>` style part of a line.

```text
speaker Bram: Bram the Gatekeeper
```

- `speaker` gives an id the name shown for it: `speaker Bram: Bram the Gatekeeper` shows Bram's
  lines under "Bram the Gatekeeper". Put it anywhere; it holds for the whole script.
- A speaker near the one talked to whose Speaker Component has that **Speaker Id** says the id's
  lines, [in the same talk](how-to.md#several-speakers-in-one-talk); `Player` is the player's own
  character. Lines under an id nobody near has are said by the one talked to.

## Options

```text
* Text of the option -> label
* {condition} Text shown only if the condition holds -> label
* Text of an option that carries on after the menu
```

- Options in a row make one menu, shown with the line directly before them. With a `do` or an
  `if` in between, the menu shows on its own, with no speaker or text. The player picks one with
  the mouse, a gamepad, or the number keys 1 to 9.
- An option with `-> label` goes to the label. One without goes on to the first statement after
  the menu.
- An option whose condition fails isn't shown. If no option shows, the menu is skipped.
- After `do timer 10`, the next menu waits ten seconds, then takes its `{timeout}` option, which
  isn't shown, or its last option without one:

```text
do timer 10
* Moonlight. -> open
* {timeout} Say nothing. -> slow
```

## Labels and jumps

```text
== label
-> label
-> end
end
```

- `== label` names the place where the next statement starts. Labels are letters, digits and `_`,
  not starting with a digit, and not `end`.
- Labels are case-insensitive. A jump to `Next` reaches `== next`. Define each label only once.
- `-> label` goes there. `-> end` and `end` end the conversation.
- Without a jump, a script runs into the next label's statements, the way `pass` runs into `open`
  above. It ends at the end of the file.
- A Speaker component or **Start Dialogue** can start a script at a label instead of the top.

## Conditions

```text
if condition -> label
```

`if` jumps when the condition holds and goes on to the next statement when it doesn't. The same
conditions work in `{ }` on an option.

| Condition | Holds when |
|---|---|
| `has Tag` | the player holds the gameplay tag, or a tag under it |
| `can start Quest` | the quest can start: not active, not done unless repeatable, its requirements met |
| `Quest is active` | the quest is in that state: `inactive`, `active`, `completed`, `failed` or `abandoned` |
| `Quest reached Stage` | the quest has been at the stage, by its Id, since it last started: on the path it took, where it is, or where it ended |
| `Trust >= 3` | the [value](#values) compares so with the number: `==`, `!=`, `<`, `<=`, `>` or `>=` |

Join conditions with `and`, and put `not` in front of one to turn it around:

```text
if Gate is completed and not has Pass.Used -> again
```

There is no `or`: write two `if` lines to the same label.

`reached` tells a quest's [paths](concepts.md#branches) apart, before and after it ends:

```text
if Secret reached Kept -> kept
if Secret reached Told and Secret is active -> sela
```

On a client, conditions read the player's quests as replicated, so a change made just before (a
`do` above, or the Talk Event Tag reported as talking starts) shows a round trip later. An `if`
right after a `do` still sees the old state there: jump on what the script just did instead.

## Actions

`do` changes the player's quests and values, stages the talk, or tells your Blueprints
something.

| Action | Does |
|---|---|
| `do start Quest` | starts the quest if it can start |
| `do restart Quest` | starts it again from its first stage, whatever its state |
| `do complete Quest` | completes it, if it is active |
| `do complete Quest Objective` | completes one current objective unless it is a [delivery](how-to.md#deliver-two-apples) |
| `do fail Quest` | fails it, if it is active |
| `do fail Quest Objective` | fails one objective; a required one fails the quest |
| `do abandon Quest` | abandons it, if it is active and its **Can Abandon** is ticked |
| `do advance Quest` | follows the stage’s **Then** unless a required delivery is still open |
| `do goto Quest Stage` | moves it to the stage, by its Id, if it is active; its current stage's open objectives are Skipped |
| `do track Quest` | tracks it, if it is active |
| `do untrack Quest` | untracks it |
| `do report Tag` | reports a quest event, as **Report Quest Event** does |
| `do report Tag 3` | the same, counting 3 towards the objective's **Count** |
| `do add Tag` | gives the player the gameplay tag |
| `do remove Tag` | takes it away |
| `do event Name` | fires **On Dialogue Event** with `Name`, on the speaker's Speaker component and on the player's dialogue subsystem |
| `do give` | the speaker hands the player something: both reach out, its hand to the player's ([gestures](how-to.md#show-a-hand-over-or-play-your-own-animations)) |
| `do take` | the player hands the speaker something |
| `do set Value 5` | sets the [value](#values) |
| `do set Value + 1` | adds to it; `- 1` takes away |
| `do cam close` | frames the next line [close up](how-to.md#stage-a-talk); `two`, `over`, `wide`, or `auto` for the talk's own choice |
| `do cam close Pip` | frames that speaker, by id |
| `do cam GateCam` | cuts to a camera placed in the level, by its tag |
| `do anim Pip Nod` | the speaker plays a gesture (`Nod`, `Shake`, `Wave`, `Shrug`, `Point`, `Bow`, `Think`), a name from its Speaker Component's **Animations**, or a montage by path |
| `do play /Game/Cinematics/LS_Gate` | plays a Level Sequence, or a Level Sequence Actor by its tag; the talk waits for its end |
| `do timer 10` | gives the next menu ten seconds; see [Options](#options) |

`do event` is how a script opens a door, gives an item or plays a sound: bind the event in your
Blueprint and check its name. `do give` and `do take` only show the hand-over; give or take the
item itself with a `do event` beside them.

A path is usually an objective the script completes (`do complete Secret Keep`). `do goto` moves
the quest without one, for a turn the conversation alone decides: `do goto Secret Told`.

## Values

A value is a signed 32-bit integer stored per player. It starts at zero. Use `do set Trust + 1`
to increase it, `if Trust >= 3 -> friend` to test it and `{Trust}` to show it in a line or reply.
Values save and replicate with quests. The [how-to](how-to.md#count-things-in-dialogue) shows
how to supply values from Blueprint.

## Names

- **Quests** are named by their asset's name, such as `Gate` for a quest asset called `Gate`. If
  two quest assets share a name, give the path: `/Game/Quests/Gate`.
- **Stages** are named by their **Id**, such as `Kept`.
- **Tags** are gameplay tags that must exist in **Project Settings > GameplayTags**.

## Errors

Import lists errors by line in the **Message Log**. A file with errors still imports, but its
Dialogue asset fails validation until you fix the source and reimport it.

| If the error concerns | Check |
|---|---|
| A speaker or label | Use a valid ID and declare each speaker and label only once. Each jump needs an existing destination. |
| A quest, stage or tag | Check the asset name, stage ID, objective ID and registered gameplay tags. Use a full asset path for duplicate quest names. |
| Voice, animation or staging | Check that paths point to a sound, montage or Level Sequence as appropriate. Verify the camera shot and speaker IDs. |
| A number | Values must fit in a signed 32-bit integer. Use a positive whole number for an event count and a positive duration for a timer. |
| A statement | Check the action, speaker or condition syntax, the `-> label` after an `if`, matching braces and the text of each line and option. |

The editor also warns about empty scripts and unreachable lines.

## Localisation

All text in a script is localisable. Each line is keyed by its text under the namespace
`QD.<AssetName>`, so editing one line leaves the others' translations alone, and lines with the
same text share one translation. Speaker names are keyed `speaker_<Id>`. Gather it with the
Localization Dashboard: add a gather from packages that covers the folder of your dialogue assets.
