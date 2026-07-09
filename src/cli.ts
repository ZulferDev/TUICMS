#!/usr/bin/env node
import { loadConfig } from './config/loadConfig.js';
import { buildContentIndex } from './content/contentIndex.js';
import { createContentFile } from './content/contentWriter.js';
import { getGitStatus } from './git/status.js';
import { renderApp } from './tui/App.js';
import { runInteractiveApp } from './tui/interactive.js';

const args = process.argv.slice(2);
const command = args[0] ?? 'dashboard';

function readOption(name: string): string | undefined {
  const index = args.indexOf(`--${name}`);
  return index >= 0 ? args[index + 1] : undefined;
}

async function main(): Promise<void> {
  if (command === 'dashboard') {
    if (args.includes('--static')) console.log(await renderApp());
    else await runInteractiveApp();
    return;
  }

  if (command === 'list') {
    const config = await loadConfig();
    const entries = await buildContentIndex(process.cwd(), config);
    for (const entry of entries) console.log(`${entry.status}\t${entry.type}\t${entry.title}\t${entry.path}`);
    return;
  }

  if (command === 'new') {
    const title = readOption('title');
    const slug = readOption('slug');
    if (!title || !slug) throw new Error('Usage: tuicms new --title <title> --slug <slug> [--type <type>]');
    const config = await loadConfig();
    const typeName = readOption('type') ?? 'post';
    const type = config.content.types.find((item) => item.name === typeName) ?? config.content.types[0];
    const file = await createContentFile(process.cwd(), {
      contentDir: type.path,
      slug,
      frontmatter: { title, slug, status: 'draft' },
      body: `# ${title}\n\nMulai tulis konten di sini.\n`,
      extension: type.extension
    });
    console.log(`Created ${file}`);
    return;
  }

  if (command === 'git:status') {
    const status = await getGitStatus();
    console.log(`${status.current ?? 'unknown'}: ${status.files.length} changed file(s)`);
    return;
  }

  console.log('Usage: tuicms [dashboard [--static]|list|new|git:status]');
}

main().catch((error: Error) => {
  console.error(error.message);
  process.exitCode = 1;
});
