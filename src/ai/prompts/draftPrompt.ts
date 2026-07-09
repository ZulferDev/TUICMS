export function draftPrompt(input: { topic: string; language: string; tone: string; keywords: string[] }): string {
  return `Buat draft artikel Markdown berbahasa ${input.language} dengan tone ${input.tone}.
Topik: ${input.topic}
Keyword: ${input.keywords.join(', ')}
Sertakan frontmatter title, slug, description, status, tags, dan category.`;
}
