---
layout: guide
title: "Reference · RPG Skill Tree & XP System"
nav: Reference
order: 7
permalink: /docs/progression-skill-tree/reference/
description: "Every Blueprint node, event and setting of RPG Skill Tree & XP System: tracks, skill trees, rewards, stats, UI, save, multiplayer and debugging."
---

# Reference

Every Blueprint node, event and setting of RPG Skill Tree & XP System. The
[quickstart](quickstart.md) walks through a first track and tree, and the [how-tos](how-to.md)
answer the common tasks.

## Settings

**Project Settings > Plugins > RPG Skill Tree & XP System**.

| Setting | Default | What it does |
|---|---|---|
| Add Components | on | Gives each PlayerState the server makes a Progression Component, and a Stat Component unless it has one, before its Begin Play, so a new PlayerState after travel gets them too. Not when the PlayerState class, or the game mode's Player Controller Class, has a Progression Component of its own. Turn it off if you put the components on the pawn or add them yourself. |
| Default Trees | none | The trees every component added this way starts with. |
| Default Attribute Sets | none | The [attribute sets](#attribute-sets) every component added this way starts with. |
| Tree Action | `IA_SkillTree` | Opens the points screen on the tree screen, and closes it. Clear it if your game calls **Toggle Tree** itself. |
| Attribute Action | `IA_Attributes` | Opens the points screen on the attribute screen, and closes it. Clear it if your game calls **Toggle Attributes** itself. |
| Input Context | `IMC_Progression` (K and C, gamepad View and Menu) | The mapping context added for every local player, which holds the actions' keys. Clear it if your own context maps the actions. |
| Input Context Priority | 1 | That context's priority. |
| Tree Widget, Attribute Widget, Hud Widget | the plugin's own | Your [own widgets](#ui). |
| Percent Stats | `CritChance`, `DoubleYield` (the demo's) | Stats kept as a fraction, which the screens show as a percent: a reward of 0.05 to one reads +5%. |
| Show Hud | on | Shows the XP bars and the level-up toast. |
| Manage Input Mode | on | While the tree or attribute screen is open, input goes to the UI and the cursor shows. On closing, input goes to the game only and the cursor is as it was. Turn it off if your game handles input modes itself. |
| Glints | on | Every [PT Glint](#glint) shown; off hides them all. |
| Glint Material | `M_PTGlint` | The glints' look: a material with **Color** and **Phase** parameters, drawn as a sprite. |
| Tree Theme | Dark | The look of a tree whose own **Theme** is Default: **Dark** (glowing lines on dark glass), **Parchment** (ink on a worn page) or **Neon** (bright tubes on a black grid). |
| Level Up Sound, Learn Sound | the plugin's own | Played with the level-up toast, and on the tree screen as picks are learned. None is silent. |
| Gamepad Confirm Hold | 0 | Above 0, a gamepad learns the tree screen's picks by holding the right trigger this many seconds, a bar filling under Confirm; 0 is a press. <kbd>Enter</kbd> and the mouse confirm at once. |

The actions and context are in the plugin's `Input` folder ([shown](install.md#enable-it-in-your-project)
with the plugin's content). To change keys, copy the context into your project, edit the copy, and set
it here.

## Tracks

A track is something a player levels up in by XP: a character level, a skill, a class. It is a
data asset (**Content Browser > Gameplay > Progression Track**).

| Field | Default | What it is |
|---|---|---|
| Display Name | | The track's name on its XP bar, its level-up toast and a node's "Hero level 2" requirement. |
| Description | | Yours to show; the plugin's widgets don't. |
| Icon | | On the XP bar. |
| Color | teal | The HUD's colour for the track: its name, XP bar and level-up toast. The tree screen uses its trees' own. |
| Max Level | 20 | The cap. On reaching it the XP goes to 0, and XP given after is ignored, with no On XP Gained. |
| Level XP | | The XP from each level to the next: the first entry is level 1 to 2. Shorter than the levels to the cap, its last entry is used for the rest. |
| Level Curve | | Used when Level XP is empty: a float curve of the XP from level X to the next. |
| Base XP, Growth | 100, 1.5 | Used without a table or curve: level X to the next takes Base XP × X ^ Growth, rounded (100, 283, 520...). |
| Starting Points | 1 | Points at level 1. |
| Points Per Level | 1 | Points each level up gives. |
| Level Rewards | | What reaching a **Level** (2 or more) gives besides its points: **Extra Points** and [rewards](#rewards). They are kept while the player is at that level or above. |
| Source Multipliers | | XP whose source tag is one of these, or under one, is multiplied by its number. The most specific tag counts: `XP.Kill.Boss` 2 beats `XP.Kill` 1.5. |
| Multiplier Stat | | A [stat](#stat-component) that multiplies every gain, for rested XP, a perk or an event weekend. Without a base value of its own it counts from 1: a +0.5 **Add** perk alone makes 1.5, a +1 **Multiply** weekend doubles. |
| Reveal Tag | | Hidden on the screens and the HUD until the player holds this tag; it gains XP meanwhile. None is always shown. |
| Death XP Loss | 0 | What **Apply Death** takes, as a share of the XP from the player's level to the next: 0.25 is a quarter of a level. |
| Death Delevels | off | Off, the loss stops at the start of the level. On, it goes down levels, never below what the learned nodes spent. |
| Death Loss Stat | | A stat that multiplies the loss, counted from 1 as Multiplier Stat is: a -0.5 perk halves it. |

A gain is rounded to whole XP after its multipliers, so one that rounds to 0 gives nothing. Saving a
track checks it: no Display Name, a Level XP shorter than the levels to the cap, and a level
reward past the cap are warnings; a Level XP entry of 0 or less is an error.

| Node (on the track) | What it does |
|---|---|
| Get XP To Next Level (Level) | The XP from that level to the next; 0 at the cap. |
| Get Points At Level (Level) | Every point the levels up to that one give. |
| Get Source Multiplier (Source) | What XP from that source is multiplied by. |

## Skill trees

A skill tree is a data asset too (**Content Browser > Gameplay > Skill Tree**). Its nodes cost its
track's points and can require its track's level.

| Field | What it is |
|---|---|
| Display Name | The tree's heading on the tree screen. |
| Track | Whose points its nodes cost. |
| Color | The tree screen's colour for the tree's heading, XP bar, links, available nodes and Learn button, teal unless set. Learned nodes are its theme's gold. |
| Theme | Its look on the tree screen: **Dark**, **Parchment** or **Neon**; **Default** is the settings' **Tree Theme**. |
| Nodes | The nodes, below. |
| Respec Cost Stat | A stat a [respec](#progression-component) takes its price from, such as `Gold`. None makes every respec free, whatever the cost per point. |
| Respec Cost Per Point | How much of that stat each point given back costs. |

Each node:

| Field | What it is |
|---|---|
| Id | Its name, unique in the tree. Saves, requirements and Blueprint nodes use it. Renaming it loses that node in old saves. |
| Name, Description, Icon | Shown on the tree screen. |
| Position | Column and row on the tree screen, from the top left. |
| Max Rank | How many times it can be learned; 1 by default. |
| Cost | Points per rank; 1 by default. |
| Cost Stat, Cost Stat Amount | A stat each rank also costs, taken from the base of the player's Stat Component: `Gold` and 25. A respec doesn't give it back. |
| Required Nodes | Nodes of this tree that need at least one rank first. |
| Required Level | The track's level needed. 0 or 1 is none. |
| Required Tags | Gameplay tags the player must hold: given by rewards, by **Add Tag** (from a quest, say), or by the player's ability system. |
| Exclusive Group | Of the nodes sharing a group, only one can be learned: a choice between two paths. |
| Check | Your own rule, a Blueprint of **PT Node Check** ([how](how-to.md#make-a-node-cost-gold-or-pass-your-own-check)): the node is learned only while it passes. |
| Reveal Tag | Hidden on the tree screen, and not to be learned, until the player holds this tag. None is always shown. |
| Rewards | What each rank gives ([rewards](#rewards)). |

A node is **Locked** (its requirements aren't met), **Available** (they are; points may still be
short), **Owned** (learned, more ranks to go) or **Maxed**.

The tree's Details panel opens with a **Preview** of the tree as the screen lays it out, and a
check under it, both redrawn as you edit. The check lists every error and warning, or reads "Every
node can be learned." when there are none. Saving runs the same check into the Message Log:

- errors: no Track, a node with no Id or one used twice, a node requiring itself or naming no node,
  and a node no one can ever learn (a cycle, requiring both of a group, a level past the cap);
- warnings, which stop nothing: two nodes in one cell, a tree or node without a name, and a tree
  that costs more points than its track can give.

The check follows the whole chain. If C needs B and B needs A, putting A and C in
the same exclusive group makes C unreachable.

{% include figure.html src="combat-tree.png" alt="The nine Combat skills branch from Strong Arm. Iron Skin and Vitality share the Body group. A warning compares 16 points of skills with the 10 points available." caption="The warning is intentional. Players can reach the level cap and still have to choose which skills to learn." %}
{% include figure.html src="combat.png" alt="Quick Jab’s required node is StrongArm. Its reward applies a −0.15 multiplier adjustment to PunchTime." caption="Quick Jab requires Strong Arm and reduces the delay between punches by 15% per rank." %}

| Node (on the tree) | What it does |
|---|---|
| Get Node (Node Id) | The node's fields; false if the tree has no such node. |

## Rewards

Nodes and levels give rewards. A node's count once per rank; a level's are kept while the player is
at it or above. Unlearning or losing the level takes them back, all but a buff, which runs out its
time.

| Type | What it gives |
|---|---|
| Tag | **Tag**, held while the reward is. Other nodes can require it, and **Has Tag** reads it. |
| Stat | A modifier on **Stat** of the player's [Stat Component](#stat-component): **Op** **Add** adds **Value** a rank, **Multiply** adds **Value** × 100% a rank (0.1 is +10%). |
| Effect | The Gameplay Effect **Effect**, applied to the player's ability system at the rank as its level. |
| Ability | The Gameplay Ability **Ability**, granted at the rank as its level. |
| Event | Calls **On Reward Event** with **Event** and the rank; rank 0 when it is lost. For anything else your game does. |
| Buff | The [buff](#buffs) **Buff**, each time the reward is gained: a rank learned, a level reached. Loading a save doesn't give it again. |

Effect and Ability rewards need an Ability System Component where the Gameplay Ability System
usually puts it: on the PlayerState or its pawn, for a Progression Component on the PlayerState;
on the pawn, for one on the pawn. Projects without an Ability System Component can use Stat, Tag, Event and Buff rewards.

## Attribute Sets

An attribute set holds attributes a player puts points into, the points coming from its tracks'
levels. It is a data asset (**Content Browser > Gameplay > Attribute Set**), and a player has the
sets of the [settings](#settings)' Default Attribute Sets, of their component's **Attribute Sets**
and of **Add Attribute Set**.

| Field | Default | What it is |
|---|---|---|
| Display Name | | The set's heading on the attribute screen. |
| Color | teal | The attribute screen's colour for the set's heading, points and pending points. |
| Attributes | | The attributes, below. |
| Tracks | | Whose levels give points: every level past the first of any of them gives Points Per Level. |
| Starting Points | 0 | Points before any level. |
| Points Per Level | 1 | |
| Respec Cost Stat, Respec Cost Per Point | none, 0 | As a tree's: the stat a respec of the set takes its price from, and how much per point. |

Each attribute:

| Field | What it is |
|---|---|
| Id | Its name, unique in the set, for saves and Blueprint nodes. Renaming it loses its points in old saves. |
| Name, Description, Icon | Shown on the attribute screen. |
| Max Points | The most points it takes; 0 is no cap. |
| Rewards | What each point gives, as a node's rank does: a Stat reward's Value counts once a point, an Effect or Ability takes the points as its level. A Stat reward's source is `Set.Attribute`. |

Saving a set checks it: no Tracks and no Starting Points is an error, as are an attribute with no
Id or one used twice; no names and an attribute with no rewards are warnings.

## Progression Component

A player's XP, levels, trees and learned nodes. It is on the PlayerState by default
([settings](#settings)); it can also go on the PlayerController or the pawn. **Get Progression
Component** finds it from any of the three.

Tracks:

| Node | What it does |
|---|---|
| Add XP (Track, Amount, Source) | Server only. Gives XP, multiplied by the track's Source Multipliers and Multiplier Stat, and levels up as far as it reaches. **Source** is an optional gameplay tag saying where it came from. |
| Set Level (Track, Level) | Server only. Sets the level, with no XP into it. Rewards follow. |
| Add Points (Track, Points) | Server only. Points beyond what levels give; negative takes them away. |
| Get Tracks | Every track the player has, with level, XP and bonus points. |
| Get Level (Track) | 1 for a track the player isn't in yet. |
| Get XP (Track) | XP into the current level. |
| Get XP To Next Level (Track) | 0 at the cap. |
| Get Level Progress (Track) | 0 to 1 through the current level, 1 at the cap: for a bar. |
| Get Points (Track) | Points not yet spent in the track's trees. |
| Get Spent Points (Track) | Points spent. |
| Remove XP (Track, Amount, Delevels) | Server only. Takes XP, down to the start of the level, or with **Delevels** down levels too, never below what the track's learned nodes spent. |
| Apply Death | Server only. Each track's **Death XP Loss**, taken as the track says: call it when the player dies. |
| Is Track Revealed (Track) | Whether the screens and the HUD show it: it has no Reveal Tag, or the player holds it. |

Trees and nodes:

| Node | What it does |
|---|---|
| Add Tree (Tree) | Server only. A tree the player can learn from, with its track. |
| Get Trees | The player's trees. |
| Learn Node (Tree, Node) | One more rank, for its cost. Called on a client, it asks the server. A refusal calls **On Node Refused** with the reason. |
| Can Learn Node (Tree, Node) | Whether Learn Node would; if not, **Reason** says what is missing, a line each. |
| Get Node Requirements (Tree, Node) | Each requirement and the cost, met or not: a tooltip's checklist. |
| Get Node Rank (Tree, Node) | 0 if not learned. |
| Get Node State (Tree, Node) | Locked, Available, Owned or Maxed. |
| Is Node Revealed (Tree, Node) | Whether the tree screen shows it: it has no Reveal Tag, or the player holds it. |
| Get Learned Nodes | Every learned node of every tree, with its rank. |
| Add Pending Node (Tree, Node) | A rank picked, pending until confirmed, if Can Learn Node allows it with the picks already made. A refusal calls **On Node Refused** with the reason. |
| Remove Pending Node (Tree, Node) | The node's last pick undone, and the picks that needed it. |
| Confirm Pending Nodes | Learns the picks in the order made. Called on a client, it asks the server once. |
| Clear Pending Nodes (Tree) | Drops the tree's picks, or every pick when none is given. |
| Get Pending Node Rank (Tree, Node), Get Pending Nodes | The ranks picked of the node; every pick. |
| Get Pending Node Points (Track) | The points the picks take from the track, or from every track when none is given. |
| Get Stat With Picks (Stat, Extra Tree, Extra Node) | The value after all queued skill ranks, including stat costs. The two optional pins preview one additional rank without checking eligibility. Excludes pending attributes, events, buffs and GAS effects. |
| Get Pending Stat Cost (Stat) | What the picks take of a stat, by their nodes' Cost Stat. |
| Respec Node (Tree, Node) | Unlearns every rank of the node, giving its points back, for the tree's respec cost. Refused while a learned node requires it. It drops the tree's picks first, as Respec Tree does. |
| Respec Tree (Tree) | Refunds one tree, or all trees if left empty. Checks the total price for each cost stat first. If any balance is insufficient the learned ranks remain and **On Node Refused** fires with Node None. |
| Respec Rank (Tree, Node) | Unlearns the node's last rank, giving its points back, for one rank's respec cost. Refused for the last rank while a learned node requires it. It drops the tree's picks first. |
| Can Respec Node (Tree, Node), Can Respec Rank (Tree, Node) | Whether Respec Node or Respec Rank would, and if not why. |
| Get Respec Cost (Tree, Node) | What a respec of the node, or of the whole tree without one, takes from the tree's Respec Cost Stat, 0 when the tree has none. |
| Get Respec Costs (Tree) | Returns a map from each currency stat to its total fee. Leave Tree empty to price a reset across all trees. |
| Set Node Rank (Tree, Node, Rank) | Server only. Sets a rank whatever it requires, and adds the tree to the player's: for cheats, tests and your own rules. Its cost still counts as spent, so **Get Points** can go below 0. |

Ranks picked on the tree screen are **pending** on the player's own machine until confirmed, as
attribute points are. **Get Node State**, **Can Learn Node** and **Get Node Requirements** count
them as learned, their points as spent, with **With Picks** ticked.

Attributes. Points chosen on the attribute screen are **pending** on the player's own machine
until confirmed; the rest are the server's, as learned nodes are.

| Node | What it does |
|---|---|
| Add Attribute Set (Set) | Server only. A set the player can put points into. |
| Get Attribute Sets | The player's sets. |
| Get Attribute Points (Set) | Points not yet spent in the set. |
| Get Earned Attribute Points (Set) | Every point its tracks' levels and Add Attribute Points have given. |
| Get Attribute Value (Set, Attribute) | The points in the attribute. |
| Add Attribute Points (Set, Points) | Server only. Points beyond what levels give; negative takes them away. |
| Can Add Attribute Point (Set, Attribute, Reason) | Whether one more pending point fits: points left and the attribute's Max Points, after those already pending. |
| Add Pending Point, Remove Pending Point (Set, Attribute) | One point more or fewer chosen; false when it can't be. |
| Get Pending Points (Set, Attribute), Get Pending Total (Set) | The points chosen, of the attribute or of the set (of every set without one). |
| Confirm Pending Points (Set) | Spends the set's pending points together. Called on a client, it asks the server, and they show as pending until the answer comes. |
| Clear Pending Points (Set) | Drops them, of the set or of every set. |
| Spend Attribute Points (Set, Points) | Spends a batch at once, without the pending step. The server checks the whole batch: a refusal spends none of it. |
| Get Stat With Pending (Stat) | The stat after spending pending **attribute** points. Use **Get Stat With Picks** for skill ranks. |
| Respec Attributes (Set) | Takes back every point of the set, or of every set when none is given, for the set's respec cost. |
| Can Respec Attributes (Set, Reason) | Whether it would, and if not why. |
| Get Attribute Respec Cost (Set) | What it takes from the set's Respec Cost Stat. |
| Set Attribute Value (Set, Attribute, Points) | Server only. Sets the points whatever is left, up to Max Points: for cheats, tests and your own rules. |

Tags:

| Node | What it does |
|---|---|
| Add Tag, Remove Tag (Tag) | Server only. A tag for node requirements, from a quest or anything else. |
| Has Tag (Tag) | Held by a reward, Add Tag or the player's ability system; a parent tag matches its children. |
| Get Tags | Those of rewards and Add Tag. |
| Get Stat Component | The [Stat Component](#stat-component) beside it. |

Gates and once-only XP:

| Node | What it does |
|---|---|
| Passes Gate (Gate, Reason) | Whether the player meets a [level gate](#level-gate); if not, **Reason** says what is missing ("Needs Agility 3"), or the gate's own Reason. |
| Has Claimed (Id) | Whether a once-only [XP Source](#xp-source) has given this player its XP. |
| Claim (Id) | Server only. Marks a once-only source given; false if it already was. Saved with the progress. |

| Field | What it is |
|---|---|
| Trees | The trees the player starts with, besides the settings' Default Trees. |
| Attribute Sets | The attribute sets the player starts with, besides the settings' Default Attribute Sets. |
| Accept Client Requests | On by default. Off, Learn Node and tree respecs called on a client are ignored, confirmed picks, attribute points and attribute respecs refused (what was pending dropped), and only your server code changes progress. |

## Events

On the Progression Component, each on the server and the owning player's machine. Gameplay that
an event starts, such as turning on an ability, goes behind **Switch Has Authority**, or it
happens twice in multiplayer.

| Event | When |
|---|---|
| On XP Gained (Track, Amount, Source) | XP was added, after multipliers. |
| On Level Changed (Track, New Level, Old Level) | A level up or a level set. Old Level is 0 when the track is first seen or a save is loaded, so a load shows no level-up. |
| On Points Changed (Track, Points) | The track's unspent points changed. |
| On Node Rank Changed (Tree, Node, New Rank, Old Rank) | A node was learned or unlearned. |
| On Node Refused (Tree, Node, Reason) | Learning or a respec was refused, on the server and the player asking. |
| On Attribute Changed (Set, Attribute, New Points, Old Points) | Points were spent in an attribute or taken back. |
| On Attribute Refused (Set, Attribute, Reason) | Spending or a respec of attributes was refused, on the server and the player asking; Attribute is None for a whole set's. |
| On Reward Event (Event, Rank) | An Event reward's rank changed; 0 is lost. |
| On XP Lost (Track, Amount) | XP was taken by Remove XP or Apply Death. |
| On Progress Changed | After any change at all: the place to refresh UI. |

## Stat Component

Named numbers for a game without the Gameplay Ability System: speed, damage, gold. Each stat is a
base value and modifiers, read as (base + adds) × (1 + multiplies). Stat rewards are modifiers on
it. Stat rewards, Multiplier Stats and respec prices use the one on the Progression Component's own
actor, which makes one there for a Stat reward when there is none: keep the two on the same actor.
The server changes it and it replicates to every machine.

| Node | What it does |
|---|---|
| Get Stat (Stat) | The stat with its modifiers; 0 for one it doesn't have. |
| Get Base Stat (Stat) | The value before modifiers. This is the available balance for node prices and respec fees. |
| Has Stat (Stat) | Whether it has a base value or a modifier. |
| Get Stat Names | Every stat it has. |
| Get Modifiers | Every modifier, with its source: a node's is `Tree.Node`, an attribute's `Set.Attribute`, a level reward's `Track.L<level>`. |
| Set Base Stat (Stat, Value) | Server only. |
| Add To Base Stat (Stat, Delta) | Server only. A negative Delta spends, as gold for a respec. |
| Add Modifier (Stat, Op, Value, Source) | Server only. **Source** names whose it is. |
| Remove Modifiers (Source) | Server only. Every modifier of that source. |

| Field or event | What it is |
|---|---|
| Base Stats | The stats it starts with. |
| On Stat Changed (Stat, New Value, Old Value) | A stat's value changed, on every machine. |

## Buffs

A **Progression Buff** (**Content Browser > Gameplay > Progression Buff**) changes stats for a
while, without the Gameplay Ability System: a blessing, a potion, a song. The player's Stat
Component holds it, the HUD shows its icon with its time left, it replicates with the stats, and a
save keeps it with its time left.

| Field | Default | What it is |
|---|---|---|
| Display Name, Description, Icon | | Shown on the HUD and in a Buff reward's line. |
| Color | gold | The ring round its icon on the HUD. |
| Modifiers | | Each a **Stat**, an **Op** and a **Value** per stack, as a [Stat reward](#rewards). |
| Duration | 30 s | How long it lasts; 0 lasts until **Remove Buff**. |
| Duration Stat | | A stat that multiplies the duration, counted from 1: +0.5 is half as long again. |
| Max Stacks | 1 | How many times it can be held at once. |
| Stacks Stat | | A stat added to Max Stacks: a node that lets it stack once more. |
| Stack Refreshes | on | Each stack added starts the time again; off, the time runs from the first. |

On the Stat Component:

| Node or event | What it does |
|---|---|
| Add Buff (Buff, Stacks) | Server only. Stacks more of it, up to its most, the time started again unless **Stack Refreshes** is off. |
| Remove Buff (Buff, Stacks) | Server only. Takes stacks off, or all of it for 0. |
| Get Buffs | Every buff held, with its stacks, duration and end. |
| Get Buff Stacks (Buff), Get Buff Time Left (Buff) | 0 for one it hasn't; a buff without an end has 0 time left. |
| Get Buff Max Stacks (Buff) | Max Stacks with its Stacks Stat. |
| On Buffs Changed | A buff was added, stacked, refreshed or ran out, on every machine. |

## XP Source

A component that gives XP for what a player does to the actor it's on, on the server. **Pickup**
and **Enter** give by themselves when a player's pawn overlaps the actor (it needs a collision that
overlaps pawns, with **Generate Overlap Events**); **Kill** and **Use** wait for your call.

| Field | Default | What it is |
|---|---|---|
| Track, XP | 10 | What it gives. |
| Source | | The XP's [source tag](#tracks), which the track's Source Multipliers read. |
| Trigger | Use | **Kill**: **Give Kill** gives it, split by the damage each player dealt. **Pickup**: a player's pawn touching it; your game removes the item. **Use**: **Give**, when a player uses it. **Enter**: a player's pawn entering it, a place found. |
| Once | off | Once per player ever, kept in their save; off, each time. |
| Once Id | | What a once-only source is saved by. None is the actor's name in its level, which a placed actor keeps; give spawned ones an Id. |
| Repeat Delay | 0 | Seconds before it gives the same player XP again. |
| Share Radius | 0 | Above 0, what a player earns is split evenly with their party: by default the players whose pawns are this near. |

| Node or event | What it does |
|---|---|
| Give (Player) | Runs on the server. Returns 0 on refusal or the source’s configured XP before sharing and multipliers. |
| Give Kill (Killer) | Server only. The XP split by the damage each player dealt, the killer taking all of it if none was counted. |
| Add Damage (Player, Damage) | Server only. Damage a player dealt, for Give Kill. Damage the actor takes through **Apply Damage** is counted by itself. |
| Can Give (Player) | Checks eligibility for the source. A client can use it for a prompt. Only the server knows whether Repeat Delay has expired. |
| Find Party (Player) | Who shares a player's XP, the player among them: override it in a Blueprint child for your game's own parties. |
| On XP Given (Player, XP) | Reports each player’s share before track multipliers. Use **On XP Gained** on the Progression Component for the amount credited. |

## Level Gate

A component that locks what it's on, a door, an area, a chest, behind a track's level, tags or a
node. Your game asks it before opening, and shows the reason at the thing.

| Field | What it is |
|---|---|
| Track, Level | The track's level needed. |
| Tags | Gameplay tags the player must hold, as a node's Required Tags. |
| Tree, Node | A node that must be learned. |
| Reason | Said instead of what the plugin writes ("Needs Agility 3"): "The lock is too stiff". |
| Push Out, Push Speed | A player's pawn that can't pass is pushed back out of the actor's overlap, at 600 cm/s: an area closed to them. |

Each part set must be met. The reason lists what is missing, a part a line: "Needs Agility 3",
"Needs Lockpick".

| Node or event | What it does |
|---|---|
| Can Pass (Player, Reason) | Whether the player passes, and if not why. It reads the player's progress, so it answers on the server and on the player's own machine. |
| Try Pass (Player) | Can Pass, then **On Passed** or **On Refused** with the reason. |

## Other nodes

| Node | What it does |
|---|---|
| Get Progression Component (Actor) | The player's Progression Component, from the actor or its PlayerState, Controller or Pawn. |
| Get Stat Component (Actor) | The player's Stat Component, found the same way. |
| Get Progression UI (Player) | The local player's [UI subsystem](#ui). |
| Describe Reward (Reward, Rank) | A reward in words, as the tree screen shows it: "+8% RunSpeed per rank", "Grants GA_Dash". Rank 0 is per rank. |
| Check Gate (Player, Gate, Reason) | Passes Gate from any of the player's actors: a gate kept as a variable, such as an item's. False without a Progression Component. |
| Describe Stat Change (Stat, Op, Value) | A change to a stat as the screens show it: "+4", or "+5%" for a Multiply or one of the **Percent Stats**. |
| Find Track, Find Tree (Name Or Path) | A track or tree asset by name (`TK_Hero`) or path, loaded. None if there is none, or several share the name. |
| Save Progress To Slot, Load Progress From Slot | [Save](#save). |

## UI

The plugin shows three widgets for each local player, the last two the tabs of one points screen:

- the **HUD**: a bar for each revealed track at the top left with its level, lit with "+XP" as XP
  comes in (and "−XP" as it is lost), the player's buffs under them with their stacks and time
  left, and a toast at the top on a level up, with the points it gave and a glow in the track's
  colour. Gains in one track less than 2.5 s apart add up on the bar: three boxes of 60 in a row
  show "+180 XP". It is cleared while the points screen is open;
- the **tree screen**: the whole window, the player's trees side by side on a backdrop under their
  tracks' levels, XP and points, with the selected node's details on the right: its stat, effect
  and ability rewards (say what its tags and events do in its Description), a checklist of its
  requirements and costs, and a preview of direct stat rewards. A pick reserves points until
  you confirm. Undoing a pick also undoes picks that need it. A locked node explains what is
  missing. Links light up when the player meets a requirement.
- the **attribute screen**: a set's attributes, each with its points as pips, the pending ones in
  the set's colour, and the selected attribute's details on the right: its stats now and after the
  pending points, and the Add, Undo a point, Confirm and Respec buttons. Closing it drops what isn't
  confirmed.

Above the screen, the other tab's title switches to it, as do **Q** and **E** and the gamepad's
bumpers, keeping what is pending; it shows when the player has both trees and attribute sets.
Closing the screen drops what isn't confirmed.

The tree screen takes the mouse (hovering selects, a click picks, a right-click takes a point
back, the wheel zooms about the cursor, a left drag off the nodes moves the trees), the keyboard
(arrows move, **Space** or **+** picks, **Backspace** or **-** takes a point back, **Enter**
confirms, **R** respecs every tree, **Esc** or the Tree Action's key closes) and the gamepad (the
left stick moves, **A** picks, **X** takes a point back, the right trigger confirms, held when
**Gamepad Confirm Hold** is set, **Y** respecs every tree, **B** or **View** closes, the right
stick moves the trees, zooming with the left trigger held, and its press zooms). Taking a point
back undoes the last pick, else respecs the node's last learned rank.

The attribute screen keeps the tree screen's rule: it takes the mouse (hovering selects, **+** and
**-** on a row give and take a point), the keyboard (up and down select, **+**, **Space** or right
adds a point, **-**, **Backspace** or left takes one back, **Enter** confirms, **R** respecs, **Esc**
or the Attribute Action's key closes) and the gamepad (up and down select, **A** or right adds,
**X** or left takes back, the right trigger confirms, **Y** respecs, **B** or **Menu** closes, the
left trigger changes set).

**Get Progression UI** returns the local player's UI subsystem:

| Node or event | What it does |
|---|---|
| Open Tree (Tree, Node) | Opens the tree screen, on that node when given. |
| Close Tree, Toggle Tree | Closes it, dropping picks, or opens and closes it as the key does. |
| Is Tree Open | Whether it is open. |
| Open Attributes (Set, Attribute) | Opens the attribute screen, on that set and attribute when given. |
| Close Attributes, Toggle Attributes | Closes it, dropping pending points, or opens and closes it as the key does. |
| Is Attributes Open | Whether it is open. |
| Set Hud Visible (Visible) | Shows or hides the HUD, for cutscenes and menus. |
| Get Tree Widget, Get Attribute Widget, Get Hud Widget | The widgets shown. |
| Set Glints Shown, Are Glints Shown | Every [PT Glint](#glint) this player sees, on or off; it starts as the settings' **Glints**. |
| On Tree Screen Changed (Open) | The tree screen opened or closed. |
| On Attribute Screen Changed (Open) | The attribute screen opened or closed. |

### Your own widgets

Make a Widget Blueprint whose parent class is **PTTreeWidget**, **PTAttributeWidget** or
**PTHudWidget**, and set it
in the [settings](#settings).

- With an empty designer, the plugin's look is built and the fields under **Look** change it:
  the tree screen's **Title** ("SKILLS"), **Blur Strength** (9), **Node Size** (100), **Column
  Step** (144), **Row Step** (204), **Min Zoom** (0.4) and **Max Zoom** (1.6); the attribute
  screen's **Title** ("ATTRIBUTES") and **Blur Strength** (9); the HUD's **Bar
  Width** (300) and **Toast Seconds** (3.5).
- With a designer of your own, yours is shown and the plugin's isn't built. Read the player's
  progress from **Get Progression Component** and the nodes above; the nodes and events below
  work the same, and the tree screen takes keys whatever its **Is Focusable**: **Space** or **A**
  picks the selected node, **Backspace** or **X** undoes the pick, **Enter** or the right trigger
  confirms, **R** or **Y** respecs it, **Q**, **E** and the bumpers change tab, and its key, **Esc**
  or **B** closes it.

| Node or event (tree widget) | What it does |
|---|---|
| Select Node (Tree, Node) | Selects and shows the node. |
| Get Selected Tree, Get Selected Node | The selection. |
| Pick Selected, Undo Selected, Take Back Selected, Confirm, Respec All | As the buttons and keys do. |
| Respec Selected | Every rank of the selected node respecced, as **Respec Node** does. |
| Show Attributes | To the attribute screen, the picks kept. |
| Close | As the key does. |
| Get Progression Component | The component the widget shows. |
| On Selection Changed (Tree, Node) | The selection changed. |

| Node or event (attribute widget) | What it does |
|---|---|
| Select Attribute (Set, Attribute) | Selects and shows the attribute. |
| Get Selected Set, Get Selected Attribute | The selection. |
| Add Point, Remove Point | A pending point more or fewer in the selected attribute. |
| Confirm, Respec | As the buttons do. |
| Undo | Drops the selected set's pending points. |
| Show Skills | To the tree screen, the points kept. |
| Close | As the key does. |
| Get Progression Component | The component the widget shows. |
| On Selection Changed (Set, Attribute) | The selection changed. |

A designer of its own takes the attribute screen's keys as the plugin's does.

| Node or event (HUD widget) | What it does |
|---|---|
| Get Progression Component | The component the widget shows. |
| On XP Shown (Track, Amount) | The HUD showed XP coming in. |
| On Level Up Shown (Track, Level) | The HUD showed a level up, with the settings' **Level Up Sound**. |

## Glint

**PT Glint**, a component: a small sparkle on what the player can pick up, use or train on, shown
while the player's view is within **Range** of it. It twinkles on a beat of its own.

| | Default | |
|---|---|---|
| Glint On | on | Off hides this one, such as a pickup already taken. **Set Glint On** changes it in play. |
| Range | 1500 cm | How near the view comes before it shows. |
| Size | 16 cm | |
| Color | warm gold | |
| Is Glint Shown | | Whether it shows now. |

## Save

The component's progress saves into your own save game, or into a slot of its own.

- **Get Save Data** returns a structure with every track's level, XP and bonus points, the
  player's trees, every learned node, the attribute sets with their points, the tags given by Add
  Tag, the once-only XP sources claimed, and the Stat Component's base values and buffs with their
  time left. Add a variable of its type, **PTSave Data**, to your save game and set it.
- **Load Save Data** (server only) puts it back. Rewards come back with their nodes and levels; the
  Stat Component must exist for its base values to be restored. Since 1.4, **Has Stat
  Snapshot** records whether a Stat Component was present when saving. With this flag
  set, the saved values replace the entire base list, even if it was empty. Older records
  update only named stats. A save holding no trees leaves the player's
  trees as they are. The events tell what the load changed: On Level Changed with Old Level 0, On
  Points Changed for every track, On Node Rank Changed for each node whose rank differs, On Reward
  Event and On Stat Changed for the rewards gained or lost, then On Progress Changed. On XP Gained
  doesn't fire.
- **Save Progress To Slot** and **Load Progress From Slot** do both with a slot of their own, one
  node each way: slot `Progress` and user 0 unless you give others. They return whether it worked;
  Load returns false for an empty slot, and on a client, where it loads nothing.

Assets are kept by path, and edits since a save keep what still fits: a node or track gone is
skipped, and ranks, levels and attribute points past a new cap are capped. A save from before 1.2
holds no attribute sets and leaves the player's as they are, with no points spent. A buff whose
asset is gone is skipped.

## Multiplayer

The server owns progress. **Add XP**, **Set Level**, **Add Points**, **Add Tree**, **Add
Attribute Set**, **Add Attribute Points**, the tags and the stats change on the server only;
called on a client they log a warning and do nothing. **Learn Node**, **Confirm Pending Nodes**,
**Confirm Pending Points**, **Spend Attribute Points** and the respecs called on a client ask the
server, which checks them as it would its own (unless **Accept Client Requests** is off). Picks and
pending points stay on the player's machine until confirmed.

The Progression Component replicates to the player who owns it; the Stat Component, buffs
included, to every machine, so other players' speed or health is right for everyone. XP Sources and
Level Gates decide on the server. It works the same on a listen and a dedicated server. Rewards apply on the server:
tags and stats replicate, and Gameplay Ability System effects and abilities go through the ability
system's own replication.

## Debugging

In the console (<kbd>&#96;</kbd>), for the first local player:

| Command | What it does |
|---|---|
| `Progress.XP <Track> [Amount] [SourceTag]` | Gives XP, as Add XP does: 100 without an amount. An unknown tag is left out. |
| `Progress.Level <Track> [Level]` | Sets the level: 1 without one. |
| `Progress.Points <Track> [Points]` | Gives points: 1 without a number. |
| `Progress.Unlock <Tree> <Node> [Rank]` | Learns the node to the rank, its top by default, whatever it requires; its points are given too, and a respec later gives them back again, so a test of both ends with extra points. |
| `Progress.Respec [Tree]` | Unlearns the tree, or every tree without a name, at no cost. A name it doesn't find unlearns nothing. |
| `Progress.Why <Tree> <Node>` | Writes what the node lacks to the log. |
| `Progress.AttributePoints <Set> [Points]` | Gives attribute points to spend: 1 without a number. |
| `Progress.Attribute <Set> <Attribute> <Points>` | Puts the points in the attribute, giving them too. |
| `Progress.RespecAttributes [Set]` | Takes back the points of the set, or of every set without a name, at no cost. |
| `Progress.List` | Writes the player's tracks, nodes, attributes, tags and stats to the log. |
| `Progress.Glints 0` or `1` | Hides or shows the player's glints. |
| `Progress.Theme [Dark, Parchment or Neon]` | Draws every tree in that theme, to compare them; without one, each tree's own. |
| `Progress.FxSpeed [Times]` | Plays the screens' glow and bursts that many times faster (below 1, slower); without one, 1. |

Tracks, trees and sets are named by asset name (`TK_Hero`) or path. In multiplayer, type the commands
that change progress on the host: on a client they change nothing. They are left out of Shipping
builds.

Press <kbd>'</kbd> (apostrophe) for the Gameplay Debugger and pick the **Progression** category by its
number: the player's tracks with level, XP and points, each tree's learned nodes, the attribute sets'
points, tags and stats,
live. With an actor selected in it that has progress, it shows that actor's.

## Packaging

The plugin's settings name their assets by path: the Default Trees and Attribute Sets, the input
actions and context,
the glint's material, the sounds and your own widgets; the tree draws its icons with a material it loads the same way. A packaged
game cooks only what something references, so the plugin adds these to every cook itself; nothing
needs listing under **Project Settings > Packaging**.

The plugin's messages go to the log under `LogProgression`.
