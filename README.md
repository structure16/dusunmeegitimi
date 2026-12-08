# Düşünme Eğitimi

Astro + TypeScript static website migration for https://dusunmeegitimi.com.tr.

## Development

```bash
npm install
npm run dev
```

## Build

```bash
npm run media:download
npm run build
```

Original published WordPress pages and posts are preserved in `src/data/content.json`. Draft items remain in the archive data but are not published. Media inventory is in `src/data/media.json`; download the original assets before building so article images are served locally.

The production domain and original WordPress permalink paths are retained. Do not switch DNS until the preview has passed content, media, mobile, accessibility and SEO checks.
