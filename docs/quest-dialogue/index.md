---
layout: guide
title: "Quest & Dialogue System"
guide: "Quest & Dialogue System"
nav: Overview
order: 1
permalink: /docs/quest-dialogue/
description: "The guide to Quest & Dialogue System, an Unreal Engine 5.6 to 5.8 plugin for quests and branching dialogue, usable from Blueprint, replicated and saved."
---

# Quest & Dialogue System

Try a reply in one script and see how a second character reacts. The dialogue editor
can follow the same player across conversations. This plugin connects dialogue, objectives and a quest log in
Unreal Engine 5.6–5.8. You can build the examples entirely in Blueprint.

[Get it on Fab](https://www.fab.com/listings/8bcac035-c764-4695-9f78-80f9c12f7b16) · [Play and edit Mira’s dialogue in your browser](quickstart.md#try-mira) · [Try the Windows demo](https://github.com/heyheythere-games/quest-dialogue-demo/releases/latest) · [Build your first quest](quickstart.md)

{% include figure.html src="demo-talk.jpg" size="wide" alt="Mira the Herbalist welcomes the player outside her hut. Her apprentice Pip stands nearby. Mira’s portrait and words appear in the dialogue box." caption="Two speakers share one script. Pip joins the conversation when Mira needs help." %}

## Start with a question

| What do you want to do? | Where to start |
|---|---|
| Give an NPC a quest in your own map | [Install](install.md), then [find Mira’s ring](quickstart.md) with a Speaker Component and a Quest Trigger. |
| Check both outcomes of a choice | [Test Sela’s secret](graph.md#test-a-conversation) in the editor, then [replay an edit](graph.md#change-the-order-of-the-replies). |
| Write a conversation with two endings | [Follow Sela’s choice](how-to.md#a-choice-with-two-endings), then [edit the script](script.md) or [connect its nodes](graph.md). |
| Take items from a player’s bag | [Deliver two apples](how-to.md#deliver-two-apples) and keep the spare. |
| Hook into your game | [Count events](how-to.md#count-kills-or-pickups), [give a reward](how-to.md#give-a-reward-when-a-quest-completes) or [save progress](how-to.md#save-quests-with-your-own-save-game). |
| Send each actor their lines | [Export a recording sheet](graph.md#prepare-a-recording-session) per speaker and check words that change during play. |
| Build for two players | [See where each call runs](how-to.md#make-it-work-in-co-op) and how to share an objective. |

## What it does

A **Quest** data asset describes stages and objectives. Your game calls **Report Quest Event**
with a gameplay tag and count. Matching objectives advance. A stage can lead to another stage,
a different ending or a failure. You can make objectives optional, set time limits and allow retries.

A **Dialogue** asset comes from a plain-text `.qds` script. A reply can start a quest,
test a previous choice or change a value such as trust. Edit the graph and Unreal writes the
change back to the file. The script can also cue gestures, voice clips, cameras and Level Sequences.

Each player has a **Quest Component** on their PlayerState. The server replicates progress to
its owner. Save quests, tags, values and remaining time in your own SaveGame. Use the supplied
dialogue box, quest log, tracker and notices or replace them with Widget Blueprints.

## What's in the zip

| Folder | What it holds |
|---|---|
| `Source/QuestDialogue` | The plugin itself: quests, dialogue, the components, UI, save and multiplayer. |
| `Source/QuestDialogueEditor` | The editor's part: the `.qds` importer, the Test panel, dialogue and quest graphs, the Quest entry in the Content Browser's menu, and the packaging rule for the settings' assets. |
| `Source/QuestDialogueDemo` | The demo's game mode and characters. Nothing of yours depends on it. |
| `Content/Input` | The input actions and the mapping context for talking and the quest log. |
| `Content/Glint` | The glint's material, `M_QDGlint`. |
| `Content/Sounds` | The typing babble, the choice click and the four quest notices' sounds. |
| `Content/Demo` | The demo village map, its quests, and its dialogues with their `.qds` scripts. |

It needs the engine's **Enhanced Input** plugin ([Install](install.md#enable-it-in-your-project))
and runs on Windows and Mac.

## The demo

For the standalone Windows build, unzip the [demo download](https://github.com/heyheythere-games/quest-dialogue-demo/releases/latest) and run the executable.
To explore the same village in Unreal, [show plugin content](install.md#enable-it-in-your-project)
and open **Plugins > Quest & Dialogue System > Demo > L_Demo**. Press **Play**.

{% include figure.html src="demo-village.jpg" alt="The village at dusk with cottages, a stone well, market stalls and a path to the gate." caption="The village contains three quests. Each demonstrates a different way to advance a stage." %}

| Talk to | Try this | Inspect in the editor |
|---|---|---|
| Mira and Pip | Collect three orange glowcaps behind the hut. For the optional objective, find the ring **before picking the third glowcap**. Then return to Mira. | `Mushrooms` combines required and optional objectives. `Mira.qds` gives Pip his own lines. |
| Sela | Save before speaking to Sela. Keep the secret and visit Mira, then reload and tell Bram instead. | `Secret` branches from `Hear` to `Kept` or `Told`. Compare the highlighted path in Play. |
| Bram | Accept his challenge, reach the gate within a minute and stay inside the circle while catching wisps. | `Gate` uses a timed first stage. `Bram.qds` offers another try after failure. |

Press <kbd>E</kbd> to talk, <kbd>J</kbd> or <kbd>Tab</kbd> for the quest journal, and <kbd>G</kbd> for
the village guide. In solo play, <kbd>F5</kbd> saves your position, pouch and quests.
<kbd>F9</kbd> restores them. Press <kbd>R</kbd> twice to restart the village and keep your manual save.

For two players on one PC, host with <kbd>F1</kbd> and join from a second instance with <kbd>F2</kbd>.
The host can save to disk. A guest’s <kbd>F5</kbd> checkpoint lasts only until a restart or
disconnect. Restarting the village affects everyone.

## Further reading

- [Concepts](concepts.md) explains how quests, dialogue and player state fit together.
- [Reference](reference.md) lists Blueprint nodes, settings and console commands.
- [Troubleshooting](troubleshooting.md) covers missing prompts, imports, progress and saves.
- [Changelog](changelog.md) lists version changes and update notes.

Questions and bug reports are welcome in the listing's comments on Fab, or by email to
[spyridwn.pd@gmail.com](mailto:spyridwn.pd@gmail.com).
