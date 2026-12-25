---
layout: guide
title: "Layout and rules · Evidence Board"
nav: Layout and rules
order: 4
permalink: /docs/evidence-board/layout/
description: "Arrange cards, style the board and build investigations where one deduction reveals the evidence for the next."
---

# Layout and rules

## Choose a layout

Leave a new case to lay itself out, or call **Set Card Position** with a
discovered card’s ID and a Vector2D. In [The silent bell](case.md), try
`watch` at (−270, 0) and `keys` at (270, 0). After **Discover Card** returns
true for `rope`, place it at (0, 0).

Positions are relative to the centre of the desk. Positive X moves right
and positive Y moves down. **Set View** takes a pan offset and a zoom
clamped to 0.4–1.6. A zoom of 1 is 100%.

After **Discover Card** returns true, call **Inspect Card** on the bound
widget with the clue’s ID. From **On Card Discovered**, wait until the
next tick to inspect it. The board refreshes as the event finishes and
closes any open inspection. **Show Board** returns to the desk.

**Capture Case** keeps positions, pan and zoom along with discoveries and
links. Apply your starting layout to a new case only. **Reset Layout**
clears custom positions and returns to the automatic layout.

## Match the board to your game

Set **Felt**, **Paper**, **Thread Color** and an optional **Desk Texture**
on your Evidence Board Widget. For a different interface, call **Submit Link**
on the component with two card IDs and a relation ID.

| Result | What to show |
|---|---|
| Deduced | The question from **On Deduction** |
| Inconclusive | A recorded attempt that proves nothing |
| Requires Deduction | A prompt to look for earlier proof, then try again |
| Already Submitted | The previous result for this pair and relation |
| Invalid | Ask for two different discovered cards and a valid relation |

## Reveal the next clue

Give each deduction a distinct rule ID. For example, after `other_bell`,
let the clockmaker’s receipt become available.

1. Add a card `receipt` with **Known at Start** off. Add `receipt` to
   **Revealed Cards** on `other_bell`.
2. Add a relation `supports` labelled **Supports**. Create a second rule
   using `watch` and `receipt` with that relation.
3. Add `other_bell` to the second rule’s **Required Deductions**. This
   keeps the rule locked even if another interaction reveals the receipt early.

A rule can reveal several cards. **On Deduction** fires once they are
available. **On Card Discovered** then reports each new card.

## Check a case

**Check Case** finds invalid IDs, unknown references, circular prerequisites
and duplicate rules. Reversing two cards with the same relation still counts
as the same rule. **Check Standalone** also tests whether the player can
reach everything without outside discovery events.

Keep IDs stable after release. You can reorder card entries. Removing a card
or changing which deduction a saved link proves can make older progress
incompatible.
