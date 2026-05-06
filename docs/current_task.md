# Current Task — Refined LCD Clock Web Preview

Last updated: 2026-05-06 CST

Status: completed; automated checks passed; Hermes browser visual QA passed; GitHub sync completed.

## Task Name

Refine `web-preview/` to match the latest LCD desktop clock reference, clip click particles to the simulated screen/device area, and preserve the button base detail.

## User Feedback / Root Cause Notes

The user reviewed the previous web preview and reported:

1. The starfield particle effect visually extends outside the simulated phone/device screen in the browser preview.
   - Clarification for implementation: on a real phone, app drawing cannot appear outside the physical display. The previous web preview used a viewport-wide fixed canvas, so the browser simulation was misleading. In this round, clip the particle effect to the simulated device/screen area so it cannot draw beyond the device glass/screen bounds.
2. The digits still do not look like the reference image's real LCD/seven-segment display.
   - The next design must use a true segmented LCD-style treatment, with inactive dark segments and active glowing green segments, instead of relying only on a normal text/font glow.
3. The UI did not adopt the latest reference's new layout strongly enough.
   - Rework the main clock page layout toward the provided latest reference: title top-left, nav buttons top-right, date top-right/upper-right, huge segmented digits centered/lower-left, dark premium glass panel, minimal side clutter.
4. The small supporting/base button strip under the `时` / `月` / `专注` buttons is a good design detail.
   - Preserve and polish this detail. It should feel like a subtle physical/soft-button base behind/under the top-right buttons.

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

Rework the default digital clock page to follow the latest reference image more closely:

1. Premium black rounded hardware/glass panel filling the landscape preview.
2. Thin metallic outer rim and glossy inner glass with subtle highlights.
3. Top-left title: `桌面时钟`.
4. Top-right controls: `时` / `月` / `专注`, with the previously liked under-button support/base detail preserved and refined.
5. Upper-right date display in reference style, e.g. `WED  5 / 6` or localized equivalent if existing state prefers Chinese; it should be bold, clean, and not in a boxed side panel.
6. Remove/reduce the old right-side stacked info panel look on the main clock page; the latest reference is cleaner and more open.
7. Huge segmented LCD/seven-segment time should dominate the center/lower-left area.
8. Use dark inactive segment shapes behind every digit, and bright green active segment shapes with bevel/glow/highlight, so the digits look like real LCD/LED hardware rather than plain font text.
9. Preserve seconds in the display if the current app already shows `HH:mm:ss`.
10. Keep landscape/Fold outer-screen composition and avoid clipping on typical browser QA viewport.

### Calendar and focus pages

1. Keep existing month/calendar and focus setup/countdown functionality.
2. Restyle them enough to fit the refined black glass hardware direction.
3. They do not need the fully segmented clock treatment unless already practical, but they must remain readable and unclipped.

## Particle Requirements

1. Trigger on click/tap/pointerdown.
2. The visual should still be a starfield/particle impact from the clicked point, lasting about 3 seconds.
3. The effect must be clipped to the simulated device/screen/glass area in `web-preview`; it must not draw outside the preview device bounds.
4. The canvas should be positioned/sized relative to the device screen container rather than the whole browser viewport, or otherwise clipped by the device/screen container.
5. Convert pointer coordinates correctly from viewport coordinates to screen-canvas local coordinates.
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
2. Verify the default digital page follows the latest reference: cleaner layout, title top-left, controls top-right with base detail, upper-right date, huge real segmented LCD-style green digits, no old side info box dominance.
3. Trigger the particle effect and verify it stays clipped inside the device/screen area, not outside the simulated phone/clock screen.
4. Verify top-right page buttons still work while/after triggering particles.
5. Verify calendar page remains readable and inside the refined device frame.
6. Verify setup panel remains usable/readable.
7. Start focus mode and verify countdown page remains usable/readable.
8. Check browser console for JS errors.

No APK rebuild is required because Android files must not be changed in this round.

## Definition of Done

- `web-preview` main clock page matches the latest LCD desktop clock reference more closely.
- Time digits use true segmented LCD/LED-style shapes with inactive and active segments.
- Particle effect is clipped to the simulated screen/device area.
- The `时` / `月` / `专注` button support/base detail is preserved and polished.
- Existing clock/month/focus interactions still work.
- `node --check web-preview/app.js` passes.
- `git diff --check` passes.
- Browser visual QA completes with no console errors.
- `docs/11_dev_log.md` and `docs/HANDOFF_LATEST.md` are updated.
- Changes are committed and pushed to GitHub.
