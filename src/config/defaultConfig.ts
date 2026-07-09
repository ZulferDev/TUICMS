import type { TuicmsConfig } from './types.js';

export const defaultConfig: TuicmsConfig = {
  site: { name: 'TUICMS Site', url: 'http://localhost:3000', language: 'id' },
  content: {
    rootDir: 'content',
    mediaDir: 'public/images',
    types: [
      { name: 'post', label: 'Post', path: 'content/posts', extension: 'md', schema: 'schemas/post.schema.json' },
      { name: 'page', label: 'Page', path: 'content/pages', extension: 'md', schema: 'schemas/page.schema.json' }
    ]
  },
  git: { defaultBranch: 'main', autoPull: false, autoPush: false },
  ai: { provider: 'gemini', model: process.env.GEMINI_MODEL ?? 'gemini-1.5-pro', language: 'id', enabled: true },
  editor: { tabSize: 2, wordWrap: true, autoSave: false }
};
