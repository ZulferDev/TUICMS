import type { ContentEntry } from '../../content/contentIndex.js';

export function renderContentList(entries: ContentEntry[]): string {
  if (entries.length === 0) return 'Belum ada konten. Buat file Markdown pertama di folder content/.';
  return entries.map((entry) => `${entry.status.padEnd(9)} ${entry.type.padEnd(8)} ${entry.title} (${entry.path})`).join('\n');
}
