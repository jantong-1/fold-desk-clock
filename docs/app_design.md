# Fold Desk Clock — App Design

Last updated: 2026-05-06

## 1. Product Positioning

Fold Desk Clock is a Samsung Galaxy Z Fold6 focused desktop clock and pomodoro countdown app.

It is not a complex pomodoro/task-management product. Its value is:

> Put the Fold6 half-open or in tent mode on a desk, and let the outer screen become an Apple StandBy-style landscape clock. In normal state it shows large time digits; in focus state the same large digits become a countdown.

## 2. Target Device and Preview Strategy

### Target Device

Primary target:
- Samsung Galaxy Z Fold6 outer screen, landscape orientation.

Physical positions:
1. Half-open desk mode: phone opens upward like a small laptop/desk clock.
2. Inverted tent mode: phone is placed like a tent, outer screen facing the user.

### Development Preview

Phase 1 uses browser preview on Windows:
- Project path: `/mnt/d/Project/fold-desk-clock`
- Preview folder: `web-preview/`
- Windows launch script: `preview-win.bat`

The browser preview must simulate the Fold6 outer-screen landscape display so UI can be reviewed without installing APKs.

## 3. Overall UI Direction

Visual keywords:
- Apple StandBy-inspired
- black background
- large readable digits
- minimal controls
- low-distraction
- landscape-first
- desk-clock feeling, not normal mobile-app feeling

Primary background:
- near black or pure black: `#000000` / `#050505`

Default clock color:
- soft green: close to Apple StandBy reference
- optional themes later: white, red, orange, blue

Typography:
- large, bold, rounded or condensed sans-serif digits
- use system fonts in browser preview, with CSS font fallbacks

## 4. Main Screens

MVP has four UI surfaces:

1. Big digital clock screen.
2. Analog clock + full month calendar screen.
3. Countdown setup screen/panel.
4. Big countdown focus screen.

The first two are the main display pages. The countdown screen is a state of the big digital display.

## 5. Screen 1 — Big Digital Clock

### Reference

Apple StandBy large digital clock reference.

### Layout

Landscape black screen.

Left/main area:
- Very large time digits, e.g. `9:41`.
- Digits should occupy roughly 65–80% of screen height.
- The time should feel close to full screen.

Right/minor area:
- Small date label, e.g. `MON 5`.
- Optional temperature placeholder, e.g. `76°`.
- Optional next alarm placeholder, e.g. `6:30 AM`.

For MVP browser preview, these right-side fields can be static or derived from current date. Weather does not need a real API.

### Interactions

- Horizontal switch to calendar clock screen.
- Open countdown setup via visible button in preview or click/long-press simulation.
- Browser preview can expose small invisible/low-key controls for easier review.

## 6. Screen 2 — Analog Clock + Full Month Calendar

### Reference

Apple StandBy analog clock + calendar reference.

### Layout

Landscape black screen split into two sides:

Left side:
- Large analog clock face.
- White numbers/marks.
- White hour/minute hands.
- Orange/red second hand.
- Minimal center cap.

Right side:
- Full current month calendar.
- Month title in red/accent color, e.g. `6月`.
- Weekday row: `日 一 二 三 四 五 六`.
- Date grid for the entire month.
- Today highlighted with red circle or red filled dot.

### Calendar Requirements

- Direct month calendar, not a simple date card.
- Show current month by default.
- MVP does not need month switching, holidays, lunar calendar, or event sync.

## 7. Screen 3 — Countdown Setup

### Purpose

Let the user choose a focus countdown duration quickly.

### Recommended Layout

Dark overlay or centered panel over the main clock:

- Title: `专注倒计时`
- Large selected duration: `25:00`
- Quick duration chips:
  - 5 min
  - 15 min
  - 25 min
  - 45 min
  - 60 min
- Fine adjustment:
  - `-5`
  - `+5`
- Primary action:
  - `开始专注`
- Secondary action:
  - `取消`

### MVP Recommendation

Use quick chips plus -5/+5 adjustment. Do not build wheel pickers in MVP.

## 8. Screen 4 — Big Countdown Focus Screen

### Core Rule

Focus mode is not a complex page. It is the big digital screen where the main digits become a countdown.

### Layout

- Black background.
- Very large countdown digits, e.g. `25:00`.
- Optional small status text: `专注中 · 轻点暂停`.
- Optional thin progress bar near bottom.
- Minimal controls only when user interacts:
  - pause/resume
  - end

### Behavior

- Countdown decreases once per second.
- When complete, show `00:00` and `专注完成`.
- Offer `再来一次` and `返回时钟`.

For browser preview, system focus/silent behavior is only represented in UI text; no Android permissions are needed.

## 9. Interaction Model

MVP browser preview should support obvious controls:

- Switch page: clock ↔ calendar.
- Open countdown setup.
- Start countdown.
- Pause/resume countdown.
- End countdown.
- Return to clock.

Later Android gesture design:
- single tap: show controls
- long press: open countdown setup
- double tap: start last countdown or pause/resume
- swipe left/right: switch between display pages when not focusing
- focus mode may disable page switching to avoid accidental touches

## 10. System Behavior for Future Android App

These are not required in the first browser preview, but must remain in product design:

- Lock landscape orientation for desk display.
- Keep screen on during clock/countdown.
- Try to activate Android Do Not Disturb/focus mode when starting focus.
- If permission is unavailable, fallback to recording current sound/vibration state and setting silent/no-vibration if allowed.
- Restore previous sound/vibration state when countdown ends.
- Provide night low-brightness mode.
- Prevent accidental touches in tent mode.

## 11. MVP Scope

### Must Have in Browser Preview

- `web-preview/index.html`
- `web-preview/styles.css`
- `web-preview/app.js`
- `preview-win.bat`
- Simulated Fold6 landscape device frame or viewport.
- Big digital clock screen similar to Apple StandBy reference.
- Analog clock + full month calendar screen similar to Apple StandBy reference.
- Countdown setup panel.
- Big countdown focus state.
- Basic interactions for switching and countdown.

### Must Not Have in Browser Preview

- Android APK.
- Native Android project.
- Package manager dependency unless explicitly needed.
- Weather API.
- Account/login.
- Cloud sync.
- Task list/statistics.
- Theme store.

## 12. Acceptance Criteria for First Preview

The first preview is acceptable if:

1. User can open it in Windows browser.
2. It visually resembles Apple StandBy-style black landscape clock UI.
3. Big digital digits are near full screen.
4. Calendar mode shows analog clock + full month calendar.
5. Countdown setup is simple and understandable.
6. Starting focus switches to large countdown digits.
7. The code remains simple and scoped to `web-preview/` plus docs/log files.
