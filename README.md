# Alona — All-in-One Free Tools

A fast, private, client-side suite of 100+ free tools (developer utilities, calculators, text tools, design/CSS helpers, image & PDF tools, security tools, SEO tools, business document generators, and IT support tools). Everything runs directly in the browser — no backend, no database, no file uploads.

## Run locally

**Prerequisites:** Node.js (v18+)

1. Install dependencies:
   ```
   npm install
   ```
2. Start the dev server:
   ```
   npm run dev
   ```
3. Open the app at `http://localhost:3000`

## Build for production

```
npm run build
```

The production build is generated in the `dist/` folder — deploy it to any static host.

## Deployment notes (important for SEO)

Alona uses real, clean URL paths (e.g. `/tool/pdf-merge`, `/category/dev-tools`) instead of `#hash` routing, so every tool and category is a real, separately indexable page for Google. This requires your host to serve `index.html` for every path ("SPA fallback"), otherwise direct links (and search engine crawlers) will hit a 404.

This is already configured for the most common hosts:
- **Netlify** — `public/_redirects` is included, works automatically.
- **Vercel** — `vercel.json` is included, works automatically.
- **Apache / cPanel shared hosting (e.g. Hostinger)** — `public/.htaccess` is included, works automatically.
- **Nginx** — add this to your server block:
  ```
  location / {
    try_files $uri $uri/ /index.html;
  }
  ```

After deploying, submit `https://www.alona.lk/sitemap.xml` to Google Search Console so all tool/category pages get crawled.
