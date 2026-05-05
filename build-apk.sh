#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

export JAVA_HOME=/mnt/d/Project/.agent-cache/fold-desk-clock-build/jdk-17
export ANDROID_HOME=/mnt/d/Project/.agent-cache/fold-desk-clock-build/android-sdk
export ANDROID_SDK_ROOT="$ANDROID_HOME"
export PATH="$JAVA_HOME/bin:$ANDROID_HOME/platform-tools:/mnt/d/Project/.agent-cache/fold-desk-clock-build/gradle-8.7/bin:$PATH"

GRADLE=/mnt/d/Project/.agent-cache/fold-desk-clock-build/gradle-8.7/bin/gradle

cd "$ROOT_DIR/android-app"
"$GRADLE" --no-daemon :app:assembleDebug

mkdir -p "$ROOT_DIR/dist"
cp "$ROOT_DIR/android-app/app/build/outputs/apk/debug/app-debug.apk" "$ROOT_DIR/dist/FoldDeskClock-debug.apk"

ls -lh "$ROOT_DIR/dist/FoldDeskClock-debug.apk"
