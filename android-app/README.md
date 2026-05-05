# Fold Desk Clock Android MVP

Minimal native Android debug APK for Fold Desk Clock.

## Build

From the repository root:

```bash
./build-apk.sh
```

Output:

```text
dist/FoldDeskClock-debug.apk
```

The Gradle build is intentionally lightweight and uses the portable JDK, Android SDK, and Gradle paths from `docs/current_task.md`. It invokes Android SDK tools directly instead of requiring Android Gradle Plugin downloads.
