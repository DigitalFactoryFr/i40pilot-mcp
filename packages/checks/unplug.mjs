// Run the real tests against isolated mutants. A syntax or loader error is not proof.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { read } from './contract.mjs';

const src = read('packages/checks/contract.mjs');
const tests = read('packages/checks/contract.test.mjs');
const dir = mkdtempSync('packages/checks/mutant-');
try {
  const file = join(dir, 'contract.test.mjs');
  writeFileSync(file, tests);
  function run(code) {
    writeFileSync(join(dir, 'contract.mjs'), code);
    return spawnSync(process.execPath, ['--test', '--test-reporter=tap', file], { encoding: 'utf8' });
  }
  const base = run(src);
  assert.equal(base.status, 0, base.stdout + base.stderr);
  for (const [needle, expected] of [
    ['assert.deepEqual(cursor.mcpServers', 'rejects a stale client endpoint'],
    ['assert.deepEqual(vscode.servers', 'rejects extra headers'],
    ['assert.equal(request.method', 'validates a tool request'],
  ]) {
    const mutant = src.split('\n').filter(line => !line.includes(needle)).join('\n');
    assert.notEqual(mutant, src, 'Missing mutation point ' + needle);
    const result = run(mutant);
    assert.equal(result.status, 1, result.stdout + result.stderr);
    assert.match(result.stdout, /Missing expected exception/);
    assert(result.stdout.split('\n').some(line => line.startsWith('not ok ') && line.includes(expected)), result.stdout);
    console.log('Expected failure confirmed:', expected);
  }
} finally {
  rmSync(dir, { recursive: true, force: true });
}
