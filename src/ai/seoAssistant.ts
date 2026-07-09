import { generateWithGemini } from './geminiClient.js';
import { seoPrompt } from './prompts/seoPrompt.js';

export async function auditSeo(input: { markdown: string; keyword: string; model: string }): Promise<string> {
  return generateWithGemini({ model: input.model, prompt: seoPrompt(input.markdown, input.keyword) });
}
