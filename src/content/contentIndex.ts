import { readdir, readFile } from 'node:fs/promises';
import { extname, join, relative } from 'node:path';
import type { TuicmsConfig } from '../config/types.js';
import { parseFrontmatter } from './frontmatter.js';

export interface ContentEntry {
  type: string;
  path: string;
  title: string;
  slug: string;
  status: string;
  frontmatter: Record<string, unknown>;
}

export async function buildContentIndex(projectRoot: string, config: TuicmsConfig): Promise<ContentEntry[]> {
  const allEntries: ContentEntry[] = [];
  for (const type of config.content.types) {
    const files = await walkMarkdown(join(projectRoot, type.path), type.extension);
    for (const file of files) {
      const source = await readFile(file, 'utf8');
      const parsed = parseFrontmatter(source);
      const slug = String(parsed.data.slug ?? file.split('/').pop()?.replace(/\.(md|mdx)$/u, '') ?? file);
      allEntries.push({
        type: type.name,
        path: relative(projectRoot, file),
        title: String(parsed.data.title ?? slug),
        slug,
        status: String(parsed.data.status ?? 'draft'),
        frontmatter: parsed.data
      });
    }
  }
  return allEntries;
}

async function walkMarkdown(dir: string, extension: string): Promise<string[]> {
  try {
    const children = await readdir(dir, { withFileTypes: true });
    const nested = await Promise.all(children.map((child) => {
      const path = join(dir, child.name);
      if (child.isDirectory()) return walkMarkdown(path, extension);
      if (child.isFile() && extname(child.name) === `.${extension}`) return Promise.resolve([path]);
      return Promise.resolve([]);
    }));
    return nested.flat();
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return [];
    throw error;
  }
}
