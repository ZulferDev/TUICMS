import { resolve } from 'node:path';

export function resolveProjectPath(projectRoot: string, path: string): string {
  return resolve(projectRoot, path);
}
