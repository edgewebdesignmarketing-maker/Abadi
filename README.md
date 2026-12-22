# Ordination Dr. Ahmad Abadi

Website of the eye practice at Wiedner Hauptstraße 135, 1050 Wien. Vite, React and TypeScript, prerendered to static HTML.

```bash
npm install
npm run dev     # local development
npm run build   # static site in dist/
```

- `src/site.ts`: address, phone, Google rating, title, description, structured data
- `src/tokens.css`: colours, fonts, sizes and spacing
- `src/components/`: header, hero, call button

- `src/legal.tsx`: Impressum, Datenschutz, Cookies

## Before launch

1. Fill every `[DOPLNIŤ: ...]` gap and have the practice check services and legal pages. The build stops if one is left once the site is live.
2. Replace `public/images/team-1400.webp` and `team-700.webp` with the original team photo. They are enlarged from the 350 × 200 px copy on abadi.at. Ask the practice whether the hours, services and team there are still current.
3. In `src/site.ts` set `formEndpoint`, `url` and `live: true`. That removes `noindex` and adds the sitemap.
