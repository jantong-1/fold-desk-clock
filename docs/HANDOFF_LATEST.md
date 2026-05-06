# Latest Handoff

## Last Updated

2026-05-06 CST

## Last Session Goal

Fix the APK install failure risk caused by the brittle tiny hand-assembled debug package.

## Completed

- Converted `android-app/app/build.gradle` from custom manual `aapt2` / `javac` / `d8` Gradle tasks to the standard Android Gradle Plugin `com.android.application`.
- Added root Android Gradle Plugin declaration:
  - `com.android.application` version `8.6.1`
- Configured normal Android app identity:
  - namespace/applicationId `com.ybblh2.folddeskclock`
  - compileSdk 35
  - minSdk 26
  - targetSdk 35
  - versionCode 1
  - versionName `0.1.0`
- Kept the Java custom `View` UI unchanged.
- Kept launcher activity exported and landscape.
- Removed manifest `package` and manifest `uses-sdk`; Gradle now owns package and SDK metadata.
- Added explicit debug signing scheme flags in Gradle config for v2/v3 signing.
- Updated `build-apk.sh`:
  - exports pinned JDK/SDK/Gradle paths
  - uses `/tmp/fold-desk-clock-gradle-home` to avoid stale native Gradle cache failures
  - runs normal `:app:assembleDebug`
  - copies `android-app/app/build/outputs/apk/debug/app-debug.apk` to `dist/FoldDeskClock-debug.apk`
  - keeps a direct Android build-tools fallback only if Gradle/AGP cannot run

## Modified Files

- `docs/current_task.md`
- `android-app/build.gradle`
- `android-app/app/build.gradle`
- `android-app/app/src/main/AndroidManifest.xml`
- `build-apk.sh`
- `docs/11_dev_log.md`
- `docs/HANDOFF_LATEST.md`

## APK Output

Windows path:

- `D:\Project\fold-desk-clock\dist\FoldDeskClock-debug.apk`

WSL path:

- `/mnt/d/Project/fold-desk-clock/dist/FoldDeskClock-debug.apk`

Source build output:

- `/mnt/d/Project/fold-desk-clock/android-app/app/build/outputs/apk/debug/app-debug.apk`

Current size:

- 19 KB

SHA256:

- `079581cb11b03d4abc6074007e57eee072ac7584fc8f6ade6b159d95afb79990`

## Build Command

From WSL project root:

```bash
./build-apk.sh
```

From Windows:

- Double click `D:\Project\fold-desk-clock\build-apk-win.bat`

## Checks Run

- `./build-apk.sh` — BUILD SUCCESSFUL via standard Android Gradle Plugin path.
- `ls -lh dist/FoldDeskClock-debug.apk android-app/app/build/outputs/apk/debug/app-debug.apk` — both outputs exist, size shown as 19K.
- `apksigner verify --verbose --print-certs dist/FoldDeskClock-debug.apk` — verifies with Android debug certificate using v2/v3.
- `aapt dump badging dist/FoldDeskClock-debug.apk` confirmed:
  - package `com.ybblh2.folddeskclock`
  - versionName `0.1.0`
  - min SDK 26
  - target SDK 35
  - launchable activity `com.ybblh2.folddeskclock.MainActivity`
- `zipalign -c -p 4 dist/FoldDeskClock-debug.apk` — passed.
- `adb devices` — no connected Android device shown.

## Device Install

- Not verified locally because no Android device is connected to this WSL environment.
- If the Fold6 still refuses installation, collect the exact Android installer message or run `adb install -r dist/FoldDeskClock-debug.apk` from a machine that sees the phone, then use that error as the next root-cause signal.

## Open Issues

- The APK is still physically small because the app is a single Java custom Canvas view with only values resources; small size alone is not proof of an invalid APK.
- Install must still be tested on the Samsung Fold6.
- If installation still fails, the next likely causes are transfer/file-manager blocking, stale conflicting package on device, or a device-side install policy/error that needs the exact message.

## Next Recommended Task

Install `D:\Project\fold-desk-clock\dist\FoldDeskClock-debug.apk` on the Samsung Fold6. If it still fails, report the exact installer error text/screenshot so the next round can target the actual Android install failure instead of guessing.

## New Session Startup Instruction

Read only:
1. AGENTS.md
2. docs/AI_STATE.md
3. docs/current_task.md
4. docs/HANDOFF_LATEST.md

Do not read other docs unless `docs/current_task.md` explicitly requires them.
