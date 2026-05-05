# Latest Handoff

## Last Updated

2026-05-06 CST

## Last Session Goal

Create the first installable Android debug APK for Samsung Fold6 testing.

## Completed

- Prepared a portable no-sudo Android build environment under `/mnt/d/Project/.agent-cache/fold-desk-clock-build`.
- Created a minimal native Android Java project under `android-app/`.
- Implemented first APK UI with:
  - Big Apple StandBy-style digital clock page.
  - Analog clock + full current-month calendar page.
  - Countdown setup overlay with 5/15/25/45/60 min presets and -5/+5.
  - Focus countdown page with pause/end and progress bar.
- Forced landscape orientation.
- Kept screen awake while app is open.
- Added build scripts:
  - `build-apk.sh`
  - `build-apk-win.bat`
- Built debug APK successfully.

## Modified Files

- `docs/current_task.md`
- `docs/11_dev_log.md`
- `docs/HANDOFF_LATEST.md`
- `android-app/settings.gradle`
- `android-app/build.gradle`
- `android-app/app/build.gradle`
- `android-app/app/src/main/AndroidManifest.xml`
- `android-app/app/src/main/java/com/ybblh2/folddeskclock/MainActivity.java`
- `android-app/app/src/main/res/values/strings.xml`
- `android-app/app/src/main/res/values/colors.xml`
- `android-app/app/src/main/res/values/styles.xml`
- `android-app/README.md`
- `build-apk.sh`
- `build-apk-win.bat`

## APK Output

Windows path:

- `D:\Project\fold-desk-clock\dist\FoldDeskClock-debug.apk`

WSL path:

- `/mnt/d/Project/fold-desk-clock/dist/FoldDeskClock-debug.apk`

Source build output:

- `/mnt/d/Project/fold-desk-clock/android-app/app/build/outputs/apk/debug/app-debug.apk`

## Build Command

From WSL project root:

```bash
./build-apk.sh
```

From Windows:

- Double click `D:\Project\fold-desk-clock\build-apk-win.bat`

## Checks Run

- `./build-apk.sh` — BUILD SUCCESSFUL.
- Verified `dist/FoldDeskClock-debug.apk` exists and is non-zero size.
- Verified `android-app/app/build/outputs/apk/debug/app-debug.apk` exists.
- `apksigner verify --print-certs dist/FoldDeskClock-debug.apk` — signed with Android debug certificate.
- `aapt dump badging dist/FoldDeskClock-debug.apk` confirmed:
  - package `com.ybblh2.folddeskclock`
  - versionName `0.1.0`
  - min SDK 26
  - target SDK 35
  - launchable activity `com.ybblh2.folddeskclock.MainActivity`
- SHA256: `146f57aeea0aa0e70d78355e9b3b4606c758ab0826dd2982aae6bc21ca921420`

## Git

- Branch: `main`
- Browser preview commit: current history contains `feat: add browser preview MVP`.
- Android APK source changes pending commit at time of handoff update.
- APK file itself is under ignored `dist/` output and should generally not be committed unless explicitly requested.

## Open Issues

- This is a first installable MVP APK for visual/interaction testing only.
- UI is implemented as a custom Canvas view; visual fidelity likely needs tuning on the actual Fold6 screen.
- No system Focus/Do Not Disturb or sound restoration yet.
- No weather/real alarm integration yet.
- APK has no custom launcher icon yet.

## Next Recommended Task

Install `D:\Project\fold-desk-clock\dist\FoldDeskClock-debug.apk` on the Samsung Fold6, test landscape/outer-screen behavior, and report visual issues for the next scoped adjustment round.

## New Session Startup Instruction

Read only:
1. AGENTS.md
2. docs/AI_STATE.md
3. docs/current_task.md
4. docs/HANDOFF_LATEST.md

Do not read other docs unless docs/current_task.md explicitly requires them.
