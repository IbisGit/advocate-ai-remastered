# Advocate AI Remastered

An early local-first legal practice workspace, separate from the original Advocate AI India deployment.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The workspace starts with labelled fictional sample data; switch to your own empty local workspace from the banner. Cases, tasks, clients and document references are saved in browser storage. The account screen is available from the top bar or Settings.

The example environment contains the public URL and publishable key for the project's Supabase Auth instance; never add a service-role key to client environment variables. For other environments, configure their own `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` before building. Set the Supabase Auth Site URL and allowed redirect URLs to the actual application origins before testing confirmation and recovery emails. Configure a production SMTP provider and review rate limits before public release. Email/password accounts are optional and do not sync workspace records.

## Local AI

AI Assistant offers an explicit download of Llama 3.2 1B via WebLLM. The browser must support WebGPU and have sufficient memory and storage; initial model files are fetched from external hosts only when the user chooses to load them. Model inference runs in a worker on the device. There is no cloud AI fallback or verified legal database; review and verify all output. Model licensing applies. See MODEL_SETUP.md.

This is not production-ready: browser records and drafts lack application-level encryption and recovery. Do not enter confidential client information. Document records are references only, not uploaded files. Demo edits reset on reload. See PROJECT_STATUS.md and PRIVACY.md.
