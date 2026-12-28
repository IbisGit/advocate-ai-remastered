# Project status

## Implemented
- Responsive dashboard, simple navigation, fictional demo and local case, task, client and document-reference records; workspace search; plain-text drafting; local export and theme selection.
- Optional device-only username/password sign-in and sign-up. There is no recovery or cross-device sync. Local accounts do not protect or isolate workspace records. The existing Supabase project is not used for authentication.
- Opt-in WebLLM local inference integration with streaming and stop; no cloud AI fallback. An unsupported-WebGPU browser receives an explanatory error.

## Testing and limitations
- Production build passed; browser smoke tests covered account views, unsupported WebGPU handling and mobile navigation. Actual GPU model download/inference has not been verified.
- Browser records are unencrypted; avoid confidential data. Model output is unverified and no legal database is connected.
- Demo edits reset on reload. Personal records use localStorage. Draft export, record editing, attachments, calendar views and reminders are not implemented. Hearing dates are manual, not live court data.
- Landing page and application are a foundation; PWA, Tauri, full offline caching and extensive accessibility testing remain planned.

## Planned
Encrypted storage and recovery, verified legal sources and citation checking, local retrieval, PDF/OCR, contracts, translation, billing, court integrations, cloud sync and full production QA. No legal accuracy or security certification is claimed.

## App packaging work in progress
- Download page and local browser profile screen added. Windows and Android early test-build links are provided; macOS remains unavailable until its build completes. Linux uses the browser workspace.
- Tauri project and platform CI packaging jobs added. A Windows executable and Android ARM64 debug APK compiled in CI; neither has been tested on a device. macOS packaging is queued. Signing, WebGPU and device behaviour remain unverified. See APP_PACKAGING.md.
