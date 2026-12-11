# Raise Up Digital website

Marketing website for Raise Up Digital, built with React 18 + Vite.

## Run locally

```bash
cd Frontend
npm install
npm run dev
```

`npm run build` outputs the production site to `Frontend/dist`.

## Structure

- `Frontend/src/pages/` – Home, About, the six service pages (one shared template), Work, Contact
- `Frontend/src/components/` – page sections (hero, process, FAQ, CTA, header, footer…)
- `Frontend/src/data/` – all page copy: `content.js` (home), `services.js` (service pages), `pages.js` (about, work, contact)
- `Frontend/public/` – logo, favicon, client logos

## Notes

- Photos load from Unsplash.
- The contact form opens the visitor's email app; connect a form service or backend to receive submissions directly.
- `vercel.json` and `public/_redirects` handle page routes on Vercel and Netlify.
