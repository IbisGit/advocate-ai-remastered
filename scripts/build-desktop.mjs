import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const skip = process.env.ADVOCATE_SKIP_BUNDLED_AI === '1';
const result = spawnSync(process.execPath, [require.resolve('next/dist/bin/next'), 'build'], {
  stdio: 'inherit',
  env: { ...process.env, ADVOCATE_DESKTOP_BUILD: '1', NEXT_PUBLIC_BUNDLED_AI: skip ? '0' : '1' }
});
if (result.error || result.status !== 0) {
  console.error(result.error || 'Frontend build failed');
  process.exit(result.status ?? 1);
}
if (!skip) {
  const assets = spawnSync(process.execPath, ['scripts/prepare-bundled-ai.mjs'], { stdio: 'inherit' });
  if (assets.error || assets.status !== 0) process.exit(assets.status ?? 1);
}
