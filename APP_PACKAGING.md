# Adv AI Installer
Native packages include Advocate AI India and the current compact Qwen model/runtime at setup time. The installed app keeps its existing product name and workspace identifier.

| Platform | Download | Setup |
| --- | --- | --- |
| Windows x64 | Adv-AI-Installer.exe | NSIS guided installer; includes the WebView2 offline installer where needed. Setup does not launch the workspace automatically. |
| macOS | Adv-AI-Installer.dmg | Mount the disk image and open Adv AI Installer.pkg; macOS Installer installs the application into /Applications. |
| Android ARM64 | Adv-AI-Installer.apk | Android's system package installer. This is a debug test build; native AI support depends on the device webview. |

The CI workflow builds packages for pull requests and main. It runs Windows silent setup smoke checks, macOS package mount/install checks and Android APK signature/ZIP integrity checks; it publishes each platform as an immutable preview release after that platform’s package job passes on main, independently of other platforms. The website requests matching public release assets and never falls back to the former raw Windows executable. The optional NEXT_PUBLIC_WINDOWS_INSTALLER_URL, NEXT_PUBLIC_MACOS_INSTALLER_URL and NEXT_PUBLIC_ANDROID_INSTALLER_URL overrides must point to reviewed setup files, not app binaries; legacy DOWNLOAD_URL values are not used. These are preview installers, not signed/notarized production builds.

The Tauri frontend export embeds the existing Fast Qwen model assets and matching WebLLM wasm. All source assets are pinned and integrity-checked during the build; do not commit the model cache. Model loading uses installed local files, not a separate first-launch download. Browser builds retain explicit model download and omit these large assets. To test the native frontend export without creating a release, use ADVOCATE_SKIP_BUNDLED_AI=1 npm run build:desktop; never publish a skipped-model build. Complete native builds require internet at build time and additional disk space.

Real inference still needs a compatible WebGPU device; test on actual Windows, macOS and Android hardware before representing the model as supported. No cloud fallback. Browser and app storage are distinct, not encrypted, and do not sync. Do not store confidential client information in this early version.
