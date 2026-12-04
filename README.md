# Pet Aura — Pet Grooming Website

**Live site:** https://digital-doctorz.github.io/PET-AURA-WEBSITE-CLIENT/

Professional pet grooming website for Bengaluru, built with React, Vite, TypeScript, and Tailwind CSS.

## Features

- Mobile-first, fully responsive service pages
- Six grooming packages with complete inclusion lists
- Image-led service detail pages with photo galleries
- Floating navigation, rich footer, and an in-app pet assistant
- Locally bundled photography (no external image dependency)
- Automatic deployment on every push to `main`

## Local development

```bash
npm install
npm run dev
```

The dev server runs at `http://localhost:5173/`.

## Production build

```bash
npm run build
```

## Deployment

Deployment is automatic. Every push to `main` triggers
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml), which:

1. installs dependencies with `npm ci`
2. builds the site with the correct GitHub Pages base path (`/<repo>/`)
3. adds an SPA `404.html` fallback and `.nojekyll`
4. publishes the build to GitHub Pages

No manual deploy step is needed — the live URL updates on each push.

> Deep links (for example `/store` or `/product/3`) are served through `404.html`.
> They render correctly, though GitHub Pages returns an HTTP 404 status for them,
> which is standard behavior for single-page apps on GitHub Pages.
