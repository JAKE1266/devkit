/** devkit dispatcher tests. */
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const CLI = path.join(HERE, '..', 'cli.js');

let n = 0;
const test = (name, fn) => {
  try { fn(); console.log(`ok   ${name}`); n++; }
  catch (e) { console.error(`FAIL ${name}\n     ${e.stack}`); process.exitCode = 1; }
};

const run = (...args) => {
  const r = spawnSync(process.execPath, [CLI, ...args], { encoding: 'utf8' });
  return { code: r.status, out: r.stdout || '', err: r.stderr || '' };
};

test('--list prints subcommands', () => {
  const r = run('--list');
  assert.equal(r.code, 0);
  assert.match(r.out, /norm/);
});

test('--help prints usage', () => {
  const r = run('--help');
  assert.equal(r.code, 0);
  assert.match(r.out, /devkit/);
});

test('--version prints version', () => {
  assert.equal(run('--version').out.trim(), '0.1.0');
});

test('unknown subcommand exits 2', () => {
  const r = run('frobnicate');
  assert.equal(r.code, 2);
  assert.match(r.err, /未知子命令/);
});

test('norm subcommand is dispatched', () => {
  const r = run('norm', '--help');
  assert.equal(r.code, 0);
  assert.match(r.out, /devkit norm/);
});

console.log(`\n${n} passed${process.exitCode ? ', some FAILED' : ', 0 failed'}`);
