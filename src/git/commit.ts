import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const exec = promisify(execFile);

export async function commitChanges(message: string, projectRoot = process.cwd()): Promise<string> {
  await exec('git', ['add', '.'], { cwd: projectRoot });
  const { stdout } = await exec('git', ['commit', '-m', message], { cwd: projectRoot });
  return stdout;
}
