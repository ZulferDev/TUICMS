# TUICMS

TUICMS adalah Terminal UI Git-based CMS untuk static website. Project ini dirancang untuk mengelola konten Markdown/MDX, workflow Git, dan bantuan Gemini AI langsung dari terminal.

## Fitur awal

- CLI `tuicms` untuk dashboard, list konten, membuat draft, dan melihat status Git.
- Content engine untuk membaca Markdown/MDX dan frontmatter.
- Struktur schema untuk post dan page.
- Integrasi awal Gemini AI untuk draft konten dan audit SEO.
- Modul editor terminal berbasis file buffer, file tree, dan open/save flow.
- Modul Git untuk status, diff, commit, dan push.
- Contoh static blog di `examples/basic-blog`.

## Instalasi development

```bash
pnpm install
pnpm dev dashboard
```

## Perintah CLI

```bash
pnpm dev dashboard
pnpm dev list
pnpm dev new --title "Judul Artikel" --slug "judul-artikel"
pnpm dev git:status
```

## Konfigurasi

Salin file contoh konfigurasi:

```bash
cp tuicms.config.example.json tuicms.config.json
```

Untuk fitur Gemini AI, isi environment variable berikut:

```bash
GEMINI_API_KEY=your_api_key
GEMINI_MODEL=gemini-1.5-pro
```

## Roadmap

1. TUI interaktif penuh dengan sidebar, command palette, dan panel chat.
2. Editor terminal multi-tab dengan Markdown preview.
3. Slash command AI seperti `/draft`, `/seo`, `/rewrite`, dan `/apply`.
4. Git publishing workflow dengan diff preview dan AI commit message.
5. Content structure manager untuk taxonomy, internal link, dan broken link audit.
