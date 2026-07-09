import { draftPrompt } from './prompts/draftPrompt.js';
import { generateWithGemini } from './geminiClient.js';

export async function generateDraft(input: { topic: string; language: string; tone: string; keywords: string[]; model: string }): Promise<string> {
  return generateWithGemini({ model: input.model, prompt: draftPrompt(input) });
}
