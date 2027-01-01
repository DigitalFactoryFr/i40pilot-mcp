// The maintainers' checkout supplies the policy. Never take it from a PR,
// an npm dependency, or a working copy. Keep the target repository as cwd.
import { execFileSync, spawnSync } from 'node:child_process';
import { mkdtempSync, rmSync } from 'node:fs';
import { isAbsolute, join } from 'node:path';
import { tmpdir } from 'node:os';

export function runPolicy(command, args = []) {
  const configured = spawnSync('git', ['config', '--local', '--get', 'i40pilot.policyRepo'], { encoding: 'utf8' });
  const dir = configured.stdout?.trim();
  if (configured.status !== 0 || !dir || !isAbsolute(dir)) {
    throw new Error('Maintainers must set i40pilot.policyRepo to the absolute path of the trusted policy checkout in local Git config.');
  }
  const git = (...argv) => execFileSync('git', ['-C', dir, ...argv], { encoding: 'utf8' }).trim();
  // Explicit destination also works with single-branch clones.
  git('fetch', '-q', 'origin', 'refs/heads/main:refs/remotes/origin/main');
  const sha = git('rev-parse', '--verify', 'refs/remotes/origin/main^{commit}');
  const temp = mkdtempSync(join(tmpdir(), 'mcp-policy-'));
  try {
    const tar = join(temp, 'policy.tar');
    git('archive', '--format=tar', '--output', tar, sha, 'scripts');
    execFileSync('tar', ['-xf', tar, '-C', temp]);
    console.log('Using shared merge policy from main @ ' + sha);
    const child = spawnSync(process.execPath, [join(temp, 'scripts', command), ...args], {
      stdio: 'inherit',
      env: { ...process.env, GATE_REPO_ROOT: process.cwd(), PR_MERGE_LAW_SHA: sha },
    });
    if (child.error) throw child.error;
    process.exitCode = child.status ?? 2;
  } finally {
    rmSync(temp, { recursive: true, force: true });
  }
}
