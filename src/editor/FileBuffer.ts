import { readFile, writeFile } from 'node:fs/promises';

export class FileBuffer {
  private original = '';
  public content = '';

  constructor(public readonly path: string) {}

  async load(): Promise<void> {
    this.original = await readFile(this.path, 'utf8');
    this.content = this.original;
  }

  update(content: string): void {
    this.content = content;
  }

  get isDirty(): boolean {
    return this.content !== this.original;
  }

  async save(): Promise<void> {
    await writeFile(this.path, this.content, 'utf8');
    this.original = this.content;
  }
}
