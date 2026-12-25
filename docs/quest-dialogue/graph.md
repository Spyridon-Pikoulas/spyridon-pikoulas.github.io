---
layout: guide
title: "Testing and graphs · Quest & Dialogue System"
nav: Testing and graphs
order: 7
permalink: /docs/quest-dialogue/graph/
description: "Test a choice across conversations, replay an edited script, connect dialogue nodes and inspect the path a player took through a quest."
---

# Testing and graphs

Double-click a Dialogue asset. The default layout shows **Script** beside **Test**.
Choose **Graph** to see how the lines connect and **Details** to edit a selected node.

## Test a conversation

Will Mira recognise Sela’s token? Try both endings of the village quest in the dialogue
editor. **Test** uses a temporary player, so you can try a choice without starting Play or
changing your saved game.

1. In the Content Browser, [show plugin content](install.md#enable-it-in-your-project).
   Open **Plugins > Quest & Dialogue System > Demo > Dialogue** and double-click **Sela**.
2. In **Test**, click **Continue**. Choose “Of course.” Under **Quest progress**,
   *Sela’s Secret* starts at `Hear`.
3. Pick a reply below. In the same panel, under **Start another conversation with this player**,
   click the next speaker. Opening a separate Dialogue editor gives you a different player.

| Your reply | Next speaker | Sela’s last line |
|---|---|---|
| Your secret's safe with me. | **Mira** (`Kept`) | “Still keeping it? Good.” |
| The bailiff should hear about this. | **Bram** (`Told`) | “I've nothing more to say to you.” |

Click **Continue** past the greeting. Mira recognises the token or Bram mentions the tax chest.
The quest still reads **Active**. Click **Continue** again. The card now reads **Completed**,
even as Pip asks about glowcaps or Bram talks about the gate.

{% include figure.html src="test.png" alt="Mira recognises Sela’s road token. Sela’s Secret is still Active on the Kept path." caption="Mira has seen the token. Click **Continue** to complete the objective." %}

Click **Sela**, then **Continue** to see her verdict. **Reset** starts you back at Sela with
a fresh player. Try the other reply.

### Change the order of the replies

Copy `Content/Demo/Dialogue/Sela.qds` from the plugin to a writable folder outside it.
Name the copy `ReplaySela.qds` and drag it into your project’s Content Browser.
**Apply** writes to that file.

1. Open **ReplaySela** and click **Continue**. Choose “Of course.” Then promise to keep the secret.
2. In **Script**, swap the two complete lines ending in `-> keep` and `-> tell`.
   Leave each reply attached to its destination. Click **Apply**, then **Replay**.
3. Replay stops at the changed menu. The quest is back at `Hear`. Choose the new first reply
   and check that the path ends in `Told`. **Back** undoes that choice.

{% include figure.html src="replay.png" size="wide" alt="The edited script puts the bailiff first. Replay has stopped with the new options visible and the quest at Hear." caption="The first reply now tells the bailiff. **Replay** lets you choose again." %}

For a dialogue in another folder, use the asset picker below the speaker buttons.
Timed replies wait for your input. At Bram’s gate challenge, click
**Simulate timeout after 12 seconds** to see what happens if the player stays silent.
Use **Play** to check game callbacks, audio, real-time objectives and multiplayer.

## Try one edit

Graph edits write to the original `.qds` file. Keep it writable and under source control
alongside the asset.

1. Open the `Mira` dialogue from the [quickstart](quickstart.md). Select **Graph**, type
   `Any luck` in **Find** and press **Enter**.
2. Select the node. Change **Text** in **Details**. In **Script**, check the line under `== waiting`.
3. Save, press **Play**, accept the quest and speak to Mira before crossing the trigger.
   She should use the revised line only while the quest is active.

{% include figure.html src="graph.png" size="wide" alt="Mira’s graph checks whether Ring is completed or active before offering the quest. The active branch leads to “Any luck by the well?”" caption="Follow the wires from Mira’s opening checks to each possible greeting." %}

## Read the graph

| Node | Its line in the script | Wires out |
|---|---|---|
| **Line**, in its speaker's colour | `Mira: Ah, a visitor.` | to the next statement, or to every option of the menu after it |
| **Option** | `* Glowcaps? I can fetch some. -> ask` | to its label's statement, or on after its menu |
| **If** | `if Mushrooms is active -> waiting` | **Then** to the label, **Else** on |
| **Do** | `do start Mushrooms` | to the next statement |
| **Jump** | `-> more` | to the label |
| **End** | `end` | nowhere |

A label shows on the node it heads (`== ask`), and a `#` comment above a statement as the node's
comment bubble. A line with a mistake carries the compiler's message; the **Script** pane lists
them all under the text, and clicking one selects its node.

**Double-click** a node with a target to go to it; on a `do` node that acts on a quest, it opens the
quest. Type in **Find** at the top to find a line, label or option; **Enter** goes to the next.

## Edit it

- **Change a line**: select its node and edit **Speaker**, **Text**, **Voice**, **Conditions**,
  **Target** or **Action** in **Details**. Only that line of the script changes.
- **Wire it**: drag from an output pin to a node's input. An option, an `if` and a jump change their
  `-> label`; a line or a `do` gets a `-> label` after it, unless the target already comes next.
  A target without a label gets one, named for it; rename it in **Label**.
- **Unwire an option**: right-click its pin and **Break Link**. The option then goes on after its
  menu.
- **Add a node**: right-click the graph, or drag from a pin into space, and pick **Line**, **Option**,
  **If**, **Do**, **Jump** or **End**. From a pin, the statement is written after that one, or as a
  new labelled block at the end of the script.
- **Label or comment a node**: its **Label** and **Comment** in **Details**.
- **Delete**: select nodes and press **Delete**; their lines go.
- **Undo** with <kbd>Ctrl</kbd>+<kbd>Z</kbd>, as everywhere in the editor: the file goes back too.

Each edit writes the file and compiles the asset at once. Moving nodes changes only the asset;
save it to keep where they sit.

> [!NOTE]
> If the `.qds` file changed outside the editor since it was read, the editor loads it as it is
> now and drops the edit, with a note: make the edit again. A file that is read-only (checked in,
> in some source control) can't be written: check it out first.

## Edit the text

Select a graph node to scroll **Script** to its line. The selected line is blue and
edited lines are gold. Rewriting the selected line can return the view to the top
when you click **Apply**. In a long script, click an empty part of the graph to
clear the selection before applying your edits.

Type in the pane and choose **Apply** to write the file, compile the script
and redraw the graph. **Revert** discards your draft. While a draft is open, **Test** pauses and the graph and
**Details** stay read-only. Apply or revert the draft before closing the dialogue editor.
A dialogue created without a `.qds` file keeps its text in the asset.

If you edit the file in another program, use **Reimport** on the asset to refresh the graph.
An open draft survives the reload. Applying it now asks you to confirm before replacing
the newer source.

## Prepare a recording session

Open **Plugins > Quest & Dialogue System > Demo > Dialogue** in the Content Browser.
Select **Bram**, **Mira** and **Sela**. Right-click
and choose **Export Actor Sheets (CSV)**. Select **Open actor sheets** in
the notification to find four CSVs. The demo has 32 spoken lines, four
speakers and two lines to review. Pip speaks in Mira’s conversation and
gets a sheet of his own. Player choices stay out of the recording sheets.

{% include figure.html src="actor-sheets.png" alt="The export notification shows the Open actor sheets link under Applied scripts only." caption="Both lines to review are in Actor_Pip.csv." %}

The export uses each Dialogue asset’s last applied script. If you see
**Drafts skipped**, your edits are still open. Click **Apply**, then export
again. Reimport files you edited outside Unreal first. Each export gets
its own folder under `Saved/ActorSheets`.

1. **Check the cast.** The same speaker ID across all selected dialogues
   goes into one file. Capitalization makes no difference. For two
   characters named “Ferry Keeper”, use IDs like `North` and `South`.
2. **Read the direction column.** Pip says “That's batch {Remedies} from
   your glowcaps!” The number changes in play. Decide what to record
   before sending that line to the actor. **Review** counts lines with braces.
3. **Find a line again.** Use **Dialogue asset** and **Line** in the
   exported revision. **Label** shows the nearest preceding `==` label.
   Sela’s “Fair enough. Safe roads.” on line 14 is an alternate reply
   with a blank label because the first label comes later. Check any
   revised lines against your recordings. Exporting leaves scripts and
   audio assignments alone.
4. **Send just the actor’s sheet.** Review **Source script**, **Voice path**
   and **Dialogue asset** first. They can reveal your project layout.
   Scripts outside the project appear by filename only.

In Excel use **Data → From Text/CSV**. Choose **UTF-8**, a **comma**
delimiter and no automatic type detection. Check for nine columns in
the preview. The exporter adds an apostrophe to protect some cells from
being read as formulas. For example, read `'-3` as “minus three”. Keep
apostrophes that belong to the script.

## A quest's graph

Double-click a quest asset and it opens as a graph beside its **Details**: what it needs to start,
each stage with its objectives, **Completed**, and **Failed or abandoned**. The stages stand in
columns by how many steps they are from the first, the stages of different
[paths](concepts.md#branches) one above another, and the two ends after the last column. Under
them sits every dialogue line that acts on the quest, wired to the stage it reaches: `do start` to
the first, `do goto` to its stage, `do complete` to **Completed**, `do report` to the stages whose
objectives reference that tag.

When converting a pickup to a [delivery](how-to.md#deliver-two-apples), clear its old
**Event Tag** and replace any `do complete Quest Objective` for it with a server hand-in.
The graph shows script references by tag and Id even when a delivery ignores those commands.

{% include figure.html src="graph-quest.png" alt="Sela's Secret as a graph: Hear, whose two objectives wire to the Kept and Told stages, each wired on to Completed, and under them the lines of Sela, Bram and Mira that start and move it." caption="The demo's Sela's Secret: one choice, two paths, two endings." %}

A stage node has a pin for each objective, and a **done** pin for where the quest goes once the
stage's required objectives are done. A choice, a stage whose required objectives are all paths,
has no done pin: only its paths leave it.

| Wire | From | Is |
|---|---|---|
| white | **done** | the stage's **Then**; by default, to the following stage, or **Completed** after the last |
| white | an objective | the objective's **Then**: finishing it takes the quest there |
| red | any pin, to **Failed** | a Then of **Fail** |
| faint red | a required objective, to **Failed** | no Then: failing the objective fails the quest |

An optional objective that is no path has a pin with no wire.

### Edit where it goes

- **Set it**: drag from a stage's pin to a stage, **Completed** or **Failed**. Dragged from an
  objective's pin, it makes the objective a path.
- **Reset it**: point at the wire, so it lights, and press <kbd>Delete</kbd>; or <kbd>Alt</kbd>-click
  it, or right-click the pin and pick **Break Link**. The
  Then goes back to **Next**: a done pin wires to the following stage again, and an objective is no
  path any more. Breaking the links into a stage resets every Then that goes there.
- **Undo** with <kbd>Ctrl</kbd>+<kbd>Z</kbd>; each change is one step.

Each change is written into the quest at once, and **Details** follows; save the quest to keep it.
The rest of the quest, its text, objectives and Ids, is edited in **Details**, and the graph
follows. Double-click a dialogue line's node to open that dialogue at it.

### Watch it in Play

While you play in the editor, an open quest graph follows the first player's copy of the quest:
the path it took is lit, and the stage it is at, or the end it reached, is ringed.
