# Current Task — Build Web Preview MVP

Last updated: 2026-05-06 00:03 CST

## Task Name

Build first browser web preview for Fold Desk Clock.

## Read First

Read only these files before implementation:
1. `AGENTS.md`
2. `docs/AI_STATE.md`
3. `docs/current_task.md`
4. `docs/app_design.md`

Do not read unrelated historical files.

## Goal

Create a Windows-browser preview of the Fold6 Apple StandBy-style desk clock app, so the user can review UI/interaction without installing an APK.

## Allowed Files to Create/Modify

You may create/modify only:

- `web-preview/index.html`
- `web-preview/styles.css`
- `web-preview/app.js`
- `preview-win.bat`
- `docs/11_dev_log.md`
- `docs/HANDOFF_LATEST.md`

Do not modify files outside this allowlist.

## Forbidden Scope

Do not create Android native project files yet.
Do not add package manager files such as `package.json` unless absolutely necessary; prefer plain HTML/CSS/JS.
Do not add external dependencies.
Do not implement real weather API, accounts, cloud sync, task management, statistics, theme store, or AI features.
Do not perform unrelated refactors.

## UI Requirements

Build a polished browser preview with a simulated Fold6 outer-screen landscape display.

The preview must include:

### 1. Big Digital Clock Page

- Black background.
- Very large Apple StandBy-like digital time, e.g. current time.
- Digits should occupy most of display height.
- Soft green default digit color.
- Small right-side info similar to Apple reference:
  - day/date
  - optional static weather placeholder
  - optional next alarm placeholder

### 2. Analog Clock + Full Month Calendar Page

- Left: analog clock face with white marks/numbers and orange/red second hand.
- Right: full current month calendar.
- Month title in red/accent color.
- Weekday row in Chinese: `日 一 二 三 四 五 六`.
- Today highlighted with red circle.
- This must be a full month grid, not a date card.

### 3. Countdown Setup Panel/Page

- Opens from the clock screen through an obvious control in browser preview.
- Shows selected duration as large `25:00` style text.
- Quick duration buttons: 5, 15, 25, 45, 60 minutes.
- `-5` and `+5` adjustment buttons.
- Primary button: `开始专注`.
- Secondary action: cancel/close.

### 4. Focus Countdown State

- After start, main display becomes large countdown digits.
- Show minimal status text such as `专注中`.
- Include pause/resume and end controls, preferably auto/low-key style.
- Countdown should tick down in the browser.
- When complete, show completion state and allow `再来一次` / `返回时钟`.

## Interaction Requirements

- Provide clear controls for:
  - switch between digital clock and calendar pages
  - open countdown setup
  - start countdown
  - pause/resume
  - end countdown
  - return to clock
- Also support keyboard shortcuts if simple:
  - ArrowLeft/ArrowRight: switch pages when not focusing
  - Space: pause/resume during focus
  - Escape: close setup or end overlay

## Responsive/Preview Requirements

- Must look good in a normal Windows desktop browser.
- Show a Fold6-like horizontal phone frame or constrained viewport.
- The inner display should resemble a phone outer screen placed landscape.
- The UI should remain centered on the page.

## Windows Launch Script

Create `preview-win.bat` so the user can double click it from Windows.

It should open `web-preview/index.html` in the default Windows browser. Keep it simple and robust for a project located at `D:\Project\fold-desk-clock`.

## Documentation Updates

At completion:

1. Append a concise entry to `docs/11_dev_log.md`.
2. Update `docs/HANDOFF_LATEST.md` with:
   - files changed
   - preview instructions
   - checks run
   - open issues

## Verification

Run at least one simple verification such as:

- ensure all required files exist
- no broken local file references
- if possible, open the HTML manually or confirm it is static and dependency-free

## Definition of Done

Done when:

- Browser preview files exist.
- `preview-win.bat` exists.
- The preview implements all four UI surfaces.
- The user can preview without APK installation.
- Dev log and handoff are updated.
