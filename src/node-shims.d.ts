declare const process: {
  cwd(): string;
  env: Record<string, string | undefined>;
  argv: string[];
  exitCode?: number;
  stdin: { isTTY?: boolean; setRawMode(enabled: boolean): void; resume(): void; pause(): void; setEncoding(encoding: string): void; on(event: 'data', callback: (chunk: string) => void): void; };
  stdout: { isTTY?: boolean; write(data: string): void; };
};

declare namespace NodeJS {
  interface ErrnoException extends Error { code?: string; }
}

declare module 'node:fs/promises' {
  export function readFile(path: string, encoding: string): Promise<string>;
  export function writeFile(path: string, data: string, encoding?: string): Promise<void>;
  export function mkdir(path: string, options?: { recursive?: boolean }): Promise<void>;
  export function readdir(path: string, options?: { withFileTypes?: boolean }): Promise<Array<{ name: string; isDirectory(): boolean; isFile(): boolean }>>;
}

declare module 'node:path' {
  export function join(...paths: string[]): string;
  export function resolve(...paths: string[]): string;
  export function relative(from: string, to: string): string;
  export function dirname(path: string): string;
  export function extname(path: string): string;
}

declare module 'node:child_process' {
  export function execFile(file: string, args?: string[], options?: Record<string, unknown>, callback?: (error: Error | null, stdout: string, stderr: string) => void): unknown;
}

declare module 'node:util' {
  export function promisify(fn: unknown): (...args: unknown[]) => Promise<{ stdout: string; stderr: string }>;
}
