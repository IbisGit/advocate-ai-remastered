# Signed update setup

The desktop update path is intentionally disabled in ordinary builds until the owner configures a signing key and hosts signed release metadata. The existing standalone Windows test executable and Android debug APK cannot update themselves through this mechanism. New Windows builds use the interactive NSIS installer; it includes a directory selection page. Model selection is shown in the app on first launch because Android and macOS control their own installation flows.

For a future signed desktop release:

1. Generate a Tauri updater key pair using `npx tauri signer generate --help` and the Tauri updater documentation. Store and back up the private key and its password outside this repository and the task workspace. Losing the private key prevents existing installations from trusting future updates.
2. Set `ADVOCATE_UPDATER_PUBLIC_KEY` to the public key at build time. Keep `TAURI_SIGNING_PRIVATE_KEY` and `TAURI_SIGNING_PRIVATE_KEY_PASSWORD` in the release system's protected secrets. Never put private keys in the repository or client environment variables.
3. Build supported desktop installers with `npx tauri build --config src-tauri/tauri.updater.conf.json` and publish their signed artifacts plus a Tauri `latest.json` manifest at the configured HTTPS release endpoint. Test the complete update on each OS before release. A GitHub commit or arbitrary upload is not an update; only a valid, signed release manifest can cause installation.
4. The app checks when it starts and hourly while open. It schedules installation 24 hours after the manifest's publication date, or after first detection if no date is supplied. If the app is closed at the deadline, it checks on the next launch. An unsaved chat or a draft that could not be saved pauses installation. On Windows, the signed updater launches the installer; macOS needs a relaunch.

The Tauri updater does not support Android. Android requires a separately signed APK and the operating system's installation confirmation, so automatic Android updates are not implemented. Tauri updates, signing, release hosting, app-to-browser sign-in and native WebGPU support have not been tested or enabled in the current builds.

The updater requires signatures that bind the release version. Use a compatible current Tauri CLI to produce version-bound signatures; older unsigned-version signatures will be rejected.
