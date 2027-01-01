// The shared runner checks the actual squash in an isolated worktree.
import { runPolicy } from './policy.mjs';

runPolicy('gate-async.mjs');
