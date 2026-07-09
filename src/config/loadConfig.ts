import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { defaultConfig } from './defaultConfig.js';
import type { TuicmsConfig } from './types.js';

export async function loadConfig(projectRoot = process.cwd()): Promise<TuicmsConfig> {
  const configPath = join(projectRoot, 'tuicms.config.json');
  try {
    const raw = await readFile(configPath, 'utf8');
    const userConfig = JSON.parse(raw) as Partial<TuicmsConfig>;
    return {
      ...defaultConfig,
      ...userConfig,
      site: { ...defaultConfig.site, ...userConfig.site },
      content: { ...defaultConfig.content, ...userConfig.content },
      git: { ...defaultConfig.git, ...userConfig.git },
      ai: { ...defaultConfig.ai, ...userConfig.ai },
      editor: { ...defaultConfig.editor, ...userConfig.editor }
    };
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === 'ENOENT') return defaultConfig;
    throw error;
  }
}
