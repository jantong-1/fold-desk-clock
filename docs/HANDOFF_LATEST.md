# Latest Handoff

## Last Updated

2026-05-06 CST

## Last Session Goal

Ensure the Android APK is built from the latest LCD/web-preview direction, add hidden brightness control, and sync the corrected source to GitHub.

## Completed

- Confirmed the previously installed app looked old because `dist/FoldDeskClock-debug.apk` was still the old 08:20 build.
- Updated Android native `MainActivity.java` to keep the LCD seven-segment `HH:mm:ss` clock and starfield tap particles.
- Added hidden brightness control: press and drag vertically in the left 20% of the screen; swipe up to brighten and down to dim.
- The brightness gesture adjusts only the current app window brightness.
- Bumped Android version to `versionCode 2` / `versionName 0.2.0`.
- Updated both Gradle config and `build-apk.sh` fallback metadata to use the new version.
- Rebuilt and verified a fresh debug APK.

## Modified Files

- `android-app/app/build.gradle`
- `android-app/app/src/main/java/com/ybblh2/folddeskclock/MainActivity.java`
- `build-apk.sh`
- `docs/11_dev_log.md`
- `docs/HANDOFF_LATEST.md`
- `web-preview/index.html`
- `web-preview/styles.css`
- `web-preview/app.js`

## APK Output

Windows path:

- `D:\Project\fold-desk-clock\dist\FoldDeskClock-debug.apk`

WSL path:

- `/mnt/d/Project/fold-desk-clock/dist/FoldDeskClock-debug.apk`

Current APK:

- Size: 23 KB
- Timestamp: 2026-05-06 22:57 CST
- SHA256: `46810278b8b44d0d1afd8bea722fe2d5ec2858ad2e644085c6a5a1072ec77235`
- Package: `com.ybblh2.folddeskclock`
- Version: `0.2.0`
- Version code: `2`

## Checks Run

From `/mnt/d/Project/fold-desk-clock`:

```bash
./build-apk.sh
ls -lh dist/FoldDeskClock-debug.apk android-app/app/build/outputs/apk/debug/app-debug.apk
sha256sum dist/FoldDeskClock-debug.apk
apksigner verify --verbose --print-certs dist/FoldDeskClock-debug.apk
aapt dump badging dist/FoldDeskClock-debug.apk
zipalign -c -p 4 dist/FoldDeskClock-debug.apk
```

Results:

- `./build-apk.sh` succeeded.
- APK outputs exist and are 23 KB.
- `apksigner` verifies v2/v3 signatures.
- `aapt dump badging` reports `versionCode='2'` and `versionName='0.2.0'`.
- `zipalign` passed.

## Install Note

Install this exact file:

- `D:\Project\fold-desk-clock\dist\FoldDeskClock-debug.apk`

If the device still shows the old UI after installing, uninstall the old `Fold Desk Clock` app once, then install this APK again. The new package is version `0.2.0`, so Android should normally update it directly.

## Open Issues

- Visual confirmation on the Samsung Fold6 is still needed for the native LCD proportions and hidden brightness gesture feel.

## New Session Startup Instruction

Read only:
1. AGENTS.md
2. docs/AI_STATE.md
3. docs/current_task.md
4. docs/HANDOFF_LATEST.md

Do not read other docs unless `docs/current_task.md` explicitly requires them.
