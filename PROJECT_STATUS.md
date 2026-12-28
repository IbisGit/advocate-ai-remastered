# Project status

## Implemented
- Responsive dashboard, simple navigation, fictional demo and local case, task, client and document-reference records; workspace search; plain-text drafting; local export and theme selection.
- Optional Supabase email/password sign-in, sign-up, sign-out and password recovery UI. A Supabase project exists in the DELUXE organisation (Mumbai). Signing in does not sync local workspace data.
- Opt-in WebLLM local inference integration with streaming and stop; no cloud AI fallback. An unsupported-WebGPU browser receives an explanatory error.

## Testing and limitations
- Production build passed; browser smoke tests covered account views, unsupported WebGPU handling and mobile navigation. Supabase Auth health endpoint responded successfully. A real account confirmation/recovery email flow and actual GPU model download/inference have not been verified.
- Configure Supabase Site URL and redirect allowlist for each deployment and production SMTP before public sign-up. Browser records are unencrypted; avoid confidential data. Model output is unverified and no legal database is connected.
- Demo edits reset on reload. Personal records use localStorage. Draft export, record editing, attachments, calendar views and reminders are not implemented. Hearing dates are manual, not live court data.
- Landing page and application are a foundation; PWA, Tauri, full offline caching and extensive accessibility testing remain planned.

## Planned
Encrypted storage and recovery, verified legal sources and citation checking, local retrieval, PDF/OCR, contracts, translation, billing, court integrations, cloud sync and full production QA. No legal accuracy or security certification is claimed.
