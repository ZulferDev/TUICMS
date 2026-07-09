import { FileBuffer } from './FileBuffer.js';

export async function openFile(path: string): Promise<FileBuffer> {
  const buffer = new FileBuffer(path);
  await buffer.load();
  return buffer;
}
