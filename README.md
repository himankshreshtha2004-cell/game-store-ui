# Himank — Games

Standalone "game library" page for The Impossible Path, Pocket Universe and The Curator.

- Edit games: `src/content/games.ts` (add `url` to The Curator when it has a public link)
- Pictures: `public/games/<slug>/` (hero, thumb, s1–s3)
- Back button goes to the main portfolio: `PORTFOLIO` in `src/components/GamesApp.tsx`
- Run: `npm i && npm run dev` · Build: `npm run build` (output `dist/`)
- Vercel/Netlify: framework Vite, build `npm run build`, output `dist`
