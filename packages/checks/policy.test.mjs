import { test } from 'node:test';
import { execFileSync, spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

test('a checkout cannot supply its own policy through a relative config path', () => {
  const cwd = mkdtempSync(join(tmpdir(), 'policy-refusal-'));
  try {
    execFileSync('git', ['init', '-q'], { cwd });
    for (const path of [null, './scripts']) {
      if (path) execFileSync('git', ['config', '--local', 'i40pilot.policyRepo', path], { cwd });
      const result = spawnSync(process.execPath, [resolve('scripts/merge.mjs'), '1', '--dry-run'], { cwd, encoding: 'utf8' });
      assert.notEqual(result.status, 0);
      assert.match(result.stderr, /trusted policy checkout/);
    }
  } finally {
    rmSync(cwd, { force: true, recursive: true });
  }
});
