# Screenrecordr Design Guide

Purpose: the reusable design brief for all future Screenrecordr product and UI work.

References used:

- `screen-studio-reference.md`
- `loom-reference.md`
- `apple-hig-notes.md`

## Product Position

Screenrecordr is not just a screen recorder.

It is a guided Mac app for creating polished tutorials, course lessons, team updates, and product demos with:

- screen
- webcam
- microphone
- system audio

The product target is:

- as clear as Loom
- as polished as Screen Studio
- shaped like a premium Softorino app

## Main Promise

Record your screen, face, voice, and app audio in one take, then get a polished result without doing video-editor homework.

## Experience Pillars

## 1. Obvious from the first second

The user should understand the product in one glance.

The first screen should answer:

- what can I make here?
- what do I click first?
- what happens next?

## 2. Webcam-first by design

Webcam is part of the core experience, not an add-on.

Rules:

- show live webcam during recording
- make webcam state obvious before recording starts
- let users easily place and adjust the webcam overlay
- support cursor-aware webcam behavior as premium polish

## 3. Big, calm, premium controls

The current OpenScreen controls are too small and too easy to miss.

Rules:

- use much larger recording controls
- prioritize rounded, tactile surfaces
- keep one dominant primary action
- reduce visual noise around the main record flow

## 4. Automatic help beats manual setup

Users should not need to manually author every visual improvement.

Rules:

- generate zoom suggestions after recording
- make auto-suggestions editable, not mandatory
- keep the first result presentable before detailed tweaking

## 5. Intent-led flows

Lead with what the user wants to make.

Recommended start-screen intents:

- `Tutorial`
- `Course lesson`
- `Team update`
- `Product demo`

These intents can set defaults for:

- webcam on/off
- layout preset
- aspect ratio
- zoom aggressiveness
- export preset

## Key Screens

## 1. Start Screen

Goal: remove setup anxiety and help users start fast.

Must include:

- one clear headline
- large intent cards
- visible source states for webcam, mic, and system audio
- a dominant start action

Should avoid:

- tiny toggles
- dense technical controls
- exposing too many advanced settings up front

## 2. Recording HUD

Goal: make recording feel obvious and trustworthy.

Must include:

- live webcam preview
- giant record button
- clear pause/stop states
- obvious mic, webcam, and system audio status

Should feel:

- premium
- rounded
- low-stress
- readable at a glance

## 3. Post-Record Editor

Goal: guide the user toward a good result immediately.

Must include:

- suggested zoom moments
- clear accept/tweak/remove actions
- webcam adjustments that feel easy and visual
- a path to a finished export without deep manual work

Should avoid:

- empty-state confusion
- forcing manual zoom construction as the default workflow

## Hero Features

## Tier 1: must define the product

- live webcam during recording
- webcam + mic + system audio recording flow
- clear oversized recording controls
- auto zoom suggestions after recording

## Tier 2: premium polish

- webcam slightly zooms out or moves to avoid covering cursor action
- cursor smoothing and cursor resizing
- cleaner presets and export defaults

## Copy Guidance

Use plain, outcome-based language.

Good:

- `What do you want to record?`
- `Record your screen, face, and voice together`
- `Start recording`
- `Suggested zooms`
- `Keep all`
- `Adjust webcam`

Avoid:

- internal jargon
- feature-list-heavy wording
- vague labels that force interpretation

## Visual Guidance

Use:

- strong hierarchy
- generous spacing
- large hit targets
- rounded surfaces
- selective glass effects where they improve structure

Avoid:

- tiny icon-heavy controls
- visual clutter
- decorative translucency everywhere
- weak contrast

## Non-Negotiable Anti-Goals

- do not ship a pure OpenScreen rebrand
- do not hide webcam until after recording
- do not make the user start from a blank manual editing workflow
- do not let advanced controls overwhelm first-run clarity
- do not sacrifice readability for visual effects

## Design Review Rubric

Every future design should be checked against these questions:

1. Can a first-time user understand what to do in under 5 seconds?
2. Is the main record action unmistakable?
3. Does webcam feel first-class?
4. Does the app help the user after recording, or just hand them tools?
5. Does this feel closer to Screen Studio than to raw OpenScreen?
6. Does this still feel like a Softorino product rather than a clone?

If the answer to any of these is no, the design is not ready.
