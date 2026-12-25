---
layout: guide
title: "Reference · Quest & Dialogue System"
nav: Reference
order: 8
permalink: /docs/quest-dialogue/reference/
description: "Every Blueprint node and setting of Quest & Dialogue System: quests, progress, values, dialogue, the talk camera, UI, save, multiplayer and debugging."
---

# Reference

Use this page to look up a setting or Blueprint node. For worked examples, see the
[how-tos](how-to.md) and [dialogue syntax](script.md).

[Quest fields](#quests) · [Component calls](#quest-component) · [Events](#events) · [Dialogue](#dialogue) · [UI](#ui) · [Save](#save) · [Multiplayer](#multiplayer) · [Debugging](#debugging)

## Settings

**Project Settings > Plugins > Quest & Dialogue**.

| Setting | Default | What it does |
|---|---|---|
| Add Quest Component | on | Gives each PlayerState the server makes a Quest Component before its Begin Play, so a new PlayerState after travel gets one too. Not when the PlayerState class, or the game mode's Player Controller Class, has one of its own. Turn it off if you put the component on the pawn. |
| Talk Action | `IA_Talk` (E, gamepad left face button) | Talks to the nearest Speaker. Clear it if your game calls **Talk** itself. |
| Talk Radius | 300 cm | How near the pawn a Speaker must be for the talk action. |
| Quest Log Action | `IA_QuestLog` (J, gamepad View) | Opens and closes the **Quest journal**. |
| Input Context | `IMC_QuestDialogue` | The mapping context added for every local player, which holds the two actions' keys. Clear it if your own context maps the actions. |
| Input Context Priority | 1 | That context's priority. |
| Dialogue Widget, Quest Log Widget, Tracker Widget | none: the plugin's own | Your [own widgets](#ui). |
| Show Tracker | on | Shows the tracked quests on screen, except while the quest log, which shows them, is open. |
| Manage Input Mode | on | While dialogue or the quest log is open, input goes to the UI and the cursor shows. On closing, input goes to the mode below and the cursor is as it was. Turn it off if your game handles input modes itself. |
| Input Mode After Dialogue | Game Only | The input mode when both close: **Game Only**, **Game And UI**, or **Previous**, the mode the player had when the first of them opened, with its mouse lock. |
| Notices | on | [Notices](#ui) across the top of the screen as a quest starts, moves on, completes or fails. |
| Notice Widget | none: the plugin's own | Your own. |
| Type Speed | 50 | Letters a second a line types out at; Continue shows the rest at once. 0 shows lines whole. |
| Auto Advance | 0 s | A line without options goes on by itself this long after it has typed out; 0 waits for Continue. |
| Talk Camera | on | Talks framed by a [camera of their own](how-to.md#stage-a-talk); off, the player's camera stays. |
| Camera Blend In, Camera Blend Out | 0.6 s, 0.5 s | The blend from the player's camera into the talk's, and back. |
| Talk Light | 12 cd | A soft light on the face the talk camera frames; 0, none. |
| Letterbox | on | Bars above and below while the talk camera frames a talk. |
| Cast Radius | 1500 cm | How far from the one talked to the others a script speaks for join the talk. |
| Talk Gestures | on | Speakers turn to whoever speaks and move a hand with their lines. |
| Type Sound | `S_QDBabble` | Played a few letters apart as a line without a voice types out, at its speaker's **Voice Pitch**; none types silent. |
| Choose Sound | `S_QDChoose` | An option taken, a line continued. |
| Quest Started Sound, Quest Updated Sound, Quest Completed Sound, Quest Failed Sound | `S_QDQuestStarted` and so on | With each notice; Updated is a quest moving to its next stage. |
| Glints | on | Every [QD Glint](#glint) shown; off hides them all. |
| Glint Material | `M_QDGlint` | The glints' look: a material with **Color** and **Phase** parameters, drawn as a sprite. |

The sounds are in the plugin's `Sounds` folder; clear one for silence. The actions and context are in the plugin's `Input` folder ([shown](install.md#enable-it-in-your-project)
with the plugin's content). To change keys, copy the context into your project, edit the copy, and
set it here.

## Quests

A quest is a data asset (**Content Browser > Gameplay > Quest**).

| Field | Default | What it is |
|---|---|---|
| Title, Description | | Shown in the quest log and tracker. |
| Category | | Its kind, such as Main or Side, shown under its title in the log. |
| Chapter | | A part of the story or the place it belongs to, shown after its Category. |
| Picture | | Shown at the head of its page in the log: the plugin's own log fills a wide band with it, cropping rather than squashing, so a picture about 4 to 1, such as 1024 × 240, shows whole. |
| Stages | | The first is where the quest starts; each goes on to the next unless its **Then** or an objective's says otherwise. See below. |
| Required Quests | | Quests that must be completed before this one can start. |
| Required Tags | | Gameplay tags the player must hold to start it. |
| Tags on Complete | | Tags the player gets when it completes. |
| Repeatable | off | It can start again once completed. Failed and abandoned quests can always start again. |
| Can Abandon | on | The player can abandon it from the quest log. |
| Track on Start | on | It is tracked as it starts. Off, it is only when no quest is tracked. |

**Find Objective** on a quest asset gives an objective's stage and index by its Id, and **Find
Stage** a stage's index by its Id.

Each stage has these fields:

| Field | What it is |
|---|---|
| Id | Its name in Thens, scripts, **Go To Stage** and saves. It must be unique within the quest. A stage without one is named `Stage1`, `Stage2` and so on, by its place, as the quest loads or the stage is added. |
| Text | Shown in the quest log while the quest is at the stage. |
| Objectives | Run at once. The stage completes when every required one has. |
| Then | Where the quest goes once the stage completes. A stage whose required objectives are all paths is a choice: it is left only by them. |
| Time Limit | Seconds the quest has at the stage; 0, as long as it takes. |
| Time Up | Where the quest goes when the Time Limit runs out, the stage's open objectives failed: **Fail** by default. |

Each objective has these fields:

| Field | What it is |
|---|---|
| Id | Its name in scripts and in **Complete Objective** and **Fail Objective**. It must be unique within the quest. |
| Text | Shown in the quest log and tracker, with progress for deliveries and any objective with Count above 1. |
| Event Tag | **Report Quest Event** with this tag or a tag under it adds progress to an event objective. |
| Delivery Item | Item Id in the player's bag. When set, it takes precedence over Event Tag. Only **Hand In Objective** spends items. |
| Count | Required quantity, at least 1. Events complete at this count. Reaching the count alone never completes a delivery. |
| Optional | The stage can complete without it. If it is still open when the stage completes, it fails; when that completes the quest, it completes too. |
| Then | **Next**, the default, for none. Anything else makes the objective a path out of its stage: as it completes, the quest goes there at once, and the stage's other open objectives are Skipped. Failing a path fails only the objective, unless it was the last way out of a choice. |
| Time Limit | Seconds from its stage's start to complete it in, or it fails as **Fail Objective** fails it; 0, no limit. |

A **Then** has a **To**, one of:

| To | The quest goes |
|---|---|
| Next | to the following stage, or completes after the last |
| Stage | to the stage named in **Stage**, a list of the quest's Ids |
| Complete | nowhere: it completes |
| Fail | nowhere: it fails |

A quest is in one of five states: **Inactive**, **Active**, **Completed**, **Failed** or
**Abandoned**. Any number of quests can be active at once. An objective is **Pending** (its stage
not reached yet), **Active**, **Completed**, **Failed** or **Skipped**: still open when the quest
left its stage by a path or **Go To Stage**, or a path not taken, however the stage was left.

Saving a quest checks it (the editor's Data Validation, which runs on save unless you turn it
off), and the Message Log lists what it finds:

- errors: no stages, a stage with no objectives, a stage without an Id or with one another stage
  has, an objective without an Id or with one used twice, a Then to a stage that isn't there, a
  stage from which the quest never ends (every way on comes back round), an empty entry in
  **Required Quests**, a quest requiring itself;
- warnings, which stop nothing: no Title, an objective missing Text or lacking both Event Tag and Delivery Item, a stage whose
  objectives are all optional and none a path (it completes as soon as it starts), a stage that is
  never reached.

## Progress

Objectives move when your game reports what happened. You never need to subclass anything for
this.

- **Report Quest Event** (Quest Component), with a tag and a count (under the node's arrow; 1
  by default). Call it when the player kills,
  collects, crafts or opens something. Each active event objective whose Event Tag is that tag, or a
  parent of it, counts the report. With the tags `Kill.Wolf` and `Kill.Bandit`, an objective on
  `Kill` counts both.
- **Quest Trigger** (an actor in **Place Actors**). Each time a player's pawn walks into its box,
  it starts **Quest to Start** if that is set and the quest can start. Then it reports **Event
  Tag**, counting **Count**. The box, 400 × 400 × 200 cm before you scale it, overlaps actors whose
  collision object type is **Pawn**, and acts on the server. Use it for reach-a-place objectives.
- **Speaker Component**'s **Talk Event Tag** is reported as the player starts talking to that
  speaker. Use it for talk-to objectives.
- A script's `do report Tag`.

## Quest Bag

The [delivery example](how-to.md#deliver-two-apples) uses these server calls on the Quest Component.

| Node | Effect |
|---|---|
| Set Quest Bag | Connect an object implementing **Quest Bag**. Pass None to disconnect it. Refreshes delivery counts. |
| Refresh Deliveries | Read **Get Item Count** for each active delivery and show up to the requested amount. |
| Hand In Objective | Ask **Try Consume Items** to spend the full count immediately. Returns true on success. A missing bag, inactive objective, direct client call or call inside another quest change returns false. |

**Complete Objective** cannot hand in a delivery. **Advance Quest** waits for required deliveries.
Use **Hand In Objective** from a separate interaction after the quest change finishes.

If a quest finishes with an **Optional** delivery still open in its last stage, the
objective can show **Completed** without spending anything. Give a delivery bonus only
when **Hand In Objective** returns true. Make the delivery required if the quest
reward depends on it.

## Quest Component

The player's quests and tags. **Get Quest Component** (with any of the player's PlayerState,
Controller or Pawn, or a widget's owning player) finds it.

Queries:

| Node | Returns |
|---|---|
| Get Quest State | the quest's state |
| Get Quest Status | whether the player has had the quest, and its state, stage, path (the stages it has been at since it last started, as indices), each objective's progress and state, and **Ended**, when it last ended among the player's quests (the latest the highest; 0, never) |
| Get Stage Id | the Id of the stage the quest is at, or ended at; none if it never started |
| Has Reached Stage | whether the quest has been at the stage, by Id, since it last started: the path it took, the ending it reached |
| Get Quests | every quest the player has had, in the order first started |
| Get Quests In State | the quests in one state, such as every active quest |
| Can Start Quest | whether it can start: not active, not completed unless repeatable, its required quests completed and its required tags held |
| Has Tag | whether the player holds the tag, or a tag under it |
| Get Tags | every tag the player holds |
| Is Tracked | whether the quest is tracked |
| Get Tracked Quests | the tracked quests, the latest tracked last |
| Get Tracked Quest | the latest tracked quest, or none |
| Get Time Left | seconds the quest's stage has left of its Time Limit; 0 without one |
| Get Objective Time Left | the same for an objective of the stage, by index |
| Get Value, Get Values | a [value](script.md#values), 0 if never set; every value with its number and text |
| Get Value Text | a value as a line shows it: its text if set, its number otherwise; false if never set |
| Get Objectives (library) | the current stage's objectives, ready to show: Id, text with count, progress, count, state, optional |
| Get Stage Text (library) | the current stage's text, or the quest's description |
| Get Journal (library) | every stage the quest has been at since it last started, in order, each with its Id, text and objectives as they stand or as the quest left them |
| Find Quest (library) | a quest asset by name or path; none when several share the name |
| Get Save Data | everything to save; see [Save](#save) |

Changes:

| Node | Does |
|---|---|
| Start Quest | starts it if **Can Start Quest** holds; it becomes tracked if **Track on Start** is ticked or no quest is tracked |
| Restart Quest | starts it again from its first stage, whatever its state and requirements, tracked as Start Quest does |
| Complete Quest | completes an active quest, whatever its objectives |
| Fail Quest | fails an active quest |
| Abandon Quest | abandons an active quest whose **Can Abandon** is set |
| Advance Quest | follows the current stage's **Then** unless a required delivery is still open |
| Go To Stage | moves the active quest to the stage, by Id; the current stage's open objectives are Skipped. A stage that isn't there moves nothing and logs a warning |
| Complete Objective | completes a non-delivery objective by Id. A path follows its Then |
| Fail Objective | fails one objective; failing a required one fails the quest, failing a path only closes it, unless it was a choice's last way out, which fails the quest |
| Report Quest Event | see [Progress](#progress) |
| Add Tag, Remove Tag | gives or takes a gameplay tag, only that exact one; quests and scripts check them |
| Set Tracked | tracks an active quest beside the others, or untracks it |
| Track Quest | tracks it and makes it the latest tracked; none untracks them all |
| Set Value, Add To Value | sets a value, or adds to it (a negative amount takes away) |
| Set Value Text | shows a text in lines in place of the value's number, which conditions still read; empty shows the number again |

A quest that ends is untracked.

**Accept Client Requests** (on by default): changes called on the owning client go to the server.
See [Multiplayer](#multiplayer).

## Events

If a quest event handler starts another quest, the component finishes the current change before it processes the next request. The new quest starts with its own progress. A pickup that completed the first quest won’t also count towards the next one.

These are on the Quest Component. Bind them from the PlayerState, or from **Get Quest
Component**. They fire on the server and on the owning player's machine. The client works its
own out from what replicates, so steps within one network update arrive merged: a quest that
starts and completes at once goes from Inactive straight to Completed, with no Objective Updated
for the objective that finished it.

| Event | Gives | When |
|---|---|---|
| On Quest State Changed | Quest, New State, Old State | a quest changes state. Give rewards here when the new state is Completed. |
| On Quest Stage Changed | Quest, Stage | a quest moves to another stage, and at stage 0 as it starts, or restarts unless it was active at stage 0 |
| On Objective Updated | Quest, Objective Index, Progress, State | an objective's progress or state changes, including to Skipped as the quest leaves its stage |
| On Tracked Changed | Quest, Tracked | a quest is tracked or untracked, by a node, its start or end, or a load |
| On Tracked Quest Changed | Quest | the latest tracked quest changes; none when nothing is tracked |
| On Quests Changed | | after any change to quests or tags; the place to refresh UI |
| On Quests Restored | | once after **Load Save Data**, and on a client once its quests first arrive |
| On Value Changed | Name, Number | a value or its text is set |

Quests that a load or a client's first replication restores fire none of the first three
events: a quest completed before the save isn't completed again, so its reward isn't paid twice.
Read restored quests in **On Quests Restored**. A quest the load itself moves on does fire them,
on the server only: one saved past its last stage completes, for the first time, and one whose
current stage's required objectives are all done moves on as the stage's Then says.

## Dialogue

**Speaker Component**. Add it to anyone the player can talk to.

| | |
|---|---|
| Dialogue | the dialogue asset, imported from a `.qds` script |
| Start Label | where the script starts; empty is its top |
| Talk Event Tag | reported by the player's machine as talking starts, even when no dialogue does |
| Speaker Id | the id its lines go under in scripts (`Pip: Hello.`): a talk near it whose script has lines under the id casts it |
| Portrait | shown beside its lines |
| Animations | montages a script's `do anim` plays by name, beside the gestures every speaker has |
| Turn In Talk | on: turns to whoever speaks in a talk |
| Voice Pitch | 1: the pitch its lines' babble plays at; 0, none |
| Is In Talk | whether it is in a talk on this machine, for your own code that turns it to leave it be |
| Has Label (dialogue asset) | whether the script has the label |
| Talk | starts the dialogue for a local player; false if it didn't |
| Can Talk | whether talking to it does anything: it has a **Dialogue** or a **Talk Event Tag**; without either it only joins others' talks, and has no glint |
| Find Nearest Speaker | the nearest speaker that **Can Talk** within **Radius** (300 cm) of **From** (self by default) |
| On Dialogue Event | a script's `do event Name` while this speaker talks, with the event and the player |
| On Dialogue Ended | the conversation with this speaker ended, with the player |

A dialogue asset's Details show what its import made, to read, not edit: **Steps**, **Labels**,
**Speakers**, the **Source** script and the import's **Messages**.

**Dialogue Subsystem**, one per local player (**Get Dialogue Subsystem** with the player
controller).

| | |
|---|---|
| Start Dialogue | runs a dialogue asset in the dialogue box, from a label or the top; ends any dialogue running. Use it for dialogue without a Speaker, such as from a trigger or a cutscene's end. False if the dialogue is empty or has no such label, after **On Dialogue Started** and **On Dialogue Ended** have both fired; false with neither when there is no dialogue asset or player controller. |
| Stop Dialogue | ends the dialogue running |
| Talk To Nearest | what the talk action does: talks to the nearest Speaker within **Talk Radius**, with a Dialogue or not, unless a dialogue is running; false if none started |
| Is In Dialogue | whether a dialogue is running |
| Get Speaker | the actor talking |
| Get Runner | the dialogue running, for a UI of your own |
| Set Quest Log Open, Toggle Quest Log, Is Quest Log Open | the quest log |
| Get Quest Component | the player's quest component |
| Set Glints Shown, Are Glints Shown | every [QD Glint](#glint) this player sees, on or off; it starts as the settings' **Glints** |
| On Dialogue Started, On Dialogue Ended | a conversation starts or ends |
| On Dialogue Event | a script's `do event Name`, with the speaker |

**Dialogue Runner**. Steps through a dialogue: the subsystem's own, or one you make with
**Construct Object**.

| | |
|---|---|
| Start | from a label or the top, for the player whose Quest Component is **Quests**; false if the dialogue is empty or has no such label. Without the component, quest conditions read every quest as inactive and every tag as not held, quest and tag actions do nothing, and `do event` still fires. |
| Continue | past a line with no options; skips its voice |
| Choose | picks an option of the line shown, by index |
| Stop, Is Running | |
| Get Line | the line shown: speaker and speaker Id, the actor saying it and their portrait, text with its values filled, options, voice, the shot a `do cam` asked for, a timed menu's seconds |
| Get Time Left | seconds a timed menu has left |
| Get Actor | the actor saying a speaker Id's lines in this talk |
| Resume, Is Waiting | after a `do play` handled through **On Play**: goes on; whether the talk waits for it |
| Get Dialogue | the dialogue asset running |
| Play Voice | plays lines' voices, and continues when one ends, unless options follow it; on by default |
| On Line, On Ended, On Event | each line shown; the end; a `do event` |
| On Hand Over | a `do give` (To Player ticked) or `do take`; the subsystem's runner plays the [gestures](#gestures) for it |
| On Animate | a `do anim`: the speaker Id, the animation's name or its montage |
| On Play | a `do play`: the sequence, or its actor's name. While anything is bound, the talk waits for **Resume**; with nothing bound, it goes straight on |

The subsystem's own runner stages its talks itself: the cast, the camera, `do anim` and `do play`.
A line's `{Name}` asks the **QD Value Source** interface on the player's controller, pawn and
PlayerState first (**Get Dialogue Value**: true with the value's text), then the Quest
Component's values.

Dialogue actions change quests through the player's Quest Component, so in multiplayer they
reach the server like any other change. A dialogue that runs 10,000 steps without showing a line
is stopped, with a warning in the log.

## UI

The plugin's four widgets build their own layout, so they work with no setup. To use your own
look, make a Widget Blueprint whose parent class is one of them, and set it in the
[settings](#settings).

- **QDDialogueWidget**: name your widgets `SpeakerText`, `LineText` (or `RichLineText`, a Rich
  Text Block, for `<b>`, `<i>` and `<hi>`), `PortraitImage` (and `PortraitFrame`, hidden with it
  when the speaker has no portrait), `ChoiceBox` (a panel, filled with a button per option),
  `TimerBar` (a Progress Bar, a timed menu's time left) and `ContinueHint` (the keys for what can be
  done now). Each is optional. Or override **Show Line** and draw lines your own way, calling
  **Continue** and **Choose**. **Get Runner** gives the dialogue it shows, **Is Typing** whether
  the line is still typing out.
- **QDQuestLogWidget**: `QuestList` (a panel filled with a row each, grouped by state, newest
  first, the tracked ones first and marked, Completed, Failed and Abandoned each folded past five),
  `PictureImage` (and `PictureFrame`), `TitleText`, `StateText` (state and tracking), `ChapterText` (its **Category** and
  **Chapter**), `DescriptionText`, `StageText` (the stage it is at or ended at), `ObjectiveList`,
  `TrackButton` (its text says Track or Untrack), `AbandonButton`, `PastList` (the objectives of the stages before, from **Get
  Journal**; without it, `ObjectiveList` lists them all in order), and
  `StateText` and `StateMark` (the selected quest's state, its mark drawn into the second, which
  the plugin's own log leaves to the list), or override **Refresh**. It has **Select Quest**, **Get Selected Quest** and **Close** too, and
  **Backdrop Blur** (6), how much the game behind it is blurred.
- **QDTrackerWidget**: `TrackedList` (a panel filled with each tracked quest's title and
  objectives) and `QuestList` (the untracked active quests by title, with **Tracker Lists Active**,
  and how many more past five), or `TitleText` and `ObjectiveList` for the latest started tracked
  quest alone; or override **Refresh**. It fades out while the talk camera frames a talk.
- **QDNoticeWidget**: `KindText`, `TitleText` and `DetailText`, or override **Show Notice**. The
  notices show one after another, each for **Hold Time** (3.2 s), and wait while the quest log is
  open or the camera blends to a new view, as a talk's camera does as it starts. **Add Notice**
  queues one of your game's own; **Clear Notices** takes them all down.

**Refresh** runs whenever the player's quests change, and once as the widget is made.
**Get Quest Component** in the widget gives the component, or none on a client until it has
replicated.

Keys: the dialogue box continues on Enter, Space, a click or the gamepad's bottom face button,
the first press showing the rest of a line still typing out, and picks options with 1 to 9. The quest log closes on Escape, the gamepad's right face button
or **Menu** button, or its own action.

## Glint

**QD Glint**, a component: a small sparkle on what the player can talk to or pick up, shown while
the player's view is within **Range** of it, and hidden on whoever the player is talking to until
the talk ends, on all while the talk camera frames a talk, and on a speaker that can't
be talked to (**Can Talk**). It twinkles on a beat of its own.

| | Default | |
|---|---|---|
| Glint On | on | Off hides this one, such as a pickup already taken. **Set Glint On** changes it in play. |
| Range | 1500 cm | How near the view comes before it shows. |
| Size | 16 cm | |
| Color | warm gold | |
| Is Glint Shown | | whether it shows now |

## Gestures

**Gesture Component**: a character's gestures, each your montage where you set one, the plugin's
own pose otherwise.

| | Default | |
|---|---|---|
| Gesture Montages | none | a montage for each gesture: **Reach**, **Give**, **Take**, **Talk** (a hand moving as a line starts), **Nod**, **Shake**, **Wave**, **Shrug**, **Point**, **Bow** or **Think** |
| Gesture Poses | on | the plugin's poses for gestures without a montage; off, they play no animation and **On Gesture** still fires |
| Contact Time | 0.5 s | when the hand gets there; the plugin's poses are timed to it |
| Play Gesture | | plays it here, and for every player when called on the server or the owning client |
| Play Gesture On | | plays it on another actor within 15 m, adding a Gesture Component that plays locally if it has none |
| Play Gesture Here | | plays it on this machine alone, as a talk's gestures are |
| Stop Gestures | | ends what the hands are doing here at once, for a cut or a teleport |
| Get Gesture Length | | its seconds: the montage's, or the pose's |
| On Gesture | | as a gesture starts, on each machine that plays it |

The poses need a skeleton with the UE5 mannequin's bone names (`pelvis`, `spine_01`, `spine_03`,
`spine_05`, `neck_01`, `head` and the arms'); on any other they don't play.

## Save

Quests save into your own save game, or into a slot of their own.

- **Your own save game**: add a variable of type **QD Save Data** to it. Before saving, set it
  from **Get Save Data**. After loading, pass it to **Load Save Data** on the server.
- **A slot of their own**: **Save Quests To Slot** and **Load Quests From Slot**, slot `Quests`
  and user 0 unless you give others (**User Index** is under the node's arrow). They return whether it worked; Load
  returns false for an empty slot, and on a client, where it loads nothing.

Each quest is identified by its asset path. The record stores its state, the route taken
and objective progress. Keep your quest assets and IDs stable between releases.

| Save format | What a load can recover |
|---|---|
| Version 0, before 2.1 | Stages and objectives by position. The path includes every stage up to the saved stage. |
| Version 1, from 2.1 | Stage IDs, path IDs, current objective IDs and previous stages’ objective states. |
| Version 2, from 2.2 | Also restores player values, multiple tracked quests and the time left on stages and objectives. |
| 2.3 additions to Version 2 | Newly recorded past stages include objective IDs. Reordering those objectives preserves their history. Older history has only positions. |

If a saved stage ID no longer exists, the component uses its saved position and logs a warning.
A position beyond the last stage completes the quest. A new objective in the current stage
starts open. Keep a test save from your last release and check the journal after changing a quest.

## Multiplayer

The server owns each player's quests, and replicates them only to that player.

- The owning client can request changes from the server. While requests are enabled,
  numeric dialogue values update locally so the next line can use the new value.
  Quest progress arrives with replication.
- Turn off **Accept Client Requests** on the server’s Quest Component for server-controlled
  progression. The setting replicates to the owning client and disables local prediction.
  Client dialogue actions that change quests, Talk Event Tags and the journal’s Track
  and Abandon buttons then need your own server logic.
- Quest Triggers and [Quest Bag calls](#quest-bag) run on the server only, even when client requests are enabled.
- Dialogue runs on the player's own machine, and so does its staging: the talk camera, the
  speakers turning and their gestures are seen by that player alone, except a `do give`, `do take`
  or `do anim` gesture, which the others near see too.
- Values replicate to their player only, as quests do. Time limits run on the server's clock.
- A new PlayerState after a travel starts with an empty Quest Component. Save before the travel
  and load after, or, with seamless travel, carry the quests over in the PlayerState's **Copy
  Properties** with **Get Save Data** and **Load Save Data**.

## Debugging

- **Gameplay Debugger** (<kbd>'</kbd> in Play): the **Quests** category lists the player's
  quests and the stage each is at, by Id and number, the active ones' objectives and progress, and
  tags, as they change. With an
  actor selected in it, it shows that actor's player's quests.
- **Log**: the plugin writes under `LogQuestDialogue`. A Start that is refused logs at Verbose
  only; type `Log LogQuestDialogue Verbose` in the console to see it.
- **Console commands**, in every build but Shipping (<kbd>&#96;</kbd>):

| Command | Does |
|---|---|
| `Quest.List` | lists the first local player's quests, objectives and tags in the log |
| `Quest.Start <Quest>` | starts the quest from its first stage, whatever its state and requirements |
| `Quest.Complete <Quest> [Objective]` | completes the quest, or one objective |
| `Quest.Fail <Quest> [Objective]` | fails the quest, or one objective |
| `Quest.Report <Tag> [Count]` | reports a quest event, counting 1 without a count |
| `Quest.Glints 0` or `1` | hides or shows the first local player's glints |
| `Quest.Tracker 0` or `1` | hides or shows the first local player's tracker |
| `QD.Gesture <Gesture>` | plays a gesture, such as **Reach** or **Nod**, on the first local player's character |

- **Message Log**: a script's import messages, under **Asset Tools**. Run **Validate Assets** on
  a folder to recheck every quest in it. A dialogue asset repeats its last import's messages, so
  after renaming a quest or tag, change the name in the scripts that use it and reimport them.

## Packaging

The plugin's settings name their assets by path: the input actions and context, the glint's
material, the sounds, and your own widgets. A packaged game cooks only what something references, so the plugin adds these to every
cook itself; nothing needs listing under **Project Settings > Packaging**. Quest and dialogue
assets are cooked as your maps, Blueprints and dialogues reference them. A quest your game only
finds by name (**Find Quest**, `Quest.Start`) needs its folder in **Additional Asset Directories
to Cook**.
