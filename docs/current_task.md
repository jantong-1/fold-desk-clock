# Current Task — Match Web Preview to Android Final UI

Last updated: 2026-05-06 CST

Status: completed; browser QA passed; GitHub sync pending final commit/push.

## Task Name

Update `web-preview/` so the browser preview visually matches the current Android native phone UI.

## User Request

用户反馈：当前的 `web-preview` 不是最终效果。需要按照 Android 手机端最终效果修改，并同步 GitHub。要求：`web-preview` 里看起来的样子要和手机端保持一致。

Active project path:

- `/home/janwsl/workspace/fold-desk-clock`

Do not use the old Windows-mounted project path.

## Read First

Read only these files before implementation:
1. `AGENTS.md`
2. `docs/AI_STATE.md`
3. `docs/current_task.md`
4. `docs/HANDOFF_LATEST.md`
5. `android-app/app/src/main/java/com/ybblh2/folddeskclock/MainActivity.java`
6. `web-preview/index.html`
7. `web-preview/styles.css`
8. `web-preview/app.js`
9. `docs/11_dev_log.md`

Do not read unrelated historical files unless a command error specifically requires it.

## Goal

Make the browser preview match the current Android Canvas implementation as closely as a static browser preview can:

1. Digital page must display seconds like Android: `H:mm:ss`.
2. Digital page proportions should mirror Android `drawDigitalPage`:
   - Black screen background.
   - Title `桌面时钟` around left/top.
   - Large green time begins near left side and occupies the main left content area.
   - Right info column remains around 77% screen width with 日期 / 天气 / 闹钟.
   - Controls at top-right match Android pill positions/size feel.
3. Calendar page should mirror Android `drawCalendarPage`:
   - Analog clock at left around 28% width / 52% height.
   - Month calendar at right around 57% width / 17% height / 34% width / 68% height.
   - Red current day, red month title, black background.
4. Focus page and setup overlay should mirror Android proportions and visual hierarchy.
5. Keep web preview dependency-free: plain HTML/CSS/JS only.
6. Keep interactions working: page buttons, setup modal, duration buttons, focus start/pause/end.

## Allowed Files to Modify

- `web-preview/index.html`
- `web-preview/styles.css`
- `web-preview/app.js`
- `preview-win.bat` only if needed for WSL-local path behavior
- `docs/11_dev_log.md`
- `docs/HANDOFF_LATEST.md`
- `docs/current_task.md`

Do not modify Android native source in this round.
Do not add package managers, React/Vue/Flutter/Compose, or external dependencies.

## Implementation Guidance

Use the Android native `MainActivity.java` as visual source of truth. Useful constants/proportions:

- Colors:
  - BG: `rgb(5,5,5)` / `#050505`
  - INK: `rgb(247,247,242)` / `#f7f7f2`
  - MUTED: alpha about 150/255 of INK
  - GREEN: `rgb(184,233,134)` / `#b8e986`
  - RED: `rgb(255,69,58)` / `#ff453a`
  - ORANGE: `rgb(255,159,10)` / `#ff9f0a`
- Digital page:
  - time format `H:mm:ss`
  - `infoX = w * 0.77`
  - title at `w * 0.075`, `h * 0.20`
  - time starts around `w * 0.055`, baseline around `h * 0.76`
  - time should dynamically fit before info column.
- Controls:
  - Android uses top `h * 0.05`, right `w - h * 0.05`, button width `h * 0.12`, height `h * 0.10`, gap `h * 0.02`.
- Calendar page:
  - clock center `w * 0.28`, `h * 0.52`, radius `min(w,h) * 0.31`
  - calendar area `x=w*0.57`, `y=h*0.17`, `w*0.34`, `h*0.68`
- Focus page:
  - status y around `h*0.22`
  - green time baseline around `h*0.63`, text size around `h*0.55`
  - progress bar around `w*0.62`, y `h*0.72`
  - buttons around y `h*0.80` to `h*0.91`
- Setup overlay:
  - dark overlay
  - panel roughly left `27%`, top `12%`, right `73%`, bottom `88%`

Because web text metrics differ from Android Canvas, use CSS/JS fitting where needed instead of exact font-size constants if it improves visual matching.

## Required Verification

Run from repo root:

```bash
pwd
git status --short --branch
node --check web-preview/app.js
```

Then perform browser visual QA:

1. Open `web-preview/index.html`.
2. Verify the default digital page has seconds and resembles Android layout.
3. Click calendar page and verify layout resembles Android.
4. Open setup panel and verify proportions.
5. Start focus mode and verify countdown page resembles Android.
6. Check browser console for JS errors.

No APK rebuild is required unless Android files are changed, which they should not be in this round.

## Definition of Done

- `web-preview` digital page shows seconds and visually matches the Android phone UI layout.
- Calendar, setup, and focus views remain usable and closer to Android proportions.
- `node --check web-preview/app.js` passes.
- Browser visual QA completes with no console errors.
- `docs/11_dev_log.md` and `docs/HANDOFF_LATEST.md` are updated.
- Changes are committed and pushed to GitHub.
