export function seoPrompt(markdown: string, keyword: string): string {
  return `Audit SEO konten Markdown berikut untuk keyword utama "${keyword}". Berikan skor, masalah, dan rekomendasi yang bisa diterapkan.\n\n${markdown}`;
}
