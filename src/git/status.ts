import { execFile } from 'node:child_process';
import { promisify } from 'node:util';

const exec = promisify(execFile);

export interface GitStatusSummary {
  current?: string;
  files: string[];
}

export async function getGitStatus(projectRoot = process.cwd()): Promise<GitStatusSummary> {
  const [{ stdout: branch }, { stdout: status }] = await Promise.all([
    exec('git', ['branch', '--show-current'], { cwd: projectRoot }),
    exec('git', ['status', '--porcelain'], { cwd: projectRoot })
  ]);
  return { current: branch.trim() || undefined, files: status.split('\n').filter(Boolean) };
}
