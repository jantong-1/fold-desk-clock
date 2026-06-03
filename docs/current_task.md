# Current Task — Android Launcher Icon

Last updated: 2026-06-03 CST

Status: completed; automated checks passed; GitHub draft PR created.

## Task Name

Add the approved rounded launcher icon to the Android app and sync the change to GitHub.

## Goal

Use the approved minimalist Fold Desk Clock image as the Android launcher icon, preserving the internal tent/time artwork while adding rounded transparent corners and a black icon outline.

## Approved Asset

- Source preview: `C:\Users\janto\.codex\generated_images\fold-desk-clock-icon-original-rounded-outline-v3.png`
- Internal artwork must not be redrawn or altered.
- The icon must keep smooth rounded corners and visible separation between the inner black line art and the outer black outline.

## Allowed Files to Modify

- `android-app/app/src/main/AndroidManifest.xml`
- `android-app/app/src/main/res/mipmap-mdpi/ic_launcher.png`
- `android-app/app/src/main/res/mipmap-mdpi/ic_launcher_round.png`
- `android-app/app/src/main/res/mipmap-hdpi/ic_launcher.png`
- `android-app/app/src/main/res/mipmap-hdpi/ic_launcher_round.png`
- `android-app/app/src/main/res/mipmap-xhdpi/ic_launcher.png`
- `android-app/app/src/main/res/mipmap-xhdpi/ic_launcher_round.png`
- `android-app/app/src/main/res/mipmap-xxhdpi/ic_launcher.png`
- `android-app/app/src/main/res/mipmap-xxhdpi/ic_launcher_round.png`
- `android-app/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png`
- `android-app/app/src/main/res/mipmap-xxxhdpi/ic_launcher_round.png`
- `docs/current_task.md`
- `docs/11_dev_log.md`
- `docs/HANDOFF_LATEST.md`

## Forbidden Scope

- Do not redraw or regenerate the internal icon artwork.
- Do not modify Android UI logic.
- Do not change version code or version name unless APK rebuild/install requirements force it.
- Do not modify existing `web-preview/` changes in this round.
- Do not add external dependencies.

## Required Verification

Run from repo root:

```powershell
git status --short --branch
python -c "from PIL import Image; from pathlib import Path; p=Path('android-app/app/src/main/res/mipmap-xxxhdpi/ic_launcher.png'); im=Image.open(p); print(im.mode, im.size, im.getpixel((0,0))[3])"
python -c "import xml.etree.ElementTree as ET; ET.parse('android-app/app/src/main/AndroidManifest.xml'); print('manifest xml ok')"
.\build-apk-win.bat
git diff --check -- android-app/app/src/main/AndroidManifest.xml docs/current_task.md docs/11_dev_log.md docs/HANDOFF_LATEST.md
```

## Definition of Done

- Android Manifest points to launcher icon and round icon resources.
- All standard launcher icon density PNGs exist.
- The icon PNGs have transparent rounded corners.
- Android debug APK build succeeds.
- Documentation is updated.
- Relevant changes are committed, pushed to GitHub, and available in a draft PR.
