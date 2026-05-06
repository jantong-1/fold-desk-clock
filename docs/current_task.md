# Current Task — Reference Proportion LCD Web Preview Polish

Last updated: 2026-05-06 CST

Status: completed; automated checks passed; Hermes browser visual QA passed; GitHub sync completed.

## Task Name

Polish `web-preview/` to more strictly match the latest reference image proportions: much larger LCD digits, no white glass reflection, subtle green/black breathing background, and colorful impact particles.

## User Feedback / Root Cause Notes

The user reviewed the latest web-preview against the provided reference and reported:

1. The LCD digits are too small. The reference image has very large digits that dominate the device face.
   - Root cause: previous segmented digits were visually improved but still undersized relative to the panel.
   - Required: scale the main clock digits up significantly, using the reference proportions as the priority. Digits should fill most of the lower/middle device width and height while staying unclipped.
2. The background should remove the white glass-reflection effect.
   - Required: remove/suppress white glossy reflection streaks/highlights from the main clock glass.
   - Add a subtle black + dim green gradient breathing effect behind the digits instead. It should feel premium and low-key, not bright or distracting.
3. The explosion/starfield particles are currently monochrome and look monotonous.
   - Required: make click/tap impact particles colorful. Use a tasteful multi-color palette while preserving the 3-second impact/burst feeling and screen clipping.

Active project path:

- `/home/janwsl/workspace/fold-desk-clock`

Do not use the old Windows-mounted project path.

## Read First

Read only these files before implementation:

1. `AGENTS.md`
2. `docs/AI_STATE.md`
3. `docs/current_task.md`
4. `docs/HANDOFF_LATEST.md`
5. `web-preview/index.html`
6. `web-preview/styles.css`
7. `web-preview/app.js`
8. `docs/11_dev_log.md`

Do not read unrelated historical files unless a command error specifically requires it.

## Scope

This round is local WSL execution only. Do not use Codex Cloud.

First stage remains web preview only. Do not modify Android native files and do not rebuild APK in this round.

## Allowed Files to Modify

- `web-preview/index.html`
- `web-preview/styles.css`
- `web-preview/app.js`
- `docs/current_task.md`
- `docs/11_dev_log.md`
- `docs/HANDOFF_LATEST.md`

## Forbidden Scope

Do not modify:

- `android-app/`
- `build-apk.sh`
- Gradle files
- APK output under `dist/`
- package manager files
- unrelated docs
- unrelated project structure

Do not add React/Vue/Flutter/Compose or external dependencies.

## Visual Design Requirements

### Main clock page

1. Match the reference proportions more strictly: the seven-segment time must be much larger and dominate the screen.
2. The title `桌面时钟` remains top-left, but it should not compete with the digits.
3. Top-right controls `时` / `月` / `专注` remain, with the under-button support/base detail preserved.
4. Upper-right date `WED  5 / 6` or existing localized equivalent remains visible and unboxed.
5. Increase digit scale using responsive CSS so `HH:mm:ss` fills most of the usable panel width and lower/middle height, similar to the reference.
6. Avoid clipping on the browser QA viewport. If needed, reduce side padding or adjust digit gap/segment thickness rather than shrinking the whole time too much.
7. Keep true seven-segment LCD style: dark inactive segments plus bright green active segments with bevel/glow.
8. Remove the white glass reflection/highlight effect from the main clock background. White diagonal/large sheen should not be visible.
9. Add a subtle animated breathing background behind the digits using black and dim green gradients. It should be slow, low contrast, and contained inside the screen/glass.
10. Maintain the premium black rounded hardware/glass panel and metallic rim.

### Calendar and focus pages

1. Keep existing month/calendar and focus setup/countdown functionality.
2. Do not break readability or clipping on those pages.
3. They can retain the general dark glass direction, but the main reference-proportion changes primarily target the default clock page.

## Particle Requirements

1. Trigger on click/tap/pointerdown.
2. Preserve the roughly 3-second impact/burst feeling from the clicked point.
3. Keep the effect clipped to the simulated device/screen/glass area.
4. Keep canvas sizing and pointer coordinates relative to `.screen` / the local canvas, not the whole browser viewport.
5. Make particles colorful rather than monochrome. Use varied colors such as green, cyan, blue, purple, pink, orange, yellow, and white spark highlights, with tasteful alpha/glow.
6. Do not block normal UI button clicks.
7. Stop the animation loop and clear particles after the effect ends.
8. Keep performance reasonable and use no external libraries.

## Required Verification

Run from repo root:

```bash
pwd
git status --short --branch
node --check web-preview/app.js
git diff --check -- web-preview/index.html web-preview/styles.css web-preview/app.js docs/current_task.md docs/11_dev_log.md docs/HANDOFF_LATEST.md
```

Then perform Hermes browser visual QA with a local HTTP server:

1. Open `http://127.0.0.1:8123/web-preview/index.html`.
2. Verify the default digital page follows the reference proportions more closely: digits are very large and dominate the face while staying unclipped.
3. Verify no obvious white glass-reflection streak remains on the main clock background.
4. Verify the background has a subtle green/black breathing gradient behind the digits.
5. Trigger the particle effect and verify particles are colorful, not monochrome, and still clipped inside the device/screen area.
6. Verify top-right page buttons still work while/after triggering particles.
7. Verify calendar page remains readable and inside the refined device frame.
8. Verify setup panel remains usable/readable.
9. Start focus mode and verify countdown page remains usable/readable.
10. Check browser console for JS errors.

No APK rebuild is required because Android files must not be changed in this round.

## Definition of Done

- Main clock digits are significantly larger and closer to the reference proportion.
- White glass reflection effect is removed/suppressed.
- A subtle black/dim-green breathing gradient is visible behind the clock.
- Click/tap impact particles are colorful and clipped to the simulated screen.
- Existing clock/month/focus interactions still work.
- `node --check web-preview/app.js` passes.
- `git diff --check` passes.
- Browser visual QA completes with no console errors.
- `docs/11_dev_log.md` and `docs/HANDOFF_LATEST.md` are updated.
- Changes are committed and pushed to GitHub.
