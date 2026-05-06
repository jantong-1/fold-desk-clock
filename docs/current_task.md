# Current Task — Sensor Landscape Rotation for Tent Mode

Last updated: 2026-05-06 CST

Status: completed locally; APK built and verified from the WSL-local project path. Device tent-mode verification pending on Samsung Fold6.

## Task Name

Allow the Android app to rotate between normal landscape and reverse landscape for Fold6 tent-mode use.

## User Request

用户已将项目迁移到 WSL 内部路径：

- `\\wsl.localhost\Ubuntu_Restore\home\janwsl\workspace\fold-desk-clock`
- WSL path: `/home/janwsl/workspace/fold-desk-clock`

从本轮开始，项目工作流应在 WSL 内部路径执行，不再使用旧 Windows 挂载路径 `D:\Project\fold-desk-clock` / `/mnt/d/Project/fold-desk-clock`，以减少跨文件系统性能开销。

用户反馈：当前项目没有加入屏幕自动旋转功能。手机反转过来使用帐篷模式时，画面依旧锁定原来的横屏方向。需要支持反向横屏，让帐篷模式时内容能自动转正。

## Read First

Read only these files before implementation:
1. `AGENTS.md`
2. `docs/AI_STATE.md`
3. `docs/current_task.md`
4. `docs/HANDOFF_LATEST.md`
5. `android-app/app/src/main/java/com/ybblh2/folddeskclock/MainActivity.java`
6. `android-app/app/src/main/AndroidManifest.xml`
7. `build-apk.sh`
8. `docs/11_dev_log.md`

Do not read unrelated historical files unless a command error specifically requires it.

## Goal

1. Confirm the active project path is `/home/janwsl/workspace/fold-desk-clock`.
2. Remove the app's hard lock to only one landscape direction.
3. Support sensor-based landscape rotation for both normal landscape and reverse landscape.
4. Keep the app landscape-only; do not introduce portrait layout requirements in this round.
5. Keep fullscreen and keep-screen-on behavior unchanged.
6. Keep the build workflow WSL-local; do not depend on `/mnt/d/Project/fold-desk-clock`.

## Allowed Files to Modify

- `android-app/app/src/main/java/com/ybblh2/folddeskclock/MainActivity.java`
- `android-app/app/src/main/AndroidManifest.xml`
- `build-apk.sh` only if needed to remove old Windows-mounted tool/cache paths
- `docs/11_dev_log.md`
- `docs/HANDOFF_LATEST.md`
- `docs/current_task.md`
- `docs/AI_STATE.md` only if updating stable workspace path/status is useful

Do not modify `web-preview/` in this round.
Do not add external Android dependencies.

## Implementation Guidance

- Replace the current hard landscape lock:
  - Java currently uses `ActivityInfo.SCREEN_ORIENTATION_LANDSCAPE`.
  - Manifest currently uses `android:screenOrientation="landscape"`.
- Prefer sensor landscape behavior:
  - Java: `ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE`
  - Manifest: `android:screenOrientation="sensorLandscape"`
- This should allow 0/180-degree landscape orientation changes while avoiding portrait.
- Keep `FLAG_KEEP_SCREEN_ON`, fullscreen, and immersive system UI behavior.

## Required Verification

Run from repo root:

```bash
pwd
git status --short --branch
./build-apk.sh
```

Then verify:

```bash
ls -lh dist/FoldDeskClock-debug.apk android-app/app/build/outputs/apk/debug/app-debug.apk
```

If Android build-tools are on PATH, also run:

```bash
apksigner verify --verbose dist/FoldDeskClock-debug.apk
```

## Definition of Done

- Active repo path is `/home/janwsl/workspace/fold-desk-clock`.
- Android activity uses sensor landscape instead of fixed landscape.
- Manifest uses `sensorLandscape` instead of fixed `landscape`.
- APK builds from the WSL-local project path.
- `docs/11_dev_log.md` and `docs/HANDOFF_LATEST.md` are updated.
- Device verification remains pending until the user installs on Fold6 and flips into tent mode.
