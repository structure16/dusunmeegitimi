# Düşünme Eğitimi

Astro + TypeScript tabanlı, statik ve hızlı web sitesi.

## Geliştirme

```bash
bun install
bun run dev
```

## Üretim derlemesi

```bash
bun run build
bun run preview
```

## Yayınlama

Proje Cloudflare Pages üzerinde yayınlanacak şekilde hazırlanır:
- Build command: `bun run build`
- Build output directory: `dist`

Alan adı ve DNS, yeni site test edilip onaylanana kadar mevcut hosting üzerinde kalmalıdır.

## İçerik taşıma

WordPress XML dışa aktarımı ve medya arşivi henüz alınmadı. Gerçek sayfa/yazı içerikleri, kalıcı bağlantılar ve görseller bu dosyalar incelendikten sonra aktarılacaktır.
