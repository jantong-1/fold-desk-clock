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
