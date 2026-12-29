# Advocate AI Remastered

An early local-first legal practice workspace, separate from the original Advocate AI India deployment.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000 for the landing page, then choose Explore demo to open the workspace at /workspace. The workspace starts with labelled fictional sample data; switch to your own empty local workspace from the banner. Cases, tasks, clients and document references are saved in browser storage. The account screen is available from the top bar or Settings.

Username accounts are local to this browser. Password verifiers use PBKDF2 with a random salt through Web Crypto; passwords are never sent to Supabase. Local accounts do not encrypt, isolate or sync workspace records and should not be treated as an access-control boundary. Clearing browser storage deletes accounts and there is no password recovery. Existing Supabase email accounts do not carry over. The Supabase project remains provisioned, but authentication no longer uses it.

## Local AI

In the browser, AI Assistant offers an explicit download of a smaller Qwen 2.5 0.5B model by default, with Llama 3.2 1B available as an option, via WebLLM. The browser must support WebGPU and have sufficient memory and storage; initial model files are fetched from external hosts only when the user chooses to load them. Model inference runs in a worker on the device. There is no cloud AI fallback or verified legal database; review and verify all output. Model licensing applies. Installed test packages include the Fast model and expose Load installed AI instead. See MODEL_SETUP.md and APP_PACKAGING.md.

This is not production-ready: browser records and drafts lack application-level encryption and recovery. Do not enter confidential client information. Document records are references only, not uploaded files. Demo edits reset on reload. See PROJECT_STATUS.md and PRIVACY.md.
