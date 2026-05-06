# AI_STATE — Fold Desk Clock

Last updated: 2026-05-06 08:58 CST

## Stable Product Decisions

- Target device: Samsung Galaxy Z Fold6 first.
- Main usage: phone half-open on desk or inverted tent mode with outer screen facing user.
- Active project path: `/home/janwsl/workspace/fold-desk-clock` inside WSL. Do not use the old Windows-mounted project path for ongoing work.
- Preview strategy: use browser preview for visual iteration when useful; Android APK is now available for native/device behavior checks.
- Visual reference: Apple iOS StandBy style.
- Main UI style: black background, large high-contrast digits, minimal controls.
- Main pages:
  1. Big digital clock / big countdown display.
  2. Analog clock + full month calendar.
  3. Countdown setup screen/panel.
- Focus mode: simply switches big time digits into countdown digits.
- MVP excludes task management, login, cloud sync, statistics, theme store, and weather API.

## Technical Direction

Current implementation:
- Plain browser web preview under `web-preview/` remains available.
- Native Android Java/Canvas app exists under `android-app/`.
- WSL-local Android build toolchain lives under `/home/janwsl/workspace/.agent-cache/fold-desk-clock-build`.
- APK output: `/home/janwsl/workspace/fold-desk-clock/dist/FoldDeskClock-debug.apk`.

## Collaboration Workflow

- Hermes writes product/design/task docs.
- Codex reads AGENTS.md + docs/current_task.md and implements scoped files.
- Codex updates docs/11_dev_log.md and docs/HANDOFF_LATEST.md after each round.
