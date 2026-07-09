export interface GeminiGenerateOptions {
  apiKey?: string;
  model: string;
  prompt: string;
}

export async function generateWithGemini(options: GeminiGenerateOptions): Promise<string> {
  const apiKey = options.apiKey ?? process.env.GEMINI_API_KEY;
  if (!apiKey) throw new Error('GEMINI_API_KEY is required to use Gemini AI features.');
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${options.model}:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ contents: [{ parts: [{ text: options.prompt }] }] })
  });
  if (!response.ok) throw new Error(`Gemini request failed: ${response.status} ${response.statusText}`);
  const json = await response.json() as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> };
  return json.candidates?.[0]?.content?.parts?.map((part) => part.text ?? '').join('') ?? '';
}
