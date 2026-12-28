# Portfolio

Personal site of Ícaro Xavier: https://icaroxavier.vercel.app (English) and `/pt` (Portuguese).

Next.js, React, Tailwind CSS and three.js. Every page is static.

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

- All text lives in `src/lib/content.ts`, in both languages.
- Metadata and structured data live in `src/lib/seo.ts`.
- `CONTACT_EMAIL` (optional, set at build time) shows an email address on the page.
- `node scripts/render-assets.mjs poster` redraws the still image of the dog, and `... og` the social images. Both need `npm run dev` running and Chrome installed.
