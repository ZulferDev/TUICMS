import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { getGitStatus } from './status.js';

const exec = promisify(execFile);

export async function pushChanges(projectRoot = process.cwd(), remote = 'origin', branch?: string): Promise<void> {
  const status = await getGitStatus(projectRoot);
  await exec('git', ['push', remote, branch ?? status.current ?? 'main'], { cwd: projectRoot });
}
