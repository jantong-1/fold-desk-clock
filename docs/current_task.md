# Current Task — Build Android Debug APK MVP

Last updated: 2026-05-06 00:43 CST

## Task Name

Create first installable Android debug APK for Fold Desk Clock.

## Read First

Read only these files before implementation:
1. `AGENTS.md`
2. `docs/AI_STATE.md`
3. `docs/current_task.md`
4. `docs/app_design.md`
5. Existing `web-preview/index.html`, `web-preview/styles.css`, `web-preview/app.js` only as visual/interaction reference.

Do not read unrelated historical files.

## Goal

Create a minimal native Android project that builds an installable debug APK for Samsung Galaxy Z Fold6. The APK should provide the same core MVP experience as the browser preview:

- Apple StandBy-style black landscape desk clock.
- Big digital clock page.
- Analog clock + full current-month calendar page.
- Countdown setup.
- Big focus countdown.

## Build Environment Available

A portable build environment exists outside the repo:

- `JAVA_HOME=/mnt/d/Project/.agent-cache/fold-desk-clock-build/jdk-17`
- `ANDROID_HOME=/mnt/d/Project/.agent-cache/fold-desk-clock-build/android-sdk`
- `GRADLE=/mnt/d/Project/.agent-cache/fold-desk-clock-build/gradle-8.7/bin/gradle`
- Installed SDK: `platforms;android-35`, `build-tools;35.0.0`, `platform-tools`.

Use these env vars in commands if needed:

```bash
export JAVA_HOME=/mnt/d/Project/.agent-cache/fold-desk-clock-build/jdk-17
export ANDROID_HOME=/mnt/d/Project/.agent-cache/fold-desk-clock-build/android-sdk
export ANDROID_SDK_ROOT=$ANDROID_HOME
export PATH=$JAVA_HOME/bin:$ANDROID_HOME/platform-tools:/mnt/d/Project/.agent-cache/fold-desk-clock-build/gradle-8.7/bin:$PATH
```

## Allowed Files to Create/Modify

You may create/modify only:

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
- `docs/11_dev_log.md`
- `docs/HANDOFF_LATEST.md`

If a minimal Android resource file is absolutely required for build correctness, create it under `android-app/app/src/main/res/` and document why in `docs/11_dev_log.md`.

Do not modify `web-preview/` in this task.

## Implementation Requirements

Prefer a simple native Android Java implementation with a custom `View`, not Compose/Kotlin, to keep dependencies light.

Recommended approach:

- Gradle Android application project under `android-app/`.
- Package: `com.ybblh2.folddeskclock`.
- App label: `Fold Desk Clock`.
- minSdk: 26 or lower if convenient.
- target/compile SDK: 35.
- MainActivity in Java.
- Custom View draws all screens using Canvas/Paint.

## Android UI Requirements

### General

- Force landscape orientation in manifest/activity.
- Keep screen on while the app is open.
- Black background.
- Hide action bar/title bar/status/nav bars as much as practical for MVP immersive feel.
- Work offline; no permissions required for the first APK.

### Screen 1 — Big Digital Clock

- Very large soft-green digital time, similar to browser preview/Apple StandBy.
- Small right-side date/weather/alarm placeholders.
- Tap controls or zones may switch screen/open setup.

### Screen 2 — Analog Clock + Month Calendar

- Left analog clock with white tick marks/numbers and red/orange second hand.
- Right full current month grid in Chinese weekday order: `日 一 二 三 四 五 六`.
- Month title in red/accent color.
- Today highlighted in red.

### Screen 3 — Countdown Setup

- Simple overlay/panel.
- Selected duration shown as `25:00`.
- Quick durations: 5, 15, 25, 45, 60 minutes.
- -5/+5 adjustment.
- Start focus and cancel.

### Screen 4 — Focus Countdown

- Big countdown digits.
- Status text `专注中`, `已暂停`, or `专注完成`.
- Pause/resume and end controls.
- Progress bar.
- Completion state with repeat/return behavior if practical.

## Interaction Requirements

Because this is a quick installable MVP, simple touch zones are acceptable:

- Tap top/right or explicit drawn buttons to switch clock/calendar/open focus setup.
- In setup, tap quick duration areas and start/cancel buttons.
- In focus, tap pause/end buttons.

The UI does not need to be perfect, but must be installable and usable enough for Fold6 visual testing.

## Build Script Requirements

Create `build-apk.sh` that:

1. Exports the portable JAVA_HOME/ANDROID_HOME/PATH values listed above.
2. Runs Gradle from repo root or android-app root.
3. Builds debug APK.
4. Copies the resulting APK to a convenient stable output path:
   - `dist/FoldDeskClock-debug.apk`

Create `build-apk-win.bat` that can be double-clicked from Windows and invokes WSL to run `build-apk.sh` for this project path.

## Verification

Run:

```bash
./build-apk.sh
```

Verify:

- `dist/FoldDeskClock-debug.apk` exists.
- APK file size is non-zero.
- `android-app/app/build/outputs/apk/debug/app-debug.apk` exists.

## Documentation Updates

At completion:

1. Append a concise entry to `docs/11_dev_log.md`.
2. Update `docs/HANDOFF_LATEST.md` with changed files, build command, APK path, checks run, and open issues.

## Definition of Done

Done when:

- Android project exists under `android-app/`.
- `./build-apk.sh` succeeds.
- `dist/FoldDeskClock-debug.apk` exists and is installable as a debug APK.
- Dev log and handoff are updated.
