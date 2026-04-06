# Apple HIG Notes

Source: `https://developer.apple.com/design/human-interface-guidelines/`
Purpose: practical macOS design heuristics for Screenrecordr.

Note: the HIG site requires JavaScript, so these notes are a practical summary of the macOS patterns we want to hold ourselves to rather than a verbatim page extract.

## Core Rules For Screenrecordr

## 1. Clear hierarchy beats decorative UI

Users should instantly know:

- what this screen is for
- what the primary action is
- what state the app is in

Applied to Screenrecordr:

- the start screen needs one clear headline and one clear next step
- the recording HUD needs a dominant record action
- secondary toggles should be visually quieter than the main action

## 2. Hit targets should be generous

On macOS, tiny controls feel cheap and stressful.

Applied to Screenrecordr:

- record controls should be much larger than the current OpenScreen controls
- mic, webcam, and system audio toggles should be easy to hit
- scrubbing, accepting zooms, and changing webcam placement should not require pixel hunting

## 3. Group related controls

Controls that belong together should visually live together.

Applied to Screenrecordr:

- input states belong in one area: webcam, mic, system audio
- recording transport belongs in one area: record, pause, stop
- post-record suggestion controls belong in one area: accept, tweak, remove

## 4. Reduce cognitive load on first use

Do not make users answer every advanced question up front.

Applied to Screenrecordr:

- first run should focus on recording intent and source selection
- advanced export settings and detailed editing knobs should be deferred
- automatic defaults should do more work

## 5. Motion should clarify, not distract

Animations should help users track change and state.

Applied to Screenrecordr:

- webcam avoidance should feel smooth and purposeful
- zoom suggestions should appear in a way that explains what changed
- transitions between record and edit states should reduce confusion

## 6. Glass and rounded surfaces should support clarity

If using liquid-glass-inspired components:

- maintain strong contrast
- keep labels readable
- use glass to separate layers, not to decorate everything
- avoid stacking too many translucent surfaces

Applied to Screenrecordr:

- one polished recording control surface is good
- a whole screen of frosted pills is not good

## 7. Permission flows must feel safe and understandable

Recording apps hit sensitive OS permissions.

Applied to Screenrecordr:

- explain why webcam, microphone, and screen recording permissions are needed
- show missing-permission states clearly
- tell the user exactly what to do next
- do not dump users into a broken recording state with unclear failure reasons

## 8. Native-feeling copy matters

Labels should be short, direct, and concrete.

Applied to Screenrecordr:

- prefer `Record webcam` over clever labels
- prefer `Start recording` over vague action text
- prefer `System audio` over internal wording

## 9. Empty states should guide, not just wait

Blank space should teach the next action.

Applied to Screenrecordr:

- the start state should guide recording setup
- the post-record state should guide zoom suggestions and edits
- the editor should never feel like a feature dump with no recommended path

## Screenrecordr Summary

Use Apple HIG as the benchmark for:

- hierarchy
- touch target generosity
- permission clarity
- motion discipline
- macOS-native polish

Short version:

Make Screenrecordr feel expensive, calm, and obvious.
