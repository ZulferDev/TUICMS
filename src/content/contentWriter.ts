import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { stringifyFrontmatter } from './frontmatter.js';

export interface NewContentInput {
  contentDir: string;
  slug: string;
  frontmatter: Record<string, unknown>;
  body: string;
  extension?: 'md' | 'mdx';
}

export async function createContentFile(projectRoot: string, input: NewContentInput): Promise<string> {
  const extension = input.extension ?? 'md';
  const filePath = join(projectRoot, input.contentDir, `${input.slug}.${extension}`);
  await mkdir(dirname(filePath), { recursive: true });
  await writeFile(filePath, stringifyFrontmatter(input.frontmatter, input.body), 'utf8');
  return filePath;
}
