import type { ContentEntry } from './contentIndex.js';

export function collectTags(entries: ContentEntry[]): string[] {
  const tags = new Set<string>();
  for (const entry of entries) {
    const value = entry.frontmatter.tags;
    if (Array.isArray(value)) value.forEach((tag) => tags.add(String(tag)));
  }
  return [...tags].sort();
}
