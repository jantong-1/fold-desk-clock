# AGENTS.md — Fold Desk Clock Project

## Project Identity

This project is a Samsung Galaxy Z Fold6 focused desk clock / pomodoro countdown app.

Primary product direction:
- Fold6 outer-screen landscape desktop clock experience.
- Apple StandBy-style black background and very large readable digits.
- Two main display pages: big digital clock/countdown, and analog clock + full month calendar.
- A simple countdown setup screen.
- No task management, accounts, cloud sync, statistics, or complex pomodoro system in MVP.

## Collaboration Roles

- Hermes/YBB-LH2: product planning, requirements, docs, task scoping, QA/acceptance.
- Codex: implementation only, following docs/current_task.md.

## Fresh Session Fast Path

At the start of any coding round, read only:
1. AGENTS.md
2. docs/AI_STATE.md
3. docs/current_task.md
4. docs/HANDOFF_LATEST.md

Do not read other docs unless docs/current_task.md explicitly asks for them.

## Current Task Rule

If docs/current_task.md exists, it is the source of truth for the active implementation round.

Follow its:
- Goal
- Allowed files
- Forbidden scope
- Acceptance criteria
- Verification steps

Do not expand scope or perform unrelated refactors.

## File Scope Discipline

Only modify files listed in docs/current_task.md.
If an additional file seems necessary, stop and report why instead of modifying it silently.

## Implementation Priorities

For the first web-preview MVP:
- Prioritize visual fidelity to the provided Apple StandBy references.
- Simulate Fold6 outer-screen landscape ratio in browser.
- Make the preview usable on Windows browser without APK installation.
- Keep the code simple: plain HTML/CSS/JS unless the task explicitly changes that.

## Completion Requirements

At the end of each coding round:
1. Update docs/11_dev_log.md.
2. Update docs/HANDOFF_LATEST.md.
3. Run the smallest useful verification command.
4. Report what was changed and how to preview it.

## Forbidden Unless Explicitly Requested

- Do not create Android native app files yet.
- Do not add React/Vue/Flutter/Compose unless requested.
- Do not add package managers or external dependencies unless requested.
- Do not implement cloud sync, login, task management, statistics, or AI features.
- Do not change project structure beyond the current task scope.
