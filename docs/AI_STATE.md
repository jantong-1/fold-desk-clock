# AI_STATE — Fold Desk Clock

Last updated: 2026-05-06 00:03 CST

## Stable Product Decisions

- Target device: Samsung Galaxy Z Fold6 first.
- Main usage: phone half-open on desk or inverted tent mode with outer screen facing user.
- Preview strategy: first build a Windows browser web preview; avoid repeated APK installation during UI iteration.
- Visual reference: Apple iOS StandBy style.
- Main UI style: black background, large high-contrast digits, minimal controls.
- Main pages:
  1. Big digital clock / big countdown display.
  2. Analog clock + full month calendar.
  3. Countdown setup screen/panel.
- Focus mode: simply switches big time digits into countdown digits.
- MVP excludes task management, login, cloud sync, statistics, theme store, weather API, and Android native implementation.

## Technical Direction

Phase 1:
- Plain browser web preview under web-preview/.
- Windows quick launch via preview-win.bat.
- No APK needed for visual preview.

Phase 2 later:
- Native Android app, likely Kotlin + Jetpack Compose, after UI confirmation.

## Collaboration Workflow

- Hermes writes product/design/task docs.
- Codex reads AGENTS.md + docs/current_task.md and implements scoped files.
- Codex updates docs/11_dev_log.md and docs/HANDOFF_LATEST.md after each round.
