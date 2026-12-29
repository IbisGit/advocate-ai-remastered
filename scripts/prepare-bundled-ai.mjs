// Download the exact, licensed model package into the native frontend export.
// Never run this for the Vercel/web build or check the weights into Git.
import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { mkdir, readFile, stat, rename, rm, copyFile, writeFile } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
import { join } from 'node:path';
import { prebuiltAppConfig } from '@mlc-ai/web-llm';

const modelId = 'Qwen2.5-0.5B-Instruct-q4f32_1-MLC';
const revision = '8e6ec5f417c7d0e1414703ef619b8a24686e3ab0';
const source = 'https://huggingface.co/mlc-ai/' + modelId + '/resolve/' + revision + '/';
const compiledPath = 'web-llm-models/v0_2_87/base/Qwen2-0.5B-Instruct-q4f32_1_cs1k-webgpu.wasm';
const compiledSource = 'https://raw.githubusercontent.com/mlc-ai/binary-mlc-llm-libs/146ed9cd4b4062e967b017fd2291f7106b50599f/' + compiledPath;
const target = join('out', 'ai-model', 'resolve', 'main');
const cache = join('.ai-model-cache', revision);
const model = prebuiltAppConfig.model_list.find(record => record.model_id === modelId);
if (!model || !model.model_lib.endsWith(compiledPath)) throw new Error('WebLLM model mapping changed; review the bundled assets before building.');
const files = [
  ['mlc-chat-config.json', 2041, 'a0746971c39d81950434f530dc2a2849ddfd1981'],
  ['tensor-cache.json', 102431, 'a0c48f70ed1ab3ff80ccc2f145c560e53a1b7e62'],
  ['ndarray-cache.json', 102431, 'a0c48f70ed1ab3ff80ccc2f145c560e53a1b7e62'],
  ['tokenizer.json', 7031645, '443909a61d429dff23010e5bddd28ff530edda00'],
  ['tokenizer_config.json', 7308, '2e174d67d63d86ccc35baecd4f3014549e325387'],
  ['merges.txt', 1671839, '20024bfe7c83998e9aeaf98a0cd6a2ce6306c2f0'],
  ['vocab.json', 2776833, '4783fe10ac3adce15ac8f358ef5462739852c569'],
  ['README.md', 1489, 'a53c9adf09db0c959c2d814b620e5083e0e9d25d'],
  ['params_shard_0.bin', 68067328, 'cb329fab0c8928aa483b43cf425b8dc19c9b669418c102c0411f45fb0a515b55'],
  ['params_shard_1.bin', 33234176, '08da1b93fd5d427aa7dafb5af8e2ffc68a630698186eb41abb1229f090fdd990'],
  ['params_shard_2.bin', 33505280, '114106e371472c94f39c28834f95a44924eeac8202d9520bbb46d5f7457657c4'],
  ['params_shard_3.bin', 33053696, '2de95c1472f18315d1bf1e26c34a79b2f3645141e221d9a7da825203ea6ee90e'],
  ['params_shard_4.bin', 33020928, '8e6f54644b2cbbb9c041083c1e3a8a3475e3a5b37e5e361140e35cff5f50d9e6'],
  ['params_shard_5.bin', 29211648, 'e78186d6ef6ddc381b5d1846ebb7c3ddc62bf5a1bc9544966fca084f5305f8a3'],
  ['params_shard_6.bin', 33297408, '8d625775408fb8ffc99430e4293a7283cd372683965b982649c73daa856cb41d'],
  ['params_shard_7.bin', 14605824, '5d333f26220b8c084c5019b0e25ff2bebf1cccbc7c1f1a59724f9ba6d4afb5a9'],
  ['QWEN-LICENSE.txt', 11343, '6634c8cc3133b3848ec74b9f275acaaa1ea618ab', 'https://huggingface.co/Qwen/Qwen2.5-0.5B-Instruct/resolve/7ae557604adf67be50417f59c2c2f167def9a775/LICENSE'],
  ['model.wasm', null, '6ba8b8f85be2e86f7ca16454d199bfc83e672ec010f4f6e265240c22505f5829', compiledSource],
];
async function verify(file, size, expected) {
  try {
    const actual = (await stat(file)).size;
    if (size !== null && size !== actual) return false;
    const hash = createHash(expected.length === 40 ? 'sha1' : 'sha256');
    if (expected.length === 40) hash.update('blob ' + actual + '\0');
    for await (const chunk of createReadStream(file)) hash.update(chunk);
    return hash.digest('hex') === expected;
  } catch { return false; }
}
await mkdir(cache, { recursive: true });
await rm(target, { recursive: true, force: true });
await mkdir(target, { recursive: true });
for (const [name, size, expected, url = source + name] of files) {
  const cached = join(cache, name);
  if (!(await verify(cached, size, expected))) {
    const temp = cached + '.partial';
    await rm(temp, { force: true });
    console.log('Fetching bundled AI asset: ' + name);
    const result = spawnSync(process.platform === 'win32' ? 'curl.exe' : 'curl',
      ['--fail', '--location', '--retry', '3', '--retry-all-errors', '--connect-timeout', '30', '--max-time', '900', '--proto', '=https', '--proto-redir', '=https', '--silent', '--show-error', '--output', temp, url],
      { stdio: 'inherit' });
    if (result.status !== 0 || !(await verify(temp, size, expected))) {
      await rm(temp, { force: true });
      throw new Error('Download or integrity verification failed: ' + name);
    }
    await rm(cached, { force: true });
    await rename(temp, cached);
  }
  await copyFile(cached, join(target, name));
}
await copyFile(join('node_modules', '@mlc-ai', 'web-llm', 'LICENSE'), join(target, 'WEBLLM-LICENSE.txt'));
const config = JSON.parse(await readFile(join(target, 'mlc-chat-config.json'), 'utf8'));
const manifest = JSON.parse(await readFile(join(target, 'tensor-cache.json'), 'utf8'));
const names = new Set(files.map(([name]) => name));
if (!config.tokenizer_files.every(name => names.has(name)) || !Array.isArray(manifest.records) ||
    !manifest.records.every(record => names.has(record.dataPath))) {
  throw new Error('Bundled AI is incomplete: config or weight manifest references missing files.');
}
await writeFile(join(target, 'NOTICE.txt'),
  'Advocate Intelligence includes Qwen2.5-0.5B-Instruct, quantized by MLC AI. See QWEN-LICENSE.txt (Apache 2.0), WEBLLM-LICENSE.txt and README.md.\n' +
  'Model source: ' + source + '\nCompiled library: ' + compiledSource + '\n');
console.log('Verified and embedded ' + files.length + ' model assets. No AI model download is needed in the installed app.');
