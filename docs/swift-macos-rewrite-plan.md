# Screenrecordr Swift macOS Rewrite Plan

Audience: non-coder founder using Xcode with an AI coding assistant

Goal: rebuild `Screenrecordr` as a native macOS app first, with a premium Mac feel closer to Screen Studio, while keeping the current Electron app as the working reference.

## Recommendation

Do this in two tracks:

1. Keep improving the current Electron app so the team can keep testing and shipping.
2. Start a native macOS rewrite in Xcode using SwiftUI plus targeted AppKit.

Do **not** try to make Swift the cross-platform strategy.

For Windows later, you should either:
- keep Electron for Windows, or
- build a separate Windows shell later, ideally around a shared core if the product proves itself.

## Why Swift makes sense here

This product is a very Mac-native product:
- display and window capture
- webcam and microphone handling
- timeline/editor UX
- export pipeline
- permission-heavy system integration
- premium desktop feel

Swift on macOS gives you:
- native controls and windowing
- cleaner permission handling
- lower runtime overhead than Electron
- much easier path to a Screen Studio-level feel
- better typography, spacing, focus, and animation defaults

## Why not use Swift as the Windows path

Swift is not a practical answer for a premium Windows product shell.

If you go native on macOS, your realistic Windows options later are:
- keep Electron on Windows
- or build a separate Windows app in C# / WinUI

That means this rewrite should be framed as:

`Native macOS product first`

not:

`Cross-platform rewrite`

## Product scope for the native rewrite

Do not rebuild every feature first.

The right native v1 scope is:

### Must-have
- launcher
- source picker
- recording setup
- screen capture
- webcam capture
- microphone capture
- simple editor playback
- post-record suggestion tray
- export to video
- project save/load

### Nice-to-have later
- full GIF export parity
- all annotation types
- full advanced cursor suite parity
- full activation / Universal License flow
- every current setting and edge-case path

## Native app architecture

## App shell

Use:
- `SwiftUI` for most screens
- `AppKit` only where SwiftUI is too limiting

Recommended structure:

```text
ScreenrecordrMac/
  App/
    ScreenrecordrApp.swift
    AppCoordinator.swift
  Features/
    Launcher/
    Setup/
    Recording/
    Editor/
    Export/
    Projects/
  Services/
    Capture/
    Webcam/
    Audio/
    Export/
    Persistence/
  Models/
  Design/
  Utilities/
```

## UI stack

Use:
- `NavigationStack` only if needed
- mostly single-window state-driven screens
- custom chrome with native macOS behavior

Avoid:
- giant onboarding screens
- oversized controls everywhere
- too much blur/glass
- card-grid SaaS layouts

## Screen capture

Use:
- `ScreenCaptureKit`

That should handle:
- display selection
- window selection
- lower-level control than Electron desktop capture

## Webcam and microphone

Use:
- `AVFoundation`

That should handle:
- webcam preview
- device selection
- mic selection
- permission states

## Export pipeline

Use:
- `AVAssetWriter`
- `Core Image`
- optionally `Metal` later for heavier realtime effects

This is where to implement:
- webcam compositing
- cursor effects
- zoom effects
- wallpaper/background composition

## Timeline/editor

Use:
- SwiftUI for editor shell and settings
- custom timeline view, likely AppKit-backed if needed for precision

Do not overbuild the editor first.

For native v1, the editor can be:
- playback canvas
- zoom regions
- trim regions
- speed regions
- settings sidebar
- post-record suggestions

## Native design direction

The current Electron app is useful as a product reference, not a visual reference.

The Swift app should be:
- smaller
- tighter
- calmer
- less padded
- more native
- less theatrical

Think:
- Screen Studio restraint
- Softorino warmth
- macOS-native spacing and controls

Do not copy the current giant onboarding window.

## Native v1 screens

## 1. Launcher

One title:
- `What do you want to record?`

One horizontal row of options:
- Tutorial
- Course lesson
- Team update
- Product demo

Secondary actions below:
- Open project
- Import recording

This window should be smaller than the current Electron one.

Target feel:
- compact
- premium
- obviously clickable

## 2. Setup screen

Two-column layout:
- left: preview/composition
- right: source + webcam + mic + system audio + record button

Should feel like:
- check and go

not:
- giant onboarding poster

## 3. Recording mode

Use a smaller recording control surface than the current Electron implementation.

The current giant recording card should not be copied.

## 4. Editor entry handoff

Keep:
- Recording ready
- Analyzing key moments
- suggestion tray

This is one of the strongest flows from the current app.

## Migration strategy

Do not port file by file.

Do this by feature slices.

### Slice 1
- launcher
- setup
- source picker
- recording start/stop

### Slice 2
- editor playback
- project persistence
- post-record suggestion tray

### Slice 3
- export pipeline
- webcam compositing
- cursor enhancements

### Slice 4
- advanced polish
- activation/licensing
- remaining parity work

## What to copy from the Electron app

Copy:
- product flow
- naming
- settings model where it still makes sense
- project file concepts
- cursor telemetry ideas
- post-record suggestion logic ideas

Do not copy:
- giant windows
- oversized layout spacing
- Electron window behavior
- current source-picker styling
- any “toolkit” feel

## What to ask the Xcode AI assistant to build first

Start with this exact ask:

```text
Build a native macOS app in SwiftUI called Screenrecordr.

Requirements:
- single macOS app target
- custom launcher window
- title: What do you want to record?
- one horizontal row of 4 selectable recording options:
  - Tutorial
  - Course lesson
  - Team update
  - Product demo
- secondary actions below:
  - Open project
  - Import recording
- use native-feeling macOS styling, not a web-style card grid
- compact premium layout, not oversized
- clicking a recording option transitions to a setup screen
- setup screen layout:
  - left: live composition preview placeholder
  - right: source, webcam, microphone, system audio, record button
- state-driven architecture
- clear separation between app shell, feature views, and capture services
```

## Next prompt after that

```text
Add native macOS screen capture using ScreenCaptureKit and webcam/microphone support using AVFoundation.

Requirements:
- source picker for display or window
- live preview in setup screen
- webcam toggle and webcam preview
- microphone toggle and input selection
- system audio toggle placeholder if full implementation is not ready yet
- record button starts a new recording session
- state errors for missing source, denied webcam, denied microphone
```

## Third prompt after that

```text
Build a simple editor shell for Screenrecordr.

Requirements:
- open the recorded session after capture stops
- playback canvas
- Recording ready state
- Analyzing key moments state
- suggestion tray with:
  - Keep all
  - Review
  - Discard
- right sidebar for settings
- leave advanced timeline interactions simple for now
```

## Fourth prompt after that

```text
Add export support using native macOS APIs.

Requirements:
- export to mp4 first
- preserve wallpaper/background composition
- support webcam overlay placement
- support zoom regions
- keep architecture ready for future GIF export
```

## How to think about Windows later

Do not solve Windows right now.

If the macOS rewrite works and the product gains traction:

### Option 1
Keep Electron for Windows.

This is the most pragmatic path.

### Option 2
Build a shared core later.

Best version:
- shared rendering/export logic in Rust
- macOS shell in Swift
- Windows shell in C# / WinUI

Only do this if the product is clearly worth the extra engineering cost.

## Decision summary

Best move now:
- shrink and improve the Electron app immediately
- start a native Swift macOS rewrite in parallel
- do not try to use Swift as the Windows plan

That gives you:
- a testable current product
- a serious premium Mac path
- no fake cross-platform story
