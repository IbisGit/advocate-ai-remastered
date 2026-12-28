# Architecture

Next.js App Router serves a React/TypeScript client. Workspace records and a separate draft use browser localStorage; demo data is isolated in memory. Optional username accounts store salted PBKDF2 password verifiers in browser localStorage and a session marker in sessionStorage. They are convenience profiles, not a security boundary: local records are neither encrypted nor isolated by user. No workspace data is synced. Supabase Auth is not used for these accounts.

The optional assistant loads WebLLM into a Web Worker after explicit user action. Inference is local; no remote AI fallback is implemented. There is no legal retrieval database or source verification. Styling and responsive tokens are in app/globals.css.

Before sensitive or production use, replace localStorage with versioned storage, implement encryption and key recovery, test authentication redirects and email delivery, audit dependencies, and complete privacy, security, accessibility and device testing.
