---
layout: guide
title: "Reference · Team Lift"
nav: Reference
order: 6
permalink: /docs/team-lift/reference/
description: "Look up Team Carrier, Team Load, Team Lift Target and the Team Carry Pose node by their Blueprint names."
---

# Blueprint reference

Drag from a component or actor reference to find its nodes. The Animation Blueprint node belongs in the **AnimGraph**.

## Team Carrier

Add one component to each participating **Character**. Use a possessed character with a capsule, a mesh and Character Movement.

| Setting or node | Use |
|---|---|
| **Grip Key** | Defaults to <kbd>E</kbd>. Set **None** for a custom action. |
| **Use Movement Input** | On by default. Reads pending movement from the Character. |
| **Toggle Grip** | Grab the specified **Load**, look for a reachable handle if empty, or release a held load. |
| **Release Grip** | Cancel a wait or lower the load. Safe to repeat. |
| **Set Carry Input** | World direction when **Use Movement Input** is off. Send zero to stop. |
| **Get Carry Load** | Current load, including the wait and lowering phases. Empty when free. |
| **Get Carry Side** | None, Left or Right relative to the load. |

## Team Load

| Setting or node | Use |
|---|---|
| **Cargo** | Visible static mesh. [Adjust its local transform](how-to.md#fit-a-different-case). |
| **Load Collision** | Blocking box, half extents 45, 60 and 32 cm. |
| **Left Handle**, **Right Handle** | Rails for the default pose. Their centres rise from 56 to 90 cm. |
| **Speed** | Forward and back, 120 cm/s by default. Range 1–240. Sideways speed is half. |
| **Delivery Id** | Defaults to `Delivery`. Set **None** for a reusable load with no delivery. |
| **Get Status** | Current [carry state](#carry-states). |
| **Get Carrier** | Character on the requested side, empty if vacant. |
| **Get Side** | Side held by a given Character, or None. |
| **Get Direction** | Intent for one side. Stop, Forward, Back, Left or Right. |
| **Get Stand Location** | World floor point for the given side. |
| **Get Grip Transform** | World transform at the rail centre. Local X runs along the rail. |
| **Get Carry Progress** | 0 to 1 from rest through reach and lift. Reverses on lowering. |
| **Get Lift Alpha** | 0 to 1 over the 34 cm vertical travel only. |
| **Interrupt Carry** | Server only. Immediately frees the pair without delivery. |

## Carry states

| Get Status | Meaning |
|---|---|
| Free | Available to grip |
| Waiting | One handle taken |
| Lifting | Both players reaching and raising the case |
| Idle | Fully raised, at least one player stopped |
| Moving | Both agree and the step is clear |
| Disagree | Two different movement directions |
| Left Blocked, Right Blocked | That handle or carrier would collide |
| Load Blocked | Too little clearance for the case |
| Unsupported | A floor check failed |
| Lowering | Returning the case to the floor |
| Delivered | Complete and locked |

## Team Lift Target

| Setting or event | Use |
|---|---|
| **Delivery Id** | Must match the load. Defaults to `Delivery`. |
| **Acceptance Radius** | Horizontal distance between origins in cm. Defaults to 60. Vertical tolerance is 3 cm. |
| **Delivered** | Replicated, read-only completion flag. |
| **On Delivered** | Once on the server after release. **Load** is the delivered actor. |

## Team Carry Pose

Connect the final local pose to **Source** and the result to **Output Pose**. The node reads the owning Character’s **Team Carrier**. It passes through the original pose when required bones are missing. See the [template wiring](quickstart.md#prepare-the-character).
