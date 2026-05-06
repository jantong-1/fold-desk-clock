# Latest Handoff

## Last Updated

2026-05-06 08:58 CST

## Last Session Goal

Move the active Fold Desk Clock workflow to the WSL-local project path and add sensor-based landscape rotation so the app works when the Fold6 is flipped into tent mode.

## Active Project Path

WSL path:

- `/home/janwsl/workspace/fold-desk-clock`

Windows UNC access path if needed for manual file access:

- `\\wsl.localhost\Ubuntu_Restore\home\janwsl\workspace\fold-desk-clock`

Ongoing build/development workflow should use the WSL path above. Do not use the old Windows-mounted project path for new work.

## Completed

- Confirmed the active repository root is `/home/janwsl/workspace/fold-desk-clock`.
- Confirmed Git repository is intact on branch `main`.
- Updated `build-apk.sh` to use WSL-local toolchain cache by default:
  - `/home/janwsl/workspace/.agent-cache/fold-desk-clock-build/jdk-17`
  - `/home/janwsl/workspace/.agent-cache/fold-desk-clock-build/gradle-8.7`
  - `/home/janwsl/workspace/.agent-cache/fold-desk-clock-build/android-sdk`
- Installed/verified the WSL-local Android build toolchain without relying on the old Windows-mounted cache.
- Updated `MainActivity` from fixed landscape:
  - `ActivityInfo.SCREEN_ORIENTATION_LANDSCAPE`
  to sensor landscape:
  - `ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE`
- Updated manifest activity orientation from:
  - `android:screenOrientation="landscape"`
  to:
  - `android:screenOrientation="sensorLandscape"`
- Kept the app landscape-only while allowing reverse landscape for inverted/tent-mode use.
- Kept fullscreen, immersive UI, and keep-screen-on behavior unchanged.

## Modified Files

- `android-app/app/src/main/java/com/ybblh2/folddeskclock/MainActivity.java`
- `android-app/app/src/main/AndroidManifest.xml`
- `build-apk.sh`
- `build-apk-win.bat`
- `docs/AI_STATE.md`
- `docs/current_task.md`
- `docs/11_dev_log.md`
- `docs/HANDOFF_LATEST.md`

## APK Output

WSL path:

- `/home/janwsl/workspace/fold-desk-clock/dist/FoldDeskClock-debug.apk`

Source build output:

- `/home/janwsl/workspace/fold-desk-clock/android-app/app/build/outputs/apk/debug/app-debug.apk`

Current size:

- 19 KB

SHA256:

- `50c55d2d2ba00f9d6977e5430ebd3c995a6d8a316ca35f2b275b17aa92515854`

## Build Command

From WSL project root:

```bash
cd /home/janwsl/workspace/fold-desk-clock
./build-apk.sh
```

## Checks Run

- `pwd` — confirmed `/home/janwsl/workspace/fold-desk-clock`.
- `git status --short --branch` — branch `main`; working tree has the current uncommitted task changes.
- `./build-apk.sh` — BUILD SUCCESSFUL via the standard Android Gradle Plugin path using WSL-local toolchain cache.
- `ls -lh dist/FoldDeskClock-debug.apk android-app/app/build/outputs/apk/debug/app-debug.apk` — both outputs exist and are 19 KB.
- `apksigner verify --verbose --print-certs dist/FoldDeskClock-debug.apk` — verifies with v2/v3 signatures.
- `aapt dump badging dist/FoldDeskClock-debug.apk` — confirms package `com.ybblh2.folddeskclock`, launcher `com.ybblh2.folddeskclock.MainActivity`, and landscape feature.
- `zipalign -c -p 4 dist/FoldDeskClock-debug.apk` — passed.

## Device Install / Tent-Mode Verification

- Not verified locally because no Android device is connected to this WSL environment.
- User should install the new APK on Samsung Fold6, open the app, then flip the phone into inverted tent mode.
- Expected behavior: the app remains landscape but rotates 180 degrees to match the physical orientation.

## Open Issues

- Physical Fold6 tent-mode verification pending.
- GitHub push/sync remains blocked until GitHub authentication is configured in WSL.

## New Session Startup Instruction

Read only:
1. `AGENTS.md`
2. `docs/AI_STATE.md`
3. `docs/current_task.md`
4. `docs/HANDOFF_LATEST.md`

Do not read other docs unless `docs/current_task.md` explicitly requires them.
