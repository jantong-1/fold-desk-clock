# Current Task — Digital Clock Seconds + Larger Time Area

Last updated: 2026-05-06 CST

Status: completed locally; APK built and verified. Device visual/install check pending on Samsung Fold6.

## Task Name

Update the main digital clock page to show seconds and enlarge the time area.

## User Request

用户希望当前桌面时钟主页面从 `时:分` 调整为显示 `时:分:秒`，并把绿色时间数字区域放大到截图红框区域。截图中的红框大致覆盖左侧主内容区域：从标题下方开始，到右侧信息栏之前结束，要求时间数字更充分占满该区域，但不要覆盖右上角页签按钮，也不要覆盖右侧日期/天气/闹钟信息栏。

## Read First

Read only these files before implementation:
1. `AGENTS.md`
2. `docs/AI_STATE.md`
3. `docs/current_task.md`
4. `docs/HANDOFF_LATEST.md`
5. `android-app/app/src/main/java/com/ybblh2/folddeskclock/MainActivity.java`
6. `build-apk.sh`
7. `docs/11_dev_log.md`

Do not read unrelated historical files unless a command error specifically requires it.

## Goal

On the Android native digital clock page:

1. Main time displays seconds, e.g. `8:10:05` or equivalent hour/min/sec format.
2. Time text is visually enlarged/repositioned to occupy the large left red-box area from the screenshot.
3. Keep the right-side info column readable and in place.
4. Keep controls/page switching behavior unchanged.
5. Rebuild the debug APK after changes.

## Allowed Files to Modify

- `android-app/app/src/main/java/com/ybblh2/folddeskclock/MainActivity.java`
- `docs/11_dev_log.md`
- `docs/HANDOFF_LATEST.md`
- `docs/current_task.md` only if marking task completion/status is useful

Do not modify Gradle/build packaging unless compilation specifically requires it.
Do not modify `web-preview/` in this round.

## Implementation Guidance

- Update `drawDigitalPage(Canvas c)`.
- Prefer `DateTimeFormatter.ofPattern("H:mm:ss")` or an equivalent explicit seconds display.
- Because seconds add width, choose text size and x/y coordinates so the full string fits in the left content area before the right-side info column.
- A good target is left aligned around `w * 0.07f`, with the baseline lower and text size tuned to fit around `w * 0.72f` max width / `h * 0.60f` height.
- Do not add new dependencies.

## Required Verification

Run from repo root:

```bash
./build-apk.sh
```

Then verify the APK exists:

```bash
ls -lh dist/FoldDeskClock-debug.apk android-app/app/build/outputs/apk/debug/app-debug.apk
```

If Android build-tools are on PATH, also run:

```bash
apksigner verify --verbose dist/FoldDeskClock-debug.apk
```

## Definition of Done

- Code displays seconds on the main digital clock page.
- Time text is larger/repositioned toward the red-box area while preserving the right info column.
- `./build-apk.sh` succeeds.
- `docs/11_dev_log.md` and `docs/HANDOFF_LATEST.md` are updated.
