# Current Task — Rainbow Battery Bar

Last updated: 2026-06-03 CST

Status: completed; automated checks passed; GitHub main synced; release `v0.2.2` published.

## Task Name

Add a right-edge rainbow battery bar to the app.

## Goal

Add a very thin vertical rainbow bar on the far right side of the app screen. It represents battery level from bottom to top: `0%` at the bottom and `100%` at the top. The bar should feel flowing and fluorescent while staying subtle enough not to compete with the main clock.

Publish the approved implementation as Android version `0.2.2` / `versionCode 4`.

## Visual Requirements

- Position: inside the app screen/glass area at the far right edge.
- Width: about 5-8 px on the Fold6 landscape UI.
- Fill direction: bottom to top.
- Battery range: 0-100%.
- Style: rainbow gradient, animated/flowing, fluorescent glow.
- Must not block buttons, clock digits, calendar, setup panel, focus controls, or click/tap effects.
- Should be visible on all main pages.

## Behavior Requirements

- Web preview should use browser battery information when available.
- Web preview should fall back to a full visual bar when the Battery Status API is unavailable.
- Android app should read current battery level from `ACTION_BATTERY_CHANGED`.
- Rendering should not add external dependencies or network requests.

## Allowed Files to Modify

- `web-preview/index.html`
- `web-preview/styles.css`
- `web-preview/app.js`
- `android-app/app/build.gradle`
- `android-app/app/src/main/java/com/ybblh2/folddeskclock/MainActivity.java`
- `build-apk.sh`
- `docs/current_task.md`
- `docs/11_dev_log.md`
- `docs/HANDOFF_LATEST.md`

## Forbidden Scope

- Do not change launcher icon assets.
- Do not change unrelated build configuration.
- Do not add package managers or external dependencies.
- Sync to GitHub and publish a release after user approval.
- Do not remove or revert pre-existing local `web-preview/` changes.

## Required Verification

Run from repo root:

```powershell
git status --short --branch
node --check web-preview/app.js
git diff --check -- web-preview/index.html web-preview/styles.css web-preview/app.js android-app/app/build.gradle android-app/app/src/main/java/com/ybblh2/folddeskclock/MainActivity.java build-apk.sh docs/current_task.md docs/11_dev_log.md docs/HANDOFF_LATEST.md
wsl bash -lc 'cd /mnt/d/Project/fold-desk-clock && ./build-apk.sh'
```

Then perform browser visual QA:

1. Open local web preview.
2. Verify the rainbow bar appears at the far right of the screen/glass area.
3. Verify the visible fill runs bottom-to-top.
4. Verify the bar is about 5-8 px wide in the Fold6 landscape preview.
5. Verify animated fluorescent flow is visible but not distracting.
6. Verify top-right controls still work.
7. Verify calendar, setup, and focus pages remain usable.
8. Check browser console for relevant JavaScript errors.

## Definition of Done

- Web preview shows the requested right-edge rainbow battery bar.
- Android source includes matching battery bar rendering.
- The app builds locally.
- Android package reports version `0.2.2` / `versionCode 4`.
- Documentation is updated.
- GitHub `main` is updated.
- GitHub release `v0.2.2` is published with the APK.
