export interface TuicmsConfig {
  site: {
    name: string;
    url: string;
    language: string;
  };
  content: {
    rootDir: string;
    mediaDir: string;
    types: ContentTypeConfig[];
  };
  git: {
    defaultBranch: string;
    autoPull: boolean;
    autoPush: boolean;
  };
  ai: {
    provider: 'gemini';
    model: string;
    language: string;
    enabled: boolean;
  };
  editor: {
    tabSize: number;
    wordWrap: boolean;
    autoSave: boolean;
  };
}

export interface ContentTypeConfig {
  name: string;
  label: string;
  path: string;
  extension: 'md' | 'mdx';
  schema?: string;
}
