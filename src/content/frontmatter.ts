export interface ParsedContent {
  data: Record<string, unknown>;
  body: string;
}

export function parseFrontmatter(source: string): ParsedContent {
  if (!source.startsWith('---')) return { data: {}, body: source };
  const end = source.indexOf('\n---', 3);
  if (end === -1) return { data: {}, body: source };
  const raw = source.slice(3, end).trim();
  const body = source.slice(end + 4).replace(/^\r?\n/u, '');
  return { data: parseYamlLike(raw), body };
}

export function stringifyFrontmatter(data: Record<string, unknown>, body: string): string {
  const yaml = Object.entries(data).map(([key, value]) => formatYamlValue(key, value)).join('\n');
  return `---\n${yaml}\n---\n\n${body}`;
}

function parseYamlLike(raw: string): Record<string, unknown> {
  const data: Record<string, unknown> = {};
  let currentArrayKey: string | undefined;
  for (const line of raw.split(/\r?\n/u)) {
    const trimmed = line.trim();
    if (!trimmed) continue;
    if (trimmed.startsWith('- ') && currentArrayKey) {
      (data[currentArrayKey] as string[]).push(unquote(trimmed.slice(2).trim()));
      continue;
    }
    const match = /^(?<key>[A-Za-z0-9_-]+):\s*(?<value>.*)$/u.exec(trimmed);
    if (!match?.groups) continue;
    const { key, value } = match.groups;
    if (value === '') {
      data[key] = [];
      currentArrayKey = key;
    } else {
      data[key] = unquote(value);
      currentArrayKey = undefined;
    }
  }
  return data;
}

function formatYamlValue(key: string, value: unknown): string {
  if (Array.isArray(value)) return `${key}:\n${value.map((item) => `  - ${JSON.stringify(String(item))}`).join('\n')}`;
  return `${key}: ${JSON.stringify(value)}`;
}

function unquote(value: string): string {
  return value.replace(/^["']|["']$/g, '');
}
