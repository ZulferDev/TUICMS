import { readdir } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';

export async function listEditableFiles(projectRoot: string, contentRoot: string): Promise<string[]> {
  return walk(join(projectRoot, contentRoot), projectRoot);
}

async function walk(dir: string, projectRoot: string): Promise<string[]> {
  try {
    const children = await readdir(dir, { withFileTypes: true });
    const nested = await Promise.all(children.map((child) => {
      const childPath = join(dir, child.name);
      if (child.isDirectory()) return walk(childPath, projectRoot);
      if (child.isFile() && ['.md', '.mdx'].includes(extname(child.name))) return Promise.resolve([relative(projectRoot, childPath)]);
      return Promise.resolve([]);
    }));
    return nested.flat();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw error;
  }
}
