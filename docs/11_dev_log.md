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

## 2026-05-06 CST — Web preview seven-segment clock UI pass

- Updated only the web preview fixed digital-clock UI to follow the provided reference image more closely.
- Replaced the plain text digital clock with a CSS-rendered seven-segment `HH:mm:ss` display, including dark inactive segments, bright green active segments, glow, and heavier 3D shadowing.
- Adjusted the preview device frame, black screen surface, title, right-side date, and top page controls to match the reference layout more closely.
- Kept the existing page switching, countdown setup, calendar page, focus behavior, and clock update loop intact.
- Render-checked `web-preview/index.html` in local Chrome at 1600x900 and saved `dist/web-preview-check.png`.
- Verified the rendered clock has 6 digit blocks and 2 colon blocks, with no overlap between the time, date, and top controls.

## 2026-05-06 CST — Web preview layout comments and click particles

- Checked GitHub `main` for the previous web-preview particle behavior; the prior version used a `starfieldCanvas` click burst with roughly 520 particles.
- Reintroduced the click particle burst effect in the web preview with a transparent canvas overlay inside the preview screen.
- Upgraded the current particle implementation toward the prior starfield-style burst: multi-color glowing particles, trails, delayed outward spread, and a 3 second fade.
- Kept the particle canvas pointer-transparent so existing buttons and page switching remain clickable.
- Adjusted the digital time area so the seven-segment digits use a bottom offset locked to `10cqw`, matching 10% of the screen width.
- Added runtime layout syncing for the date label so its width follows the span from the `月` button left edge to the `专注` button right edge, with proportional font sizing.
- Reduced the individual top button background size and added a shared pill-shaped control frame behind all three buttons.
- Local command-based verification could not be run in this Codex sandbox because Windows process launch was blocked by `CreateProcessAsUserW failed: 5`.

## 2026-05-06 CST — Web preview digit vertical alignment tweak

- Moved the seven-segment digital clock lower by changing its bottom anchor from `10cqw` to `2.4cqw`, aligning the digit baseline closer to the marked green guide line.
- Kept particle effects, date placement, controls, and other fixed UI unchanged.

## 2026-05-06 CST — Android LCD UI sync attempt

- Updated the Android native `MainActivity.java` digital page to use a Canvas-rendered seven-segment `HH:mm:ss` clock instead of plain text.
- Added dark inactive segments, bright green active segments, glow/shadow treatment, top-left title, upper-right English weekday/date, and a shared top-control base behind `时` / `月` / `专注`.
- Added native click/tap starfield-style particles with multi-color sparks, roughly matching the web-preview interaction style.
- Kept calendar, countdown setup, focus countdown, fullscreen, keep-awake, and landscape behavior intact.
- Attempted to run the APK build from this Codex desktop sandbox, but Windows process launch is blocked here with `CreateProcessAsUserW failed: 5`; APK rebuild could not be completed in this environment.
- Synced the Android source change to GitHub `main` in commit `bf8e31c663feab2ef97616a5d51a8a752b9dd0ca`.

## 2026-05-06 CST — Fresh Android APK build with brightness gesture

- Confirmed the installed APK issue was caused by `dist/FoldDeskClock-debug.apk` still being the old 08:20 build while local source already contained newer LCD work.
- Added hidden in-app brightness control: press/drag vertically inside the left 20% of the screen; swipe up to brighten and down to dim. This adjusts only the current app window brightness.
- Kept the hidden brightness gesture from spawning click particles, while normal taps elsewhere still trigger the starfield effect.
- Bumped Android version to `versionCode 2` / `versionName 0.2.0` in Gradle and the manual fallback packaging path so device installs clearly update over the old APK.
- Rebuilt the debug APK successfully with `./build-apk.sh`.
- Verified outputs exist at `dist/FoldDeskClock-debug.apk` and `android-app/app/build/outputs/apk/debug/app-debug.apk`; both are 23 KB with timestamp 2026-05-06 22:57 CST.
- Verified `apksigner verify --verbose --print-certs` passes with v2/v3 signatures.
- Verified `aapt dump badging` reports package `com.ybblh2.folddeskclock`, `versionCode='2'`, and `versionName='0.2.0'`.
- APK SHA256: `46810278b8b44d0d1afd8bea722fe2d5ec2858ad2e644085c6a5a1072ec77235`.

## 2026-05-06 CST — Android top label overlap fix

- Adjusted the Android LCD digital page after Fold6 screenshot QA showed `桌面时钟` and `WED 5 / 6` were being covered by the oversized seven-segment digits.
- Moved both text groups onto the same horizontal line as the top `时` / `月` / `专注` controls.
- Kept `桌面时钟` anchored on the left and right-aligned the date label immediately before the `时` button.
- Shared the control layout calculation between labels and buttons so their vertical alignment stays consistent across landscape sizes.
- Bumped Android package metadata to `versionCode 3` / `versionName 0.2.1` for a clearly installable new APK.
- Rebuilt `dist/FoldDeskClock-debug.apk`; output size is 24 KB with timestamp 2026-05-06 23:38 CST.
- Verified `apksigner verify --verbose --print-certs` passes with v2/v3 signatures.
- Verified `aapt dump badging` reports package `com.ybblh2.folddeskclock`, `versionCode='3'`, and `versionName='0.2.1'`.
- Verified `zipalign -c -p 4` passes.
- APK SHA256: `fdb4f7eb199c09cd873d171cd65732e01d15dbf64c78bbe6db10bdce2509fde2`.

## 2026-05-23 CST — Web preview layout & texture sync with Android native app

- Synchronized the Web Preview (`web-preview/`) layout with the Android native app's top bar layout to match Fold6 landscape proportions.
- Moved `桌面时钟` and `#dateLabel` onto the same horizontal row as the top controls.
- Positioned `桌面时钟` on the top-left, and placed `#dateLabel` inside a new `.top-controls-wrapper` container immediately before the `时` / `月` / `专注` button group.
- Removed the outdated `.side-info` container and clean-positioned the elements purely with CSS Flexbox to prevent resizing lag and coordinate mismatches.
- Updated JavaScript `showPage` to toggle date visibility (visible only on `digital` page) and keep controls visible in all modes, matching the Android application behavior.
- Replaced the glossy 3D segment borders, box-shadows, and yellow-green gradients with a flat-matte light pastel green background (`#e1ffb4`) and soft glowing neon filters (`filter: drop-shadow`) to match the Android native canvas drawing look.
- Set inactive segments to have a solid dark green-grey center fill and a 1.5px semi-transparent green border outline using `inset: 1.5px` on `::before` pseudo-elements.
- Aligned the screen background gradient precisely with the Android linear and radial gradient colors from `drawDeviceGlass`.
- Verified Javascript syntax with `node --check` and tested the layout successfully in the Chrome browser under simulated Fold6 resolution.

## 2026-06-03 CST — Android launcher icon

- Added the approved Fold Desk Clock launcher icon to Android mipmap resources.
- Preserved the approved tent/time artwork and used the rounded-outline icon variant with transparent corners.
- Updated the Android manifest to reference `@mipmap/ic_launcher` and `@mipmap/ic_launcher_round`.
- Kept existing web-preview changes untouched in this round.
- Verified all generated icon density PNGs have the expected sizes and transparent corners.
- Built the Android debug APK from `/mnt/d/Project/fold-desk-clock` with `./build-apk.sh`; output is `dist/FoldDeskClock-debug.apk` at 188 KB.
- Verified the APK contains 10 `ic_launcher` resources and `aapt dump badging` reports launcher icon resources for mdpi through xxhdpi.
- Pushed branch `codex/android-launcher-icon` and opened draft PR `https://github.com/jantong-1/fold-desk-clock/pull/1`.

## 2026-06-03 CST — Local rainbow battery bar preview

- Added a right-edge animated rainbow battery bar to the web preview.
- Added matching Android Canvas drawing for the rainbow battery bar.
- Web preview uses the Battery Status API when available and falls back to a full visual bar when unavailable.
- Android reads current battery level from `ACTION_BATTERY_CHANGED`.
- Verified `node --check web-preview/app.js`.
- Verified text diffs with `git diff --check`.
- Built the Android debug APK from `/mnt/d/Project/fold-desk-clock` with `./build-apk.sh`; output is `dist/FoldDeskClock-debug.apk` at 203 KB.
- Browser visual QA passed for digital, calendar, setup, and focus pages; GitHub sync is pending user approval.
- After phone screenshot feedback showed the Android battery bar looked green rather than rainbow, replaced the Android bar fill with segmented animated HSV stripes and switched the glow away from green dominance.
- Bumped Android version metadata to `versionCode 4` / `versionName 0.2.2` for the GitHub release.
- Rebuilt `dist/FoldDeskClock-debug.apk`; output size is 191,847 bytes with timestamp 2026-06-03 11:23 CST.
- Verified `aapt dump badging` reports package `com.ybblh2.folddeskclock`, `versionCode='4'`, and `versionName='0.2.2'`.
- APK SHA256: `8E8ACD2564CE9288306196B475E89FB3B8B0A968511B64395CBE5D00AFEDC79B`.
- Synced the rainbow battery bar changes to GitHub `main` via PR `https://github.com/jantong-1/fold-desk-clock/pull/2`.
- Published GitHub release `v0.2.2`: `https://github.com/jantong-1/fold-desk-clock/releases/tag/v0.2.2`.
