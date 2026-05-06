# Current Task — Fix APK Install Failure

Last updated: 2026-05-06 CST

## Task Name

Make `dist/FoldDeskClock-debug.apk` install reliably on Android/Fold6.

## User Report

用户反馈：打包出来的 APK 无法安装，并且文件只有约 16 KB。当前 `dist/FoldDeskClock-debug.apk` 是手工 Gradle 任务用 `aapt2` / `javac` / `d8` / `zipalign` / `apksigner` 组装出的极简 APK，体积 16,787 bytes。虽然本地 `aapt dump badging` 能识别、`apksigner verify` 可通过 v2/v3，但真机安装失败，说明当前手工打包链路不够可靠，不能只用“非零大小”作为验收。

## Read First

Read only these files before implementation:
1. `AGENTS.md`
2. `docs/AI_STATE.md`
3. `docs/current_task.md`
4. `docs/HANDOFF_LATEST.md`
5. `android-app/settings.gradle`
6. `android-app/build.gradle`
7. `android-app/app/build.gradle`
8. `android-app/app/src/main/AndroidManifest.xml`
9. `android-app/app/src/main/java/com/ybblh2/folddeskclock/MainActivity.java`
10. `build-apk.sh`
11. `build-apk-win.bat`
12. `docs/11_dev_log.md`

Do not read unrelated historical files unless a command error specifically requires it.

## Goal

Replace the brittle 16 KB manually packaged APK with a normal Android debug APK that is much more likely to install on a Samsung Galaxy Z Fold6. Keep the app behavior/UI unchanged unless a manifest/build fix is required.

## Allowed Files to Modify

- `android-app/settings.gradle`
- `android-app/build.gradle`
- `android-app/app/build.gradle`
- `android-app/app/src/main/AndroidManifest.xml`
- `android-app/app/src/main/java/com/ybblh2/folddeskclock/MainActivity.java` only if compilation requires it
- `android-app/app/src/main/res/**` only if a minimal Android resource is required for normal packaging, e.g. launcher icon or values resource
- `android-app/README.md`
- `build-apk.sh`
- `build-apk-win.bat`
- `docs/11_dev_log.md`
- `docs/HANDOFF_LATEST.md`

Do not modify `web-preview/`.

## Implementation Guidance

Preferred fix:

1. Use the standard Android Gradle Plugin (`com.android.application`) and normal `:app:assembleDebug` packaging if available or downloadable in the current environment.
2. Keep Java/custom View implementation; do not introduce Kotlin, Compose, Flutter, React Native, or external UI dependencies.
3. Configure:
   - namespace/package `com.ybblh2.folddeskclock`
   - compileSdk 35
   - minSdk 26
   - targetSdk 35
   - debug signing/default debug build is fine
4. Ensure manifest remains installable:
   - `android:exported="true"` for launcher activity
   - landscape orientation
   - no unnecessary permissions
5. Update `build-apk.sh` so it builds with the fixed Gradle path and copies the real debug APK to `dist/FoldDeskClock-debug.apk`.

Fallback if AGP cannot be used after reasonable attempt:

- Keep manual packaging but improve install compatibility:
  - enable v1 + v2 + v3 signing explicitly where supported
  - verify zip alignment and signing with JAVA_HOME/PATH set
  - add any missing manifest/resource requirements discovered from build tools
  - document why AGP was not used and exactly what changed

## Required Verification

Run from repo root:

```bash
./build-apk.sh
```

Then verify:

```bash
export JAVA_HOME=/mnt/d/Project/.agent-cache/fold-desk-clock-build/jdk-17
export ANDROID_HOME=/mnt/d/Project/.agent-cache/fold-desk-clock-build/android-sdk
export ANDROID_SDK_ROOT=$ANDROID_HOME
export PATH=$JAVA_HOME/bin:$ANDROID_HOME/platform-tools:$ANDROID_HOME/build-tools/35.0.0:/mnt/d/Project/.agent-cache/fold-desk-clock-build/gradle-8.7/bin:$PATH
ls -lh dist/FoldDeskClock-debug.apk android-app/app/build/outputs/apk/debug/app-debug.apk
apksigner verify --verbose --print-certs dist/FoldDeskClock-debug.apk
aapt dump badging dist/FoldDeskClock-debug.apk
```

If `adb devices` shows a connected device, also run:

```bash
adb install -r dist/FoldDeskClock-debug.apk
```

If no device is connected, state that install-on-device could not be verified locally.

## Definition of Done

- `./build-apk.sh` succeeds.
- `dist/FoldDeskClock-debug.apk` exists and is no longer just the brittle 16 KB manual package, unless fallback is explicitly justified.
- `apksigner verify` passes.
- `aapt dump badging` shows package `com.ybblh2.folddeskclock` and launcher activity.
- If device is connected, `adb install -r` succeeds; otherwise clearly mark as not device-verified.
- `docs/11_dev_log.md` and `docs/HANDOFF_LATEST.md` are updated.
