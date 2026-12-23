import { readdir } from 'node:fs/promises';
import { spawn } from 'node:child_process';

const files = await readdir('elements', { recursive: true });
const hasTests = files.some(file => file.endsWith('.spec.ts'));

if (!hasTests) {
  process.stdout.write('No element test files found; skipping browser tests.\n');
} else {
  const command = process.platform === 'win32' ? 'npx.cmd' : 'npx';
  const child = spawn(command, ['wtr'], { stdio: 'inherit' });

  child.on('exit', code => {
    process.exitCode = code ?? 1;
  });
}
