# Privacy

Optional email/password authentication communicates with Supabase Auth. The app does not sync cases, documents, tasks, drafts or AI prompts to Supabase. Workspace records and drafts are stored in browser localStorage and are not protected by application-level encryption; clearing site data can permanently remove them. Do not store confidential client information in this early build.

Local AI inference runs on the user's device, with no cloud AI fallback. When the user explicitly loads the model, its files and runtime assets are fetched from external hosts. The app itself is not fully offline and Google Fonts are requested remotely. No analytics or document upload is implemented. JSON export covers workspace records, not the separate draft. Removal from the UI is not guaranteed forensic deletion. Key management, encryption, account deletion, local lock and recovery remain unimplemented. Obtain a qualified review of applicable Indian privacy requirements before release.
