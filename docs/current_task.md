# Current Task — Desktop Device Web Preview + Click Starfield Particles

Last updated: 2026-05-06 CST

Status: completed; automated checks passed; Hermes browser visual QA passed; GitHub sync pending final commit/push.

## Task Name

Update `web-preview/` to look like a realistic black desktop digital clock device and add a 3-second click/tap starfield impact effect.

## User Request

用户提供参考图并要求：按照真实桌面电子钟风格再调整一次 `web-preview` 样式；点击屏幕时，出现灿烂的全屏粒子特效，满天星空粒子从手指点击的位置/远处向前冲击，持续 3 秒。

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

## Goal

First stage is web preview only. Do not modify Android or build an APK in this round.

### Visual Design Goal

Redesign the browser preview toward the user's desktop digital clock reference:

1. Realistic black hardware/device frame, like a premium desktop electronic clock.
2. Dark glass / glossy inset screen surface.
3. Subtle metal/plastic rim, bevels, inner shadows, highlights, and depth.
4. Large glowing green seven-segment-style digital time remains the main focus.
5. Right-side date/info area should feel embedded in the same screen, aligned and readable.
6. Top-right `时` / `月` / `专注` controls should look like compact rounded capsule hardware/software buttons.
7. Preserve the existing landscape phone/desk-clock preview ratio and the current clock/month/focus functionality.
8. Keep the UI dark, high-contrast, premium, and readable.

### Click/Tap Particle Goal

Add a full-screen starfield impact animation:

1. Trigger when the user clicks/taps anywhere on the screen.
2. Animation duration is about 3 seconds.
3. The click/tap position is the perspective origin / far vanishing point.
4. Many particles should appear to rush from that point toward the viewer and outward across the full screen.
5. Particles should become larger/brighter and leave streaks/trails, creating a "from far away rushing forward" visual.
6. Use a full-screen canvas overlay with `requestAnimationFrame`.
7. The overlay must not block normal UI interactions; buttons must still work.
8. Clean up animation state after the 3-second effect so no unnecessary animation loop remains running.
9. Keep performance reasonable; avoid external libraries.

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

## Implementation Guidance

- Keep plain HTML/CSS/JS.
- Prefer CSS custom properties and layered pseudo-elements for glass/device depth.
- If needed, add one canvas element for particles in `index.html`; otherwise create it from JS.
- The particle canvas should be fixed/fullscreen with high z-index and `pointer-events: none`.
- Use pointer/click event capture to record click position without preventing existing button handlers.
- Consider 300-800 particles depending on performance.
- Particle math can use normalized vectors from click origin to random screen destinations, with acceleration/scale/alpha over 3000ms.
- Preserve existing IDs/classes and interactions unless a narrow change is needed for the visual/particle goals.

## Required Verification

Run from repo root:

```bash
pwd
git status --short --branch
node --check web-preview/app.js
git diff --check -- web-preview/index.html web-preview/styles.css web-preview/app.js docs/current_task.md docs/11_dev_log.md docs/HANDOFF_LATEST.md
```

Then perform browser visual QA:

1. Open `web-preview/index.html` via a local HTTP server if needed.
2. Verify the default digital page looks like a premium black desktop electronic clock device.
3. Click/tap the screen and verify the full-screen starfield impact runs for about 3 seconds and then clears.
4. Verify top-right page buttons still work after/while clicking.
5. Click calendar page and verify the device style still frames the calendar page without clipping/overlap.
6. Open setup panel and verify it remains usable/readable.
7. Start focus mode and verify countdown page remains usable/readable.
8. Check browser console for JS errors.

No APK rebuild is required because Android files must not be changed in this round.

## Definition of Done

- `web-preview` has the desktop digital clock device visual style.
- Click/tap starfield impact effect is implemented and lasts about 3 seconds.
- Existing clock/month/focus interactions still work.
- `node --check web-preview/app.js` passes.
- `git diff --check` passes.
- Browser visual QA completes with no console errors.
- `docs/11_dev_log.md` and `docs/HANDOFF_LATEST.md` are updated.
- Changes are committed and pushed to GitHub.
