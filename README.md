# Portfolio

Personal site. Astro, static, hosted on Cloudflare.

## Edit

- All text: `src/data.ts`
- Page layout and art: `src/pages/index.astro`
- Colors and fonts: `src/styles/global.css` (one accent: `--accent`)
- Images: `public/work/`
- Résumé PDF: `public/Mark_Vincent_Quinopa_Resume.pdf` (replace it when you update your résumé)

## Run

```sh
npm install
npm run dev      # http://localhost:1216
npm run check    # type check
```

## Deploy to Cloudflare

```sh
npx wrangler login   # once, with the account you want this on
npm run deploy       # builds and uploads dist/
```

It goes live at `portfolio.<your-subdomain>.workers.dev`. To use your own domain, add it in the
Cloudflare dashboard: Workers & Pages → portfolio → Settings → Domains & Routes. Then set `site` in
`astro.config.mjs` to that domain.
