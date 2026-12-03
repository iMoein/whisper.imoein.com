# Whisper Local — product landing

Bilingual Persian/English static React + TypeScript + Vite landing for whisper.imoein.com.

## Local development

```sh
npm ci
npm run dev
# http://127.0.0.1:4178
npm run build
npm run preview
```

Actual app screenshots are optimized as local WebP assets. Release information is read from the public GitHub API, with a safe GitHub /releases/latest link when the API is unavailable. No audio, analytics or user account is collected. Persian typography uses bundled Vazirmatn (OFL; see public/fonts/OFL.txt).

## Deployment

GitHub Pages is deployed using GitHub Actions on pushes to main. The build prerenders both languages and validates SEO before deploying dist. Custom domain: https://whisper.imoein.com/ (public/CNAME). No production server is needed.

## Search visibility

The production build prerenders Persian at / and English at /en/, including full semantic HTML, localized titles and descriptions, canonical and reciprocal hreflang tags, social cards, SoftwareApplication/WebSite/WebPage/Organization JSON-LD, sitemap.xml, robots.txt and a noindex 404 page. No fake ratings or keyword stuffing. Run npm run test:seo after building. After publishing, verify HTTPS, inspect both URLs in Search Console, submit sitemap.xml and measure Core Web Vitals with actual traffic. Rankings and indexing cannot be guaranteed.
