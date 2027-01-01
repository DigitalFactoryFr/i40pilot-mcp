import { execFileSync, spawnSync } from 'node:child_process';

const tree = () => execFileSync('git', ['rev-parse', 'HEAD^{tree}'], { encoding: 'utf8' }).trim();
const before = tree();
console.log('[gate] arbre ' + before + ' · niveau documentation');
for (const step of ['check:guards', 'typecheck', 'test', 'unplug']) {
  const { status, error } = spawnSync('npm', ['run', step], { stdio: 'inherit' });
  if (error) throw error;
  if (status !== 0) {
    console.error("[gate] ROUGE à l'étape « " + step + ' »');
    process.exit(status ?? 2);
  }
}
if (tree() !== before) throw new Error('HEAD changed during checks. Run the gate again.');
