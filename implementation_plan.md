# Rebranding and Releasing Screenrecordr as a Softorino App

You've found an excellent open-source alternative to Screen Studio! This is a fantastic starting point for building **Screenrecordr**, a new Softorino app. 

## Initial Thoughts

- **The Tech Stack:** The project is built with **Electron + React + Vite + TypeScript**. It uses **PixiJS** for video rendering and effects, and **Tailwind CSS** for styling. This is a very modern, capable, and performant tech stack. It handles cross-platform (Mac & Windows) well thanks to Electron.
- **Licensing:** The project is licensed under the **MIT License**. This is highly permissive and allows you to use, modify, distribute, and commercialize the software without paying royalties or open-sourcing your own modifications. You just need to include the original license/copyright notice somewhere in the app (e.g., in an "About" section).
- **Current State:** The core features (zooms, backgrounds, trimming, recording) are already there. We can easily fix the indie-app Gatekeeper issues by signing the app with Softorino's Apple Developer certificates.

## The "Softorino Twist" (Version 1.0 Features)

Based on your feedback and the screenshot provided, we are going to build out the following advanced features to make Screenrecordr stand out:

1. **Smart Webcam Overlay (Selfie Camera):**
   - Record webcam alongside system audio and microphone.
   - The selfie camera will visually overlay the screen recording.
   - **Smart Cursor Avoidance:** The selfie camera will detect the cursor's position. If the cursor approaches the camera overlay, the overlay will smoothly dodge it (e.g., slightly zoom out or shift) to ensure the mouse action is never obscured.

2. **Advanced Cursor Enhancements:**
   - **Smooth Cursor Movement:** Shaky/rapid cursor inputs are converted into a silky-smooth glide.
   - **Post-Recording Resize:** Ability to scale up the cursor size after the recording is finished to make it easier to follow.
   - **Auto-Hide Static Cursor:** Automatically hide the cursor with an animation if it stops moving and provides no value.
   - **Loop Cursor Position:** Return the cursor to its initial starting point for seamless social media loopability.
   - **High-Quality System Cursors:** Replace standard cursors with high-res SVG or PNG versions when scaled up to avoid pixelation.

## Proposed Implementation Plan

### Phase 1: Rebranding & Foundation
- **Rename Project:** Change `package.json`, build scripts, and window titles to `Screenrecordr`.
- **Replace Assets:** Create placeholder assets for Screenrecordr and swap out OpenScreen icons.
- **UI/Theme Update:** Modify `tailwind.config.cjs` to use Softorino's premium brand colors and typography.
- **Cleanup:** Remove original developer's tracking, badges, and Discord links.

### Phase 2: The Webcam Twist + Advanced Cursors
- **Webcam Recording Integration:** Tap into `navigator.mediaDevices.getUserMedia` within Electron to simultaneously capture the webcam and screen.
- **PixiJS Canvas Updates:** Add the webcam object as a new overlay track in the timeline and main viewer.
- **Smart Cursor Avoidance Engine:** Implement logic in the render loop to calculate the distance between the recorded cursor trajectory and the webcam bounding box, triggering a smooth scale/transform animation on the webcam frame when they intersect.
- **Cursor Smoothing & Resizing:** Separate the cursor tracking data from the raw video stream (OpenScreen might already capture raw cursor coordinates, we need to apply interpolation/GSAP to smooth it out and swap out the texture for a high-res version).

### Phase 3: Licensing & Universal Integration
- **Activation Screen:** Create a new startup screen where users enter their Universal License key.
- **API Integration:** Connect to Softorino's backend to validate the license.
- **Offline/Validation Logic:** Securely store and periodically validate the license token.

### Phase 4: Distribution & Code Signing
- **macOS:** Integrate your Apple Developer ID to sign and notarize the `.dmg` and `.app`.
- **Windows:** Integrate your Windows code-signing certificate for the `.exe`.

## User Review Required

> [!IMPORTANT]
> The plan is looking incredibly solid. The combination of smart webcam avoidance + advanced cursor smoothing directly targets the premium feel of Screen Studio while letting you offer it as part of Universal.
> 
> **Are you happy to approve this Implementation Plan so I can move into Phase 4 (Execution) and start bringing Phase 1 (Rebranding) & Phase 2 (The Twist) to life in the code?**

## Verification Plan

### Automated Tests
- Run existing `vitest` tests.

### Manual Verification
- Build the app locally (`npm run dev`).
- Verify the webcam overlay captures successfully.
- Manually move the mouse near the webcam overlay to test the Smart Cursor Avoidance logic.
- Validate cursor smoothing algorithms visually.

## GSTACK REVIEW REPORT

| Review | Trigger | Why | Runs | Status | Findings |
|--------|---------|-----|------|--------|----------|
| CEO Review | `/plan-ceo-review` | Scope & strategy | 0 | - | - |
| Codex Review | `/codex review` | Independent 2nd opinion | 0 | - | - |
| Eng Review | `/plan-eng-review` | Architecture & tests (required) | 2 | CLEAR | 10 issues reviewed across launcher/setup and post-record handoff |
| Design Review | `/plan-design-review` | UI/UX gaps | 0 | - | - |
| DX Review | `/plan-devex-review` | Developer experience gaps | 0 | - | - |

**CROSS-MODEL:** outside voice agreed on the lightweight setup preview and strict webcam lifecycle, challenged the launcher cost, and improved the stale-state model; launcher kept, stale-state handling and setup reducer strengthened.

**UNRESOLVED:** 0.

**VERDICT:** ENG REVIEW CLEARED for the reviewed plan. Implementation should follow the lightweight setup preview, reducer-owned launcher/setup state, shared zoom suggestion helper, and async post-record tray reveal.
