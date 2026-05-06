# Development Log

## 2026-05-06 00:03 CST — Project initialized by Hermes

- Created project workspace at `/mnt/d/Project/fold-desk-clock`.
- Confirmed directory is writable from WSL.
- Confirmed Codex CLI is available at `/home/janwsl/.hermes/node/bin/codex` with version `codex-cli 0.128.0`.
- Established Hermes/Codex collaboration rules in `AGENTS.md`.
- Recorded stable product decisions in `docs/AI_STATE.md`.

## 2026-05-06 CST — Browser preview MVP implemented by Codex

- Added a dependency-free `web-preview/` HTML/CSS/JS preview.
- Implemented Fold6 landscape frame, big digital clock, analog clock plus full month calendar, countdown setup, and focus countdown states.
- Added `preview-win.bat` for opening the static preview in the default Windows browser.

## 2026-05-06 CST — Hermes QA visual fixes

- Opened `web-preview/index.html` in browser and visually checked digital clock, calendar, setup, and focus states.
- Fixed calendar page clipping by reducing calendar scale/spacing and moving preview controls to the top-right.
- Increased focus progress bar visibility after QA noted it was too subtle.
- Confirmed browser console has no JavaScript errors.

## 2026-05-06 CST — Android debug APK MVP built

- Prepared a portable no-sudo build environment under `/mnt/d/Project/.agent-cache/fold-desk-clock-build` with JDK 17, Gradle 8.7, and Android SDK 35.
- Created a minimal native Java Android project under `android-app/` using a custom Canvas `View`.
- Implemented landscape fullscreen/keep-awake behavior, big digital clock, analog clock + month calendar, countdown setup, and focus countdown.
- Added `build-apk.sh` and `build-apk-win.bat`.
- Built and verified debug APK at `dist/FoldDeskClock-debug.apk`.
- APK package: `com.ybblh2.folddeskclock`, version `0.1.0`, min SDK 26, target SDK 35.

## 2026-05-06 CST — APK install packaging fix

- Replaced the app module's custom Gradle task graph with the standard Android Gradle Plugin `com.android.application` configuration.
- Moved Android package identity into Gradle `namespace` / `applicationId` and removed manifest-level `uses-sdk` duplication.
- Updated `build-apk.sh` to run normal `:app:assembleDebug`, copy `app-debug.apk` to `dist/FoldDeskClock-debug.apk`, and keep a direct Android build-tools fallback only if Gradle/AGP fails.
- Added explicit debug signing scheme flags in Gradle config for v2/v3 compatibility.
- Verified `./build-apk.sh` completed via standard AGP path, producing a 19 KB debug APK at `dist/FoldDeskClock-debug.apk`.
- Verified `apksigner verify --verbose --print-certs`, `aapt dump badging`, and `zipalign -c -p 4`; package is `com.ybblh2.folddeskclock` with launcher activity `com.ybblh2.folddeskclock.MainActivity`.
- `adb devices` shows no connected Android device locally, so install-on-device remains unverified in this environment.

## 2026-05-06 CST — Android digital clock seconds and larger time area

- Updated the native Android main digital clock page to format the time as `H:mm:ss`, so seconds are visible.
- Enlarged and repositioned the green time drawing area toward the left main content region while keeping the right-side date/weather/alarm column anchored at its existing position.
- Added measured text sizing for the seconds string so it fits before the right info column across landscape widths.
- Ran `./build-apk.sh` outside the Codex sandbox; the standard Android Gradle Plugin path completed successfully.
- Verified both APK outputs exist at `dist/FoldDeskClock-debug.apk` and `android-app/app/build/outputs/apk/debug/app-debug.apk`; both are 19 KB.
- Verified `dist/FoldDeskClock-debug.apk` with `apksigner verify --verbose --print-certs`; v2 and v3 signatures verify.
- Verified `aapt dump badging` reports package `com.ybblh2.folddeskclock` and launcher activity `com.ybblh2.folddeskclock.MainActivity`.
- Verified `zipalign -c -p 4` passes.
- APK SHA256: `4be0988b2b1b7a2aef82d84d057d0764f4ef52a740ee39bab64a9848bd5202a2`.

## 2026-05-06 CST — WSL-local project move and sensor landscape rotation

- Confirmed active project root is `/home/janwsl/workspace/fold-desk-clock`; ongoing workflow is now WSL-local instead of the old Windows-mounted project directory.
- Installed/verified the Android build toolchain in WSL-local cache `/home/janwsl/workspace/.agent-cache/fold-desk-clock-build` and updated `build-apk.sh` to use that cache by default.
- Updated `MainActivity` from fixed `SCREEN_ORIENTATION_LANDSCAPE` to `SCREEN_ORIENTATION_SENSOR_LANDSCAPE`.
- Updated `AndroidManifest.xml` from `android:screenOrientation="landscape"` to `android:screenOrientation="sensorLandscape"`.
- This keeps the app landscape-only while allowing normal landscape/reverse-landscape rotation for inverted tent-mode use.
- Kept fullscreen, immersive UI, and `FLAG_KEEP_SCREEN_ON` behavior unchanged.
- Ran `./build-apk.sh` from `/home/janwsl/workspace/fold-desk-clock`; standard Android Gradle Plugin build completed successfully.
- Verified APK outputs at `dist/FoldDeskClock-debug.apk` and `android-app/app/build/outputs/apk/debug/app-debug.apk`; both are 19 KB.
- Verified `apksigner verify --verbose --print-certs` with v2/v3 signatures, `aapt dump badging`, and `zipalign -c -p 4`.
- APK SHA256: `50c55d2d2ba00f9d6977e5430ebd3c995a6d8a316ca35f2b275b17aa92515854`.

## 2026-05-06 CST — Web preview matched to Android Canvas UI

- Updated `web-preview` digital clock formatting from `H:mm` to Android-style `H:mm:ss`.
- Reworked the preview CSS to use Android Canvas proportions for the digital page, calendar page, focus page, top-right controls, and setup overlay.
- Kept the preview dependency-free with plain HTML/CSS/JS.
- Added JS text fitting so the large seconds-inclusive digital time stays inside the left content area before the right info column.
- Adjusted focus completion behavior to stay on the native-style focus page instead of showing a separate completion card.
- Ran required verification from `/home/janwsl/workspace/fold-desk-clock`:
  - `pwd`
  - `git status --short --branch`
  - `node --check web-preview/app.js`
  - `git diff --check -- web-preview/app.js web-preview/styles.css docs/current_task.md docs/11_dev_log.md docs/HANDOFF_LATEST.md`
- `node --check web-preview/app.js` passed.
- `git diff --check` passed.
- Browser visual QA passed through the Hermes browser tool on local HTTP preview:
  - Digital page: seconds displayed, large green time, black background, right info column, no clipping/overlap.
  - Calendar page: analog clock left, month calendar right, red current day, no clipping/overlap.
  - Setup overlay: Android-like centered panel with readable/clickable controls.
  - Focus page: black background, status near top, large green countdown, progress bar, pause/end buttons, no clipping/overlap.
- Browser console check reported no JavaScript errors.

## 2026-05-06 CST — Desktop device preview and starfield click effect

- Updated `web-preview` to read more like a realistic black desktop electronic clock device:
  - Added a layered black hardware frame, subtle base/shadow, beveled rim, and glossy dark glass screen.
  - Added embedded styling for the right-side info area and compact top-right capsule controls.
  - Added green glow and seven-segment-style fallback font stack for the main digital/focus digits.
  - Kept the existing digital, calendar, setup, and focus interactions in plain HTML/CSS/JS.
- Added a fixed full-screen `canvas` overlay for click/tap starfield impacts.
- Implemented a `requestAnimationFrame` particle burst that starts at the pointer position, sends particles outward with bright trails for about 3 seconds, and stops/clears when no bursts remain.
- Confirmed the particle canvas uses `pointer-events: none`, so normal UI buttons can still receive interactions.
- Ran automated verification from `/home/janwsl/workspace/fold-desk-clock`:
  - `pwd`
  - `git status --short --branch`
  - `node --check web-preview/app.js`
  - `git diff --check -- web-preview/index.html web-preview/styles.css web-preview/app.js docs/current_task.md docs/11_dev_log.md docs/HANDOFF_LATEST.md`
- `node --check web-preview/app.js` passed.
- `git diff --check` passed.
- Hermes browser visual QA completed via local HTTP preview at `http://127.0.0.1:8123/web-preview/index.html`:
  - Default digital page shows a premium black desktop electronic clock device: black outer frame, glossy inset screen, large glowing green time, embedded right-side info, and top-right capsule controls without visible clipping/overlap.
  - Programmatic pointer trigger confirmed the particle canvas draws non-empty pixels during the burst; visual inspection kept UI controls visible and unblocked.
  - Calendar page remains framed by the device shell with readable analog clock and month grid, no visible clipping/overlap.
  - Setup overlay remains readable/clickable inside the screen.
  - Focus countdown page keeps the device style with readable countdown, progress bar, and pause/end controls.
  - Browser console check reported no JavaScript errors.

## 2026-05-06 12:41 CST — Refined LCD web preview and clipped particles

- Reworked the default `web-preview` digital page toward the latest LCD desktop clock reference:
  - Removed the old right-side stacked info panel from the main clock page.
  - Added top-left `桌面时钟` title and upper-right weekday/date text.
  - Replaced plain glowing time text with DOM-built seven-segment LCD digits.
  - Added inactive dark segment shapes behind every digit and active glowing green beveled segments.
  - Preserved `HH:mm:ss` time with seconds.
- Polished the premium black glass direction:
  - Strengthened inner glass highlights and subtle green glass glow.
  - Refined the top-right `时` / `月` / `专注` button strip and its supporting base detail.
  - Lightly restyled calendar/focus surfaces to stay consistent with the dark hardware frame.
- Moved the starfield canvas inside `.screen` and changed particle coordinates to screen-local coordinates, so bursts are clipped by the simulated device glass instead of drawing across the whole browser viewport.
- Kept the canvas `pointer-events: none` so page buttons remain clickable.
- Ran automated verification from `/home/janwsl/workspace/fold-desk-clock`:
  - `node --check web-preview/app.js` passed.
  - `git diff --check -- web-preview/index.html web-preview/styles.css web-preview/app.js docs/current_task.md docs/11_dev_log.md docs/HANDOFF_LATEST.md` passed.
- Hermes browser visual QA completed via local HTTP preview at `http://127.0.0.1:8123/web-preview/index.html`:
  - Default digital page follows the latest reference more closely: black rounded glass device, top-left `桌面时钟`, top-right `时` / `月` / `专注` controls with visible support/base detail, upper-right date, no old right-side info box dominance.
  - Main time is rendered as true seven-segment LCD digits with dark inactive segments and glowing green active segments.
  - Programmatic pointer trigger and visual inspection confirmed the starfield effect is clipped inside the simulated screen/device glass instead of spilling across the browser viewport; controls remain visible/unblocked.
  - Calendar page remains framed by the refined device shell with readable analog clock and month grid, no visible clipping/overlap.
  - Setup overlay remains readable/clickable inside the screen.
  - Focus countdown page keeps the device style with readable countdown, progress bar, and pause/end controls.
  - Browser console check reported no JavaScript errors.
- No Android files were modified and no APK rebuild was attempted.

## 2026-05-06 13:25 CST — Reference proportion LCD web preview polish

- Enlarged the `web-preview` segmented `HH:mm:ss` clock so the LCD digits dominate the lower/middle screen more closely to the reference while staying inside the simulated glass.
- Removed the obvious white diagonal/large glass reflection treatment from the main screen layer.
- Added a slow, subtle black/dim-green breathing gradient behind the main clock digits.
- Changed the click/tap impact burst from green-only particles to a tasteful multi-color palette with occasional white spark highlights, while keeping the canvas clipped to `.screen` and non-interactive.
- Preserved calendar, setup, and focus UI structure and interactions.
- Ran required automated verification from `/home/janwsl/workspace/fold-desk-clock`:
  - `pwd`
  - `git status --short --branch`
  - `node --check web-preview/app.js`
  - `git diff --check -- web-preview/index.html web-preview/styles.css web-preview/app.js docs/current_task.md docs/11_dev_log.md docs/HANDOFF_LATEST.md`
- `node --check web-preview/app.js` passed.
- `git diff --check` passed.
- Hermes browser visual QA completed via local HTTP preview at `http://127.0.0.1:8123/web-preview/index.html`:
  - Default digital page now uses much larger segmented digits that dominate the device face while remaining unclipped.
  - No obvious white diagonal/glass reflection streak remains; the background is black with subtle dim-green breathing gradients.
  - Particle burst was verified by canvas sampling as multi-color, with many distinct color buckets, and remains clipped to `.screen`.
  - Calendar page, focus setup overlay, and focus countdown page remain readable and usable.
  - Browser console reported no JavaScript errors.
- No Android files, build scripts, Gradle files, dist outputs, package files, or unrelated docs were modified.
- Final commit/push completed by Hermes after verification.
