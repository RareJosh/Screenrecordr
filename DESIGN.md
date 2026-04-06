# DESIGN.md

Project: Screenrecordr
Platform: Desktop Electron app, macOS-first
Status: Active design system for pre-implementation work

## Design Intent

Screenrecordr should feel like a premium Softorino creator tool, not a renamed open-source utility.

The product target is:
- as clear as Loom
- as polished as Screen Studio
- warmer and more reassuring than both
- creator-first, not tool-first

The core promise:

Record your screen, face, voice, and system audio in one take, then get a polished result without doing video-editor homework.

## Softorino Character

Screenrecordr should not feel like a Screen Studio clone with different colors.

Softorino traits:
- warmer, less severe
- more welcoming, less intimidating
- tactile and confidence-building
- emotionally reassuring before recording starts
- polished without feeling cold or corporate

In one sentence:

Helpful, polished, human, and premium.

## What To Borrow From Screen Studio

Borrow:
- opinionated defaults
- live webcam as part of the main recording story
- automatic polish as a product promise
- large obvious controls
- post-record help instead of a blank manual workflow
- confidence-building composition preview
- subtle motion that explains state

Do not copy:
- visual mimicry
- severe monochrome minimalism
- exact layout structure
- exact motion signatures
- anything that makes Screenrecordr feel derivative

## What Must Be Removed Or Demoted From OpenScreen

Demote or remove:
- HUD-first launch as the first impression
- equal-weight utility entry points
- small icon-first controls
- disappearing toast-only failures
- dense setup-first UX
- blank-editor-first post-record flow
- toolbox feeling where all options compete equally

## Product Structure

The app opens with a two-step guided flow.

### Step 1: Launcher

Purpose:
Help the user choose what they want to make.

Rules:
- full-screen first impression
- record-first hierarchy
- poster-like composition, not a utility dashboard
- import and open project stay secondary
- one dominant next action
- no dense toggles on this screen

Content:
- headline
- one support line
- intent choices:
  - `Tutorial`
  - `Course lesson`
  - `Team update`
  - `Product demo`
- secondary actions:
  - `Open project`
  - `Import recording`

Important:
For v1, intent cards are labels only, not smart presets.

### Step 2: Recording Setup

Purpose:
Give the user confidence before recording.

Rules:
- show live composition preview
- show selected source clearly
- show webcam state clearly
- show mic and system audio state clearly
- record action must be dominant
- setup should feel like confirmation, not configuration sprawl

Includes:
- live composition preview
- source selector
- webcam control
- microphone control
- system audio control
- giant record button

### Post-Record Handoff

Purpose:
Make the app feel helpful immediately after recording.

Sequence:
1. Recording ready
2. Analyzing key moments
3. Suggestion tray appears

Suggestion tray actions:
- `Keep all`
- `Review`
- `Discard`

Rule:
The user is not dropped cold into a blank editor.

## Typography System

Tone:
Premium, calm, confident, readable.

Use two type families max.

### Font Roles

1. Display and headline font:
- `SF Pro Display`
- fallback: `Inter`

Use for:
- launcher headline
- major sectional emphasis
- key reassurance copy

2. Body and utility font:
- `SF Pro Text`
- fallback: `Inter`

Use for:
- labels
- buttons
- device names
- helper text
- settings text
- suggestion tray copy

### Type Scale

- Display XL: 40/44, semibold
- Display L: 32/36, semibold
- Title: 24/28, semibold
- Section: 18/24, medium
- Body M: 15/22, regular
- Body S: 13/18, regular
- Meta: 11/16, medium

Rules:
- no tiny low-contrast labels for primary actions
- no oversized marketing headline styles inside utility UI
- most utility text lives at 13-15px
- launcher headline may use 32-40px depending on width

## Color System

Base mood:
Dark, cinematic, soft, premium, warm-neutral.

### Core Neutrals

- Background 0: `#08090B`
- Background 1: `#0D1014`
- Background 2: `#131821`
- Surface 1: `#171D26`
- Surface 2: `#1D2430`
- Surface 3: `#242D3A`

### Text

- Text primary: `#F5F7FA`
- Text secondary: `#C8D0DA`
- Text tertiary: `#8A96A8`
- Text inverse: `#0B0E12`

### Accent

Primary accent should not be generic purple. Use a controlled mint-cyan family.

- Accent primary: `#5FD6B3`
- Accent hover: `#72E3C2`
- Accent deep: `#2BAA87`
- Accent glow: `rgba(95, 214, 179, 0.22)`

### Supporting Status Colors

- Success: `#5FD6B3`
- Warning: `#F5B657`
- Danger: `#FF6A6A`
- Info: `#75B8FF`

Rules:
- avoid blue-purple startup gradients
- accent is used sparingly
- neutral hierarchy does most of the work
- red is reserved for recording live and destructive actions

## Surface System

Screenrecordr should feel like layered hardware, not card soup.

### Surface Types

1. Canvas background
- deepest backdrop
- nearly black
- no visible border
- no gimmicks

2. Solid elevated surface
- primary panels
- slightly lighter than background
- soft border
- subtle depth

3. Glass control surface
- only for special control groupings
- used selectively
- never everywhere

### Borders

- default border: `1px solid rgba(255,255,255,0.08)`
- stronger border: `1px solid rgba(255,255,255,0.14)`

### Shadows

- soft, low-spread depth only
- no decorative giant glow shadows
- shadows support separation, not drama

## Corner Radius Strategy

- 8px: micro controls, chips
- 12px: buttons, compact fields
- 16px: panels, trays
- 24px: launcher modules
- full pill: only for special transport or grouped recording controls

Rules:
- not every element gets the same radius
- avoid bubbly uniform rounding
- larger radii are for high-level containers only

## Spacing System

Base rhythm:
`4, 8, 12, 16, 24, 32, 48, 64`

Usage:
- 4: icon-label micro gaps
- 8: compact control padding
- 12: button internal spacing
- 16: standard control spacing
- 24: panel internal spacing
- 32: section separation
- 48: large composition spacing
- 64: hero layout breathing room

Rule:
If a screen feels crowded, add spacing before adding decoration.

## Control Sizing Rules

### Primary Actions

- large primary button height: 56px minimum
- record button target: 64px-72px minimum visual mass
- primary launcher CTA: 56px height

### Secondary Buttons

- standard secondary: 44px-48px height
- icon buttons: 40px minimum
- compact icon buttons: only in secondary areas, never for the main action

### Hit Targets

- all interactive controls: 44px minimum
- record transport controls should exceed this

## Glass Usage Rules

Glass is allowed only when it improves structure.

Allowed:
- recording control cluster
- one floating transport surface
- one setup overlay or preview-adjacent control panel

Not allowed:
- entire screens made of frosted cards
- every launcher tile in heavy blur
- stacked translucent layers for style
- glass where a solid surface would be clearer

Rule:
If removing the blur improves readability, remove it.

## Iconography Rules

Style:
- simple, geometric, low-drama
- no playful emoji language
- no decorative icon circles by default

Use icons for:
- source
- webcam
- mic
- system audio
- transport
- import and open project

Do not let icons carry hierarchy alone.
Labels must still be readable.

## Motion Rules

Motion should explain product behavior.

### Allowed Motion

- launcher entrance
- panel reveal
- suggestion tray arrival
- live recording pulse
- webcam avoidance motion
- micro hover and focus response

### Motion Characteristics

- short
- smooth
- bounded
- quiet

Durations:
- hover: 120-160ms
- panel and transition: 180-240ms
- tray reveal: 220-280ms
- webcam avoidance: responsive but damped, never snappy or comedic

Rules:
- no ornamental floating motion
- no hyperactive glass shimmer
- motion must clarify state

## Launcher Composition Rules

### Large Desktop Width

The launcher should read like a poster composition.

Layout:
- left or upper-left weighted text block
- one dominant live visual anchor or composition panel
- intent selection integrated into the composition, not a generic equal grid
- import and open project moved to low-emphasis secondary actions

Hierarchy:
1. What do you want to record?
2. One short support line
3. Intent selection
4. Secondary utilities

Avoid:
- centered-everything layout
- equal-weight four-card grid
- dashboard-card feel
- frosted-card wallpaper

### Smaller Desktop Width

Do not ignore smaller widths.

Layout should adapt intentionally:
- tighter headline
- shorter support text
- composition preview remains visible
- intent selection may stack or compress
- primary action remains visible without scrolling

Rule:
No clipped poster that collapses into awkward leftovers.

## Recording HUD Rules

Purpose:
Make recording obvious and trustworthy.

It is not the first screen.
It appears in setup and recording context.

Must include:
- giant record control
- clearly grouped mic, webcam, and system audio state
- pause and stop grouped logically
- calm contrast
- minimal chrome

The HUD should feel like:
- one premium instrument panel
- not a scattered row of toggles

## Live Webcam Behavior Rules

Webcam is first-class.

Before recording:
- user sees live webcam in the actual composition preview

During recording:
- webcam remains visible
- gentle cursor-avoidance may occur live
- movement must be subtle and bounded
- no sudden jumps across the screen

If webcam permission fails:
- inline visible error state
- retry action
- continue without webcam action

Do not:
- rely on toasts only
- silently downgrade without explanation

## Post-Record Suggestion Tray Rules

Purpose:
Help first, do not burden.

Sequence:
- Recording ready
- Analyzing key moments
- Suggested zoom tray

Tray content:
- simple explanation
- visible list or count of suggestions
- primary action: `Keep all`
- secondary action: `Review`
- tertiary action: `Discard`

Failure state:
- `No suggestions this time`
- editing remains available
- offer manual zoom add path without blame

Rule:
The tray should feel like an assistant, not a gatekeeper.

## Keyboard And Focus Rules

Keyboard support is required.

### Launcher

- Tab moves between major zones
- arrow keys move between intent choices
- Enter confirms selected intent
- Escape backs out of secondary overlays if present

### Setup

- Tab order follows visual order
- source selector, webcam, mic, system audio, then primary record action
- Space or Enter activates focused controls
- visible focus states must be high contrast and calm

### Editor Handoff

- suggestion tray must be keyboard reachable
- `Keep all`, `Review`, and `Discard` must be navigable without pointer

Focus style:
- 2px visible ring
- accent-tinted but not neon
- do not rely on browser default if it clashes with the dark UI

## Accessibility Rules

- 4.5:1 contrast minimum for body text
- primary controls must be readable without glow effects
- icon-only buttons need labels or tooltips plus accessible names
- errors must persist in visible UI, not only transient toasts
- permission states must explain what happened and what to do next

## Copy Rules

Tone:
- plain English
- direct
- reassuring
- never technical unless necessary

Good:
- `What do you want to record?`
- `Choose a screen or window`
- `Camera access is off`
- `Retry`
- `Continue without webcam`
- `Recording ready`
- `Analyzing key moments`
- `Suggested zooms`

Avoid:
- jargon
- feature-list copy
- vague premium filler
- clever labels that reduce clarity

## Design Hard Rules

Never ship:
- generic SaaS card-grid launcher
- blur soup
- centered-everything hero
- weak hierarchy hidden by polish
- tiny controls with premium paint
- equal visual weight for every entry point
- blank-editor-first post-record flow

## Implementation Notes For Engineering

When in doubt:
- hierarchy beats decoration
- confidence beats compactness
- guidance beats feature density
- solid surface beats unnecessary glass
- visible state beats disappearing toast
- product composition beats utility layout
