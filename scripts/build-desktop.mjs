import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const prepare = spawnSync(process.execPath, ['scripts/prepare-bundled-model.mjs'], { stdio: 'inherit', env: process.env });
if (prepare.error || prepare.status !== 0) { if (prepare.error) console.error(prepare.error); process.exit(1); }
const result = spawnSync(process.execPath, [require.resolve('next/dist/bin/next'), 'build'], { stdio: 'inherit', env: { ...process.env, ADVOCATE_DESKTOP_BUILD: '1', NEXT_PUBLIC_BUNDLED_AI: '1', NEXT_PUBLIC_UPDATER_CONFIGURED: process.env.ADVOCATE_UPDATER_PUBLIC_KEY ? '1' : '0', NEXT_PUBLIC_DESKTOP_PLATFORM: process.env.TAURI_ENV_PLATFORM || 'unknown' } });
if (result.error) { console.error(result.error); process.exit(1); }
process.exit(result.status ?? 1);
