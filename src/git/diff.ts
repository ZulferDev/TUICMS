import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const exec = promisify(execFile);

export async function getGitDiff(projectRoot = process.cwd(), staged = false): Promise<string> {
  const args = staged ? ['diff', '--staged'] : ['diff'];
  const { stdout } = await exec('git', args, { cwd: projectRoot, maxBuffer: 10 * 1024 * 1024 });
  return stdout;
}
