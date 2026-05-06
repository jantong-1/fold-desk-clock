#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

export JAVA_HOME=/mnt/d/Project/.agent-cache/fold-desk-clock-build/jdk-17
export ANDROID_HOME=/mnt/d/Project/.agent-cache/fold-desk-clock-build/android-sdk
export ANDROID_SDK_ROOT="$ANDROID_HOME"
export GRADLE_USER_HOME=/tmp/fold-desk-clock-gradle-home
export PATH="$JAVA_HOME/bin:$ANDROID_HOME/platform-tools:$ANDROID_HOME/build-tools/35.0.0:/mnt/d/Project/.agent-cache/fold-desk-clock-build/gradle-8.7/bin:$PATH"

GRADLE=/mnt/d/Project/.agent-cache/fold-desk-clock-build/gradle-8.7/bin/gradle
BUILD_TOOLS="$ANDROID_HOME/build-tools/35.0.0"
APP_DIR="$ROOT_DIR/android-app/app"
FALLBACK_DIR="$APP_DIR/build/manual-fallback"
FALLBACK_MANIFEST="$FALLBACK_DIR/AndroidManifest.xml"
COMPILED_RES_DIR="$FALLBACK_DIR/compiled-res"
GENERATED_DIR="$FALLBACK_DIR/generated"
CLASSES_DIR="$FALLBACK_DIR/classes"
DEX_DIR="$FALLBACK_DIR/dex"
UNSIGNED_APK="$FALLBACK_DIR/FoldDeskClock-unsigned.apk"
UNALIGNED_APK="$FALLBACK_DIR/FoldDeskClock-debug-unaligned.apk"
DEBUG_KEYSTORE="$APP_DIR/build/debug.keystore"
APP_DEBUG_APK="$APP_DIR/build/outputs/apk/debug/app-debug.apk"

build_manual_fallback() {
  echo "Gradle/AGP build failed in this environment; using Android build-tools fallback with v1/v2/v3 debug signing." >&2

  rm -rf "$FALLBACK_DIR"
  mkdir -p "$COMPILED_RES_DIR" "$GENERATED_DIR" "$CLASSES_DIR" "$DEX_DIR" "$(dirname "$APP_DEBUG_APK")"

  sed 's/<manifest xmlns:android="http:\/\/schemas.android.com\/apk\/res\/android">/<manifest xmlns:android="http:\/\/schemas.android.com\/apk\/res\/android" package="com.ybblh2.folddeskclock">/' \
    "$APP_DIR/src/main/AndroidManifest.xml" > "$FALLBACK_MANIFEST"

  "$BUILD_TOOLS/aapt2" compile --dir "$APP_DIR/src/main/res" -o "$COMPILED_RES_DIR"
  "$BUILD_TOOLS/aapt2" link \
    -I "$ANDROID_HOME/platforms/android-35/android.jar" \
    --manifest "$FALLBACK_MANIFEST" \
    --java "$GENERATED_DIR" \
    --min-sdk-version 26 \
    --target-sdk-version 35 \
    --version-code 1 \
    --version-name 0.1.0 \
    -o "$UNSIGNED_APK" \
    "$COMPILED_RES_DIR"/*.flat

  mapfile -t JAVA_SOURCES < <(find "$APP_DIR/src/main/java" "$GENERATED_DIR" -name '*.java' -print)
  "$JAVA_HOME/bin/javac" \
    -encoding UTF-8 \
    -source 8 \
    -target 8 \
    -bootclasspath "$ANDROID_HOME/platforms/android-35/android.jar" \
    -d "$CLASSES_DIR" \
    "${JAVA_SOURCES[@]}"

  "$BUILD_TOOLS/d8" --min-api 26 --output "$DEX_DIR" $(find "$CLASSES_DIR" -name '*.class' -print)

  cp "$UNSIGNED_APK" "$UNALIGNED_APK"
  "$JAVA_HOME/bin/jar" uf "$UNALIGNED_APK" -C "$DEX_DIR" classes.dex

  if [[ ! -f "$DEBUG_KEYSTORE" ]]; then
    mkdir -p "$(dirname "$DEBUG_KEYSTORE")"
    "$JAVA_HOME/bin/keytool" \
      -genkeypair \
      -keystore "$DEBUG_KEYSTORE" \
      -storepass android \
      -keypass android \
      -alias androiddebugkey \
      -keyalg RSA \
      -keysize 2048 \
      -validity 10000 \
      -dname "CN=Android Debug,O=Android,C=US"
  fi

  "$BUILD_TOOLS/zipalign" -f -p 4 "$UNALIGNED_APK" "$APP_DEBUG_APK"
  "$BUILD_TOOLS/apksigner" sign \
    --v1-signing-enabled true \
    --v2-signing-enabled true \
    --v3-signing-enabled true \
    --ks "$DEBUG_KEYSTORE" \
    --ks-pass pass:android \
    --key-pass pass:android \
    --out "$APP_DEBUG_APK" \
    "$APP_DEBUG_APK"
}

cd "$ROOT_DIR/android-app"
if ! "$GRADLE" --no-daemon :app:assembleDebug; then
  build_manual_fallback
fi

mkdir -p "$ROOT_DIR/dist"
cp "$APP_DEBUG_APK" "$ROOT_DIR/dist/FoldDeskClock-debug.apk"

ls -lh "$ROOT_DIR/dist/FoldDeskClock-debug.apk"
