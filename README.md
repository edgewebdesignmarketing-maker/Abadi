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

## Before launch

1. Replace the interim hero photo with the team photo and remove `hero__note` in `src/components/hero.tsx`.
2. Remove `noindex` in `src/entry-server.tsx`.
