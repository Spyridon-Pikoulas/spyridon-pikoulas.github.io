---
layout: guide
title: "How-tos · Quest & Dialogue System"
nav: How-tos
order: 4
permalink: /docs/quest-dialogue/how-to/
description: "Answers to the common tasks in Quest & Dialogue System: counting kills, rewards, quest chains, a choice with two endings, failing, timing and repeating quests, values, dialogue events, staging a talk, voice, your own UI, save and multiplayer."
---

# How-tos

Use the [quickstart quest](quickstart.md) to try these examples. Begin with [progress](#count-kills-or-pickups),
[branching choices](#a-choice-with-two-endings), [staging](#stage-a-talk) or [saving](#save-quests-with-your-own-save-game).

## Count kills or pickups

An event objective counts every **Report Quest Event** whose tag is its **Event Tag** or a tag under it.

1. Add tags for what happens, such as `Kill.Wolf` and `Kill.Bandit`.
2. In the quest, give the objective **Event Tag** `Kill.Wolf` and **Count** `5`. An objective on
   `Kill` would count wolves and bandits both.
3. Where the wolf dies, on the server, call **Get Quest Component** with the killer (its pawn,
   controller or PlayerState), then **Report Quest Event** with `Kill.Wolf`.

The objective shows `2/5` in the tracker and log as it counts, and completes at 5. For a pickup,
report its tag where the pickup is taken; for an amount at once, set the node's **Count**
(under its arrow): the objective's Count is a total, and each report adds its own.

```cpp
#include "QDLibrary.h"
#include "QDQuestComponent.h"

void AWolf::Die(AController* Killer)
{
    if (UQDQuestComponent* Quests = UQDLibrary::GetQuestComponent(Killer))
    {
        Quests->ReportQuestEvent(FGameplayTag::RequestGameplayTag("Kill.Wolf"));
    }
}
```

A report counts only towards active quests' current stages: a wolf killed before the quest
starts doesn't count.

## Deliver two apples

Bram wants two apples. If the player eats one on the way, the tracker should go back to
`1/2`. When they return with three, Bram takes two and leaves one in the bag.

### Connect your bag

In your inventory Blueprint, open **Class Settings** and add the **Quest Bag** interface.
Implement both functions. For a first test, use an integer variable called `Apples` set to 2.

| Function | What to return |
|---|---|
| Get Item Count | Return `Apples` for Item Id `Apple`, otherwise 0. Leave the bag unchanged. |
| Try Consume Items | If the Id is `Apple` and you have at least **Count**, subtract **Count** now and return true. On any failure leave the bag untouched and return false. |

If your inventory splits items across stacks, check the full quantity before removing anything.
A partial removal would cost the player items even though Bram refuses the delivery.
In C++, implement `IQDQuestBag` from `QDQuestBag.h` on your bag object.

1. On the server, call **Set Quest Bag** on this player's **Quest Component** with the bag instance.
   Call **Refresh Deliveries** after each change to its contents.
2. Make a single-stage quest with one required objective. Set **Id** to `Fruit`, **Text** to
   `Bring apples`, **Delivery Item** to `Apple` and **Count** to `2`. Leave **Event Tag** empty.
3. Start and track the quest. The two apples you already own count immediately. Eat one,
   refresh, then try the hand-in below. Bram should refuse and leave the last apple alone.

{% include figure.html src="delivery-02-eaten.png" alt="Bram’s delivery tracker reads Bring apples 1/2 with one apple in the bag and no reward." caption="The player ate an apple. Saving here and loading again keeps progress at 1/2." %}

### Hand the apples to Bram

When the player interacts with Bram, have the server verify the player, recipient and distance.
Call **Hand In Objective** on that player's Quest Component with the quest asset and Objective Id
`Fruit`. Use the return value for Bram's reply. A direct client call fails.

Add two apples and refresh. The tracker stops at `2/2` and the quest stays active.
Two quests can both show the same apples. Neither reserves them.

{% include figure.html src="delivery-05-added.png" alt="The guard still awaits his two apples while the bag holds three." caption="Ready to deliver. Reaching the count alone pays nothing." %}

Try the interaction twice. Only the first call succeeds. Other active deliveries refresh
after the hand-in. [Give the reward](#give-a-reward-when-a-quest-completes) on the server
when this quest changes from **Active** to **Completed**. Pay in that one place.

{% include figure.html src="delivery-06-handin.png" alt="Delivered two apples. The bag has one left and the player has earned one reward." caption="The hand-in spent two apples. A second attempt left the bag and reward unchanged." %}

[Save](#save-quests-with-your-own-save-game) the bag, rewards and quest data together.
Restore the bag before **Load Save Data**, or refresh deliveries after you restore it.
In [co-op](#make-it-work-in-co-op), turn off **Accept Client Requests** on the server
if players cannot be trusted to change quests. Keep overrides such as **Complete Quest**,
**Go To Stage** and **Restart Quest** under server control.

## Give a reward when a quest completes

Rewards are your game's own (gold, items, XP), so you give them where the quest component says a
quest completed. The simplest place is your PlayerState Blueprint.

1. Make a Blueprint of class **PlayerState** (say `BP_PlayerState`) and set it as **Player State
   Class** in your game mode.
2. Open it, click **+ Add** in Components and add a **Quest Component**. The plugin then uses this
   one instead of adding its own.
3. Select the component and, under **Events** in its Details, click **+** beside **On Quest State
   Changed**. The event node comes with **Quest**, **New State** and **Old State**.
4. After the event, add **Switch Has Authority** and go on from **Authority** only, so the
   reward is given once, on the server.
5. Add a **Branch** on **New State** `==` **Completed**, then a second **Branch** on **Quest**
   `==` your quest asset, and give that quest's reward after it.

```cpp
// AMyPlayerState: a Quest Component made in the constructor, and OnQuestState a UFUNCTION()
Quests = CreateDefaultSubobject<UQDQuestComponent>(TEXT("Quests"));

void AMyPlayerState::BeginPlay()
{
    Super::BeginPlay();
    if (HasAuthority())
    {
        Quests->OnQuestStateChanged.AddDynamic(this, &AMyPlayerState::OnQuestState);
    }
}

void AMyPlayerState::OnQuestState(UQDQuestAsset* Quest, EQDQuestState NewState, EQDQuestState OldState)
{
    if (NewState == EQDQuestState::Completed && Quest->GetFName() == "Ring")
    {
        Gold += 50;
    }
}
```

The events fire on the server and on the owning player's machine. Give rewards on the server;
use the player's side for sounds and messages. What a load fires is under [Save](concepts.md#save).

## Start a quest without an NPC

- **From a place**: a **Quest Trigger** with **Quest to Start** set starts that quest as a player
  walks in, if it can start. Leave its **Event Tag** empty if it should only start the quest.
- **From anything**: **Get Quest Component** with the player, then **Start Quest**. It starts
  only if **Can Start Quest** holds; **Restart Quest** starts it whatever its state.
- **From a script**: `do start Ring`.

## Change what an NPC says as a quest goes on

A script checks the quest's state at its top and jumps to what fits, as Mira's does:

```text
if Ring is completed -> thanks
if Ring is active -> waiting
```

For a line said once, give a tag when it's said and skip it after:

```text
if has Met.Mira -> again
Mira: I'm Mira. I grow the herbs here.
do add Met.Mira
end

== again
Mira: Back again?
```

An option can hang on a condition too: `* {has Pass.Captain} I have it here. -> pass` shows only
to a player holding the tag. Every condition is in [Dialogue scripts](script.md#conditions).

## Chain quests

1. In the second quest, add the first to **Required Quests**. It can't start until the first is
   completed.
2. To gate on something else, give the first quest **Tags on Complete** (say `Chapter.Two`) and
   put that tag in later quests' **Required Tags**.
3. In the NPC's script, offer the next quest only when it can start, with a condition on the
   option.

```text
* {can start Gate} Can I help? -> help
```

## A choice with two endings

In the village, Sela entrusts the player with a secret. The player can take her token to Mira
or report her to Bram. Open the demo quest `Secret` to follow along. If you’re building your own
copy, create a folder called **Story** in the Content Browser and a Quest called
`RoadToken` inside it. Set **Title** to **The road token**.

### Connect the stages

1. Give the quest three stages with IDs `Hear`, `Kept` and `Told`.
2. In `Hear`, add two objectives with IDs `Keep` and `Tell`. In each objective’s **Then** field,
   set **To** to **Stage**. Send `Keep` to `Kept` and `Tell` to `Told`. Completing either objective
   skips the other.
3. Give `Kept` an objective called `Token` and `Told` one called `Bailiff`. Set **Then** on both
   stages to **Complete**. This keeps the player on the chosen route.
4. Fill in **Text** on both the stages and the objectives. Leave **Event Tag** empty.
   The scripts below complete each objective by ID. Keep **Count** at 1.

| Stage ID | Stage text | Objective ID | Objective text |
|---|---|---|---|
| `Hear` | What will you tell Sela? | `Keep` | Keep her secret |
| `Hear` | What will you tell Sela? | `Tell` | Tell Bram |
| `Kept` | Find Mira | `Token` | Show Mira the token |
| `Told` | Find Bram by the striped stall | `Bailiff` | Speak to Bram |

Save the asset and check the wires in the [quest graph](graph.md#a-quests-graph).

### Give each speaker a script

Create a separate **Story** folder for the source files beside your project so you keep
the [quickstart](quickstart.md) copy of `Mira.qds`. Import these three scripts into
**Content > Story**. Save the first as `Sela.qds` and assign its Dialogue asset to
Sela’s Speaker Component.

```text
speaker Sela: Sela
if RoadToken is completed -> done
if RoadToken reached Kept and RoadToken is active -> token
if RoadToken reached Told and RoadToken is active -> gate
if RoadToken is active -> ask
Sela: Can you keep a secret?
* Of course. -> start
* Not today.
end

== start
do start RoadToken
== ask
Sela: I took the bailiff’s tax chest and gave it back to the farms.
* Your secret is safe with me. -> keep
* The bailiff should hear about this. -> tell
end

== keep
do complete RoadToken Keep
== token
Sela: Show my road token to Mira at the hut.
end

== tell
do complete RoadToken Tell
== gate
Sela: Bram is by the striped stall. He answers to the bailiff.
end

== done
Sela: You’ve made your choice.
end
```

Save this as `Mira.qds` and assign it to Mira. The script checks the stage before completing
the objective. Here the token is represented by the quest path itself.

```text
speaker Mira: Mira
if RoadToken reached Kept and RoadToken is active -> token
Mira: Good morning.
end

== token
do complete RoadToken Token
Mira: Sela sent you. Come in.
end
```

Give Bram his own `Bram.qds` for the other ending.

```text
speaker Bram: Bram
if RoadToken reached Told and RoadToken is active -> report
Bram: The gate is open.
end

== report
do complete RoadToken Bailiff
Bram: I’ll tell the bailiff.
end
```

### Compare the endings

Try both routes from the same save. In the solo demo, save **before starting the conversation**.
On the first run, keep the secret and visit Mira. Reload, tell Sela the bailiff should know,
then speak to Bram. Compare the completed quest in the log after each run.

To give each ending its own reward, after **On Quest State Changed** with **Completed** (see
[rewards](#give-a-reward-when-a-quest-completes)), branch on **Has Reached Stage** with `Kept`.
To move the quest directly to a stage, call **Go To Stage** or write `do goto RoadToken Told` in a script.

```cpp
if (NewState == EQDQuestState::Completed && Quests->HasReachedStage(Quest, "Kept"))
{
    Gold += 20;
}
```

## Fail a quest

- **On time**: give the stage a **Time Limit** ([below](#put-a-clock-on-it)); its **Time Up** is
  **Fail** unless you change it.
- **By an objective**: **Fail Objective** on a required objective fails the quest; an
  [optional](concepts.md#quests) one, or a path, fails only itself.
- **By a path**: an objective whose **Then** is **Fail** fails the quest as it completes
  ([branches](concepts.md#branches)).
- **From a script**: `do fail Escort`, or `do fail Escort Protect` for one objective.

A failed quest can start again with **Start Quest**, from its first stage. Ticking **Can
Abandon** lets the player give a quest up from the quest log; an abandoned quest can start again
too.

## Put a clock on it

- **A stage**: set its **Time Limit** in seconds. When it runs out, the stage's open objectives
  fail and the quest goes where **Time Up** says: **Fail** by default, or a stage of its own, such
  as `Late`, for a slower ending.
- **An objective**: its **Time Limit** counts from its stage's start; when it runs out, the
  objective fails as **Fail Objective** fails it, so an optional one fails alone.
- **A choice**: `do timer 10` before a menu gives the player ten seconds, shown as a bar under the
  options. When they run out, the option marked `{timeout}` is taken; it isn't shown, and without
  one the last option is taken.

```text
Bram: Quick, the password!
do timer 8
* Moonlight. -> open
* Sunrise. -> wrong
* {timeout} Say nothing. -> slow
```

The tracker and the quest log show the time a quest or objective has left, in red for its last
seconds; **Get Time Left** and **Get Objective Time Left** on the Quest Component give it to your
own UI. Time limits run on the server's clock, the same for every player, stop while the game is
paused, and save with the time they have left.

## Make a quest repeatable

Tick **Repeatable** on the quest: once completed, **Can Start Quest** holds again and a new
**Start Quest** runs it from the top.

For a daily, have its completion give a tag (**Tags on Complete**, `Daily.Herbs.Done`), offer it
only without the tag, and take the tag away when your game's day turns (**Remove Tag**):

```text
* {can start Herbs and not has Daily.Herbs.Done} Need any herbs today? -> herbs
```

## Start dialogue from a trigger or a cutscene

A dialogue needs no Speaker Component.

1. Call **Get Player Controller**, then **Get Dialogue Subsystem** with it.
2. Call **Start Dialogue** with the dialogue asset. Open the node's arrow for **Label** to start
   at a label instead of the top; **Speaker** is the actor whose events fire, and may be empty.

From a Level Sequence, call it from an event track or when the sequence finishes.

```cpp
if (UQDDialogueSubsystem* Dialogue = UQDLibrary::GetDialogueSubsystem(PlayerController))
{
    Dialogue->StartDialogue(Intro, nullptr, "start");
}
```

Dialogue runs on the player's own machine, so call it there: in a listen server's game, a remote
player's controller on the server has no dialogue subsystem.

## Count things in dialogue

A value is a whole number the player holds, named in scripts: how much an NPC trusts them, how
many batches they brewed. Every value starts at 0.

```text
do set Trust + 1
if Trust >= 3 -> friends
Mira: That's batch {Remedies} from your glowcaps!
```

- `do set Trust 5` sets it, `do set Trust + 1` and `do set Trust - 2` add and take away.
- `if Trust >= 3` compares it, with `==`, `!=`, `<`, `<=`, `>` or `>=`; the same works in an
  option's `{ }`.
- `{Trust}` in a line shows it. **Set Value Text** shows a text in its place instead (a rank, a
  title), while conditions still read the number.
- `{Player}` is the player's name, from their PlayerState.

In Blueprint, the Quest Component has **Get Value**, **Set Value**, **Add To Value** and **On Value
Changed**. Values replicate to their player and save with the quests.

For a value your game already keeps, such as gold or the time of day, add the **QD Value Source**
interface to the player's controller, pawn or PlayerState and implement **Get Dialogue Value**:
return true with the text for each name you know. A line asks it first. A name nobody has stays in
the line as written, `{Gold}`, so a typo shows.

## Run game code from dialogue

1. In the script, write `do event OpenGate` where it should happen.
2. In the speaker's Blueprint, select its Speaker Component and click **+** beside **On Dialogue
   Event**.
3. After the event, **Switch on Name** on **Event** and add a pin `OpenGate`. Do what it says from
   there.

The player's **Dialogue Subsystem** has the same event, with the speaker, for code that isn't on
the NPC. The event fires on the player's own machine; in multiplayer, change the world through a
server call of yours from there.

## Show a hand-over, or play your own animations

`do give` in a script has the speaker hand the player something, and `do take` the player hand it
to the speaker: both turn a hand palm up and reach out until the hands meet, half a second in.
**Reach**, the third gesture, bends down to the ground for a pickup; play it with **Play Gesture**.

These are the plugin's own poses, bent over whatever your Anim Blueprint plays, on any skeleton
with the UE5 mannequin's bone names. To use your own animations instead:

1. Add a **Gesture Component** to your character's Blueprint (the player's, and an NPC's).
2. Under **Gesture Montages**, add an entry for each gesture you have an animation for, and pick
   its montage. Its slot must be one your Anim Blueprint plays, such as `DefaultSlot`.
3. Set **Contact Time** to the second the hand gets there in your montages.

A gesture without a montage keeps the plugin's pose; untick **Gesture Poses** to play none.

**On Gesture** fires as one starts, the place to show what changes hands: in the demo the glowcap
or token appears in the giver's hand, and moves to the taker's at **Contact Time**. The player's
character needs its own Gesture Component for other players to see its gestures; without one,
the plugin adds one that plays on the local screen only.

## Stage a talk

With **Talk Camera** on (the default), a talk has a camera of its own. It frames the player and the
one they talk to side by side for the first line, cuts close to whoever speaks, and goes over the
player's shoulder for choices; bars close in above and below, and a soft light falls on the face
it frames. When the talk ends, the camera blends back to the player's own. The speakers turn to
whoever speaks, and each line starts with a movement of the hand (the **Talk** gesture).

A script picks the next line's shot:

```text
do cam two
Mira: Ah, a visitor.
do cam close Pip
Pip: And mind the jars!
do cam wide
do cam GateCam
```

- `close`, `two`, `over` and `wide` frame the talk's speakers; `close Pip` frames Pip, not the one
  talked to; `auto` hands the shots back to the talk.
- A name alone is a camera you placed in the level, found by a tag you give it in its **Actor
  Tags** (a packaged game doesn't keep the names the Outliner shows).
- `do play /Game/Cinematics/LS_GateOpens` plays a Level Sequence, or `do play GateSequence` a Level
  Sequence Actor in the level, found by its tag the same way; the talk waits for it to end, and
  Continue skips to its end.

The shots aim at the `head` bone of each speaker's skeletal mesh, or at eye height without one.
**Camera Blend In** and **Out**, **Talk Light**, **Letterbox** and **Talk Gestures** are in
**Project Settings > Plugins > Quest & Dialogue**; untick **Talk Camera** to keep the player's own
camera, as before 2.2. Each speaker's **Turn In Talk** turns them, or leaves them be.

## Several speakers in one talk

Give each speaker a **Speaker Id** on their Speaker Component, the id their lines go under:

```text
speaker Mira: Mira the Herbalist
speaker Pip: Pip

Mira: Ah, a visitor.
do anim Pip Wave
Pip: Hello!
```

Talking to Mira casts everyone within **Cast Radius** (15 m) whose Speaker Id the script has lines
for: Pip says his own lines, the camera cuts to him, and the others turn to him. A line under an
id nobody near has is said by the one talked to. `Player` is the player's own character.

Pip has no **Dialogue** of his own: a speaker with neither a Dialogue nor a **Talk Event Tag** only
joins others' talks. The talk key passes him by for Mira, and his glint stays hidden.

`do anim Speaker Animation` plays one of the gestures every speaker has (**Nod**, **Shake**,
**Wave**, **Shrug**, **Point**, **Bow**, **Think**), a montage by its path
(`do anim Pip /Game/Anims/AM_Juggle`), or one of the speaker's own **Animations**, a list of
montages by name on the Speaker Component.

## Add voice lines

Put the sound asset's path after the line:

```text
Bram: Clear the wolves from the road. | voice=/Game/Voice/Bram_Wolves
```

The line moves on when the sound ends, and the player can skip it; a line with options waits for
the choice. The import checks that each path is a sound asset.

A line without a voice types out with a babble, the settings' **Type Sound**, played at each
speaker's **Voice Pitch**: set it lower for Bram, higher for Pip, or 0 for none. Clear **Type
Sound** for silent typing, or set **Type Speed** to 0 to show lines whole.

## Reread a missed line

At an untimed choice, let the player check the last ten spoken lines and
return to the same reply. Each line keeps the text the player heard, even
if the value behind a clue changes. Closing the conversation clears the list.

{% include figure.html src="history.png" alt="Conversation history shows the key at gate 7 and a later patrol at gate 12." caption="The gate number changed during the conversation. The earlier clue still points to gate 7." %}

**Requires a C++ project.** [Download Dialogue with History 0.1.1](/docs/quest-dialogue/Readback.zip).
This optional C++ example replaces the dialogue widget project-wide.
We tested it in the Windows editor with UE 5.6.1, Quest & Dialogue 2.4.0,
one local player and the standard layout.

1. Note the current **Dialogue Widget** in **Project Settings > Plugins >
   Quest & Dialogue > UI**. Close Unreal. Leave Quest & Dialogue where
   you installed it, including if you installed it into the engine through Fab.
2. Extract the ZIP into your project's Plugins folder. Check for
   `Plugins/Readback/Readback.uplugin`. Build the project's Win64
   Development Editor target and reopen Unreal.
3. Set **Dialogue Widget** to **Dialogue with History** and save.
   At an untimed choice, wait for the text to finish appearing. Use the
   arrows or D-pad to focus a reply. Press **H**, press **Y** on a gamepad
   or click **History**. Use the same control to return to that reply.

To remove the example, restore the original widget setting (**None** for
the default layout). Save, close Unreal, remove `Plugins/Readback` from
your project and rebuild.

## Give the UI your own look

1. Make a Widget Blueprint and pick **QDDialogueWidget** as its parent class (or
   **QDQuestLogWidget**, **QDTrackerWidget**, **QDNoticeWidget**).
2. In the Designer, lay it out as you like and give the widgets the plugin should fill these
   names:

    | Widget | Name | Type |
    |---|---|---|
    | Dialogue | `SpeakerText`, `LineText` | Text |
    | | `RichLineText` | Rich Text, in place of `LineText` |
    | | `PortraitImage` | Image |
    | | `PortraitFrame` | any |
    | | `ChoiceBox` | panel |
    | | `TimerBar` | Progress Bar |
    | | `ContinueHint` | any |
    | Quest log | `QuestList`, `ObjectiveList`, `PastList`, `StateMark` | panel |
    | | `TitleText`, `ChapterText`, `StateText`, `DescriptionText`, `StageText` | Text |
    | | `PictureImage` | Image |
    | | `PictureFrame` | any |
    | | `TrackButton`, `AbandonButton` | Button |
    | Tracker | `TrackedList`, `QuestList` | panel |
    | Notices | `KindText`, `TitleText`, `DetailText` | Text |

    A panel is a Vertical Box or the like; `ChoiceBox` gets a button per option, and
    `ContinueHint` shows while a line waits. A frame hides with its image when the speaker has no
    portrait or the quest no picture. Each is optional: leave out what you don't show.

3. Set your Widget Blueprint in **Project Settings > Plugins > Quest & Dialogue**.

To draw lines entirely your own way, override **Show Line** in the dialogue widget and call
**Continue** and **Choose**; in the log and tracker, override **Refresh**; in the notices, **Show
Notice**. Every name is in the
[reference](reference.md#ui).

## Show what the player can talk to

A **QD Glint** is a small sparkle on whatever the player can talk to or pick up. The demo's people
carry one by the shoulder, and its mushrooms one over the cap.

1. In the Blueprint of the NPC or item, click **Add** and search `QD Glint`.
2. Move it to where it should shine. Set **Range** to the distance it should show from.
3. When the thing can't be used any more, such as an item picked up, call **Set Glint On** with
   it unticked; tick it again when it can.

While the player talks to someone, that one's glint hides, and it comes back when the talk ends.
A speaker the player can't talk to, one that only [joins others' talks](#several-speakers-in-one-talk),
shows none.

To turn glints off, untick the component's **Glint On** for one, or **Glints** in **Project
Settings > Plugins > Quest & Dialogue** for the whole game. In play, **Set Glints Shown** on the
**Dialogue Subsystem** turns them all on or off, for an options menu.

## Save quests with your own save game

1. Add a **QD Save Data** variable to your SaveGame Blueprint.
2. On the server, call **Get Quest Component** for the player, then **Get Save Data**. Assign the result to that variable before writing the save.
3. When loading, wait for the player’s PlayerState and Quest Component. Restore any game state that your quest listeners read, then call **Load Save Data** on the server.
4. Refresh quest displays in **On Quests Restored**. Use **On Quest State Changed** for new rewards. Loading a completed quest won’t replay its completion.

```cpp
// saving
SaveGame->Quests = UQDLibrary::GetQuestComponent(PlayerController)->GetSaveData();
// loading, on the server
UQDLibrary::GetQuestComponent(PlayerController)->LoadSaveData(SaveGame->Quests);
```

A game without a save game of its own calls **Save Quests To Slot** and **Load Quests From Slot**
instead.

## Make it work in co-op

Each player has their own quests, on the server, replicated to that player alone.

| Call | Where |
|---|---|
| Report Quest Event, Start Quest, Track Quest | the server, or the owning player’s machine when client requests are enabled |
| Set Quest Bag, Refresh Deliveries, Hand In Objective, Load Save Data, rewards | the server only |
| Start Dialogue, the UI | the player's own machine |
| Queries such as Get Quest State | either; the player's machine sees changes a round trip later |

In [Taking turns with Ada](/docs/npc-daily-life/dialogue/), the guest reads
Ada’s line while the host sees she’s busy. This example uses the separately
sold **NPC Behavior & Daily Life System**.

For a party objective, loop over the Game State’s **Player Array** on the server. Check membership
and call **Report Quest Event** once on each participating player’s component. In a two-player
test, compare both quest logs before and after the event.

> [!NOTE]
> **Accept Client Requests** is on by default. For server-controlled progression, turn it off and
> handle quest changes on the server. Client dialogue actions that change quests and the local
> track and abandon controls then need your own server logic. [Multiplayer](reference.md#multiplayer)
> lists the affected calls.

## Translate the dialogue

Every line, option and speaker name in a script, and every quest's text, is localisable. In
**Tools > Localization Dashboard**, add a gather from packages that covers your quest and
dialogue folders, then gather, translate and compile as for the rest of your game. How script
lines are keyed is in [Dialogue scripts](script.md#localisation).
