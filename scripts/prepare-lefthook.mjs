// Skip lefthook install in GitHub Actions: `pnpm install` runs `prepare` on every CI build.
// Local machines and Cursor cloud agents still need git hooks; GHA runners do not.
import { spawnSync } from 'node:child_process';

if (process.env.GITHUB_ACTIONS) {
  process.exit(0);
}

const result = spawnSync('pnpm', ['exec', 'lefthook', 'install', '-f'], {
  stdio: 'inherit',
});

process.exit(result.status ?? 1);
