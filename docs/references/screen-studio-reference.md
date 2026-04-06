# Screen Studio Reference

Source: `https://screen.studio`
Purpose: benchmark for product feel, automatic polish, and the quality bar Screenrecordr should aim for.

## What Screen Studio Promises

The homepage promise is simple and strong:

- "Beautiful screen recordings in minutes"
- "Opinionated screen recorder"
- automatic zooms, cursor polish, webcam support, and easy exports

This matters because the product is not sold as a bag of features. It is sold as a way to get a polished result without becoming a video editor.

## What Users Are Buying

Users are not just buying recording.

They are buying:

- fewer manual editing steps
- videos that already look good by default
- a clear recording flow for demos, tutorials, courses, and team updates
- confidence that the app will make smart visual decisions for them

## Reference Behaviors To Borrow

## 1. Automatic polish is the core feature

Screen Studio emphasizes that the app automatically:

- zooms into the action
- smooths cursor motion
- increases cursor size
- hides the cursor when it is not useful
- adapts output for vertical or horizontal formats

Takeaway for Screenrecordr:

- the default result must look better than the raw recording
- users should not start from a blank manual canvas
- suggested zooms should appear automatically after recording

## 2. Webcam is part of the main recording story

The reference explicitly sells:

- webcam recording
- microphone recording
- system audio recording
- webcam overlay that slightly zooms out to avoid covering the cursor

Takeaway for Screenrecordr:

- live webcam should be visible during recording
- webcam should feel like a first-class mode, not an extra option buried in settings
- cursor-aware webcam behavior is worth building because it is visible and easy to explain

## 3. Editing should feel assisted, not manual

The reference frames editing as:

- easy drag-and-adjust controls
- heavy lifting handled automatically
- manual control available after the automatic result appears

Takeaway for Screenrecordr:

- auto zoom suggestions should appear first
- editing should be about approving, nudging, or deleting suggestions
- manual zoom authoring should not be the first experience

## 4. The interface feels premium because it is opinionated

The reference product is not trying to expose every possible setting upfront.

It chooses:

- a small set of clear outcomes
- guided defaults
- polished motion and visuals
- strong visual confidence

Takeaway for Screenrecordr:

- the first-run experience should ask what the user wants to make
- early controls should be large and obvious
- low-level options should be deferred until needed

## Product Shape To Emulate

If Screenrecordr is following this benchmark, it should feel like:

- I can record a polished tutorial in one pass
- I can see my face while I record
- the app knows where to zoom most of the time
- the controls are so obvious I do not need to think
- the final result already looks presentable before manual tweaking

## Specific UX Targets For Screenrecordr

### Start screen

- Ask what the user wants to record
- Use large intent cards instead of dense utility controls
- Good intents:
  - `Tutorial`
  - `Course lesson`
  - `Team update`
  - `Product demo`

### Recording HUD

- giant primary record control
- clear webcam, mic, and system audio state
- visible live webcam preview
- rounded, premium, low-cognitive-load controls

### Post-record flow

- show suggested zoom moments immediately
- make it easy to accept all, tweak a few, or remove them
- do not open on an empty timeline with no guidance

## Anti-Patterns To Avoid

- rebranding OpenScreen without changing the product feel
- keeping small, easy-to-miss recording controls
- hiding webcam until after recording
- making users manually create every zoom
- treating automatic polish as a nice-to-have instead of the main reason to use the app

## Screenrecordr Summary

Use Screen Studio as the benchmark for:

- quality of defaults
- clarity of product promise
- assisted editing
- webcam-first tutorial creation
- premium feel without visible complexity
