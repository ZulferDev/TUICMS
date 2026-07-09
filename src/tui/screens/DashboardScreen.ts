import type { ContentEntry } from '../../content/contentIndex.js';

export function renderDashboard(entries: ContentEntry[], gitSummary: string): string {
  const drafts = entries.filter((entry) => entry.status === 'draft').length;
  const published = entries.filter((entry) => entry.status === 'published').length;
  return [
    '┌──────────────────────── TUICMS ────────────────────────┐',
    `│ Konten: ${entries.length} | Draft: ${drafts} | Published: ${published}`.padEnd(59) + '│',
    `│ Git: ${gitSummary}`.padEnd(59) + '│',
    '│ Shortcut: [N] New [E] Edit [A] AI Chat [G] Git [Q] Quit │',
    '└────────────────────────────────────────────────────────┘'
  ].join('\n');
}
