# CloudSheep

Statični sajt studija u **Next.js** (App Router, `output: 'export'`), bez backenda. Engleski je na `/`,
srpski na `/sr`. Struktura, komande i česte izmene su u `README.md`.

## Pravila

- **Bez `useEffect`** (lint ga zabranjuje). Umesto njega: izvedena vrednost pri renderu, događaj, CSS
  animacija ili `useSyncExternalStore`.
- **Komponente su serverske.** `'use client'` ima samo mali deo koji reaguje na korisnika, a sadržaj
  mu stiže kao `children` ili prop, već iscrtan na serveru.
- **Rečnik i `features/calculators/texts.ts` se čitaju samo na serveru.** Klijentska komponenta dobija
  tekst kroz props, inače ceo rečnik ulazi u JavaScript stranice.
- **Folder po komponenti:** `X.tsx`, `X.styles.ts`, po potrebi `useX.ts` i `X.utils.ts`, `index.ts`.
  Logika je u hook-u ili `utils`, a `.tsx` samo prikazuje.
- **Razmaci samo iz `globals.css`:** `page-container`, `Section`, `pt-section`, `mt-block`, `p-card`.
- **Linkovi kroz `ROUTES` i `localeHref`**, kontakt podaci kroz `SITE`.
- **Svaki tekst postoji na oba jezika.** Tip `Localized` i `Dictionary` to proveravaju.
- **Novi kalkulator = novi folder + red u registru.** Komponenta `Calculator` se ne menja.
- **Na sajt idu samo tvrdnje koje mogu da se provere** (projekat sa izvornim kodom, broj iz podataka).
- Preusmerenja i zaglavlja su u `public/_redirects` i `public/_headers`; `scripts/serve.mjs` ih čita odatle za testove.
- Funkcije su arrow funkcije, fajl ima najviše 200 linija. Komentari su na srpskom i objašnjavaju zašto.

## Pre push-a

`pnpm validate`. Posle vizuelne izmene i `pnpm lh`: sve četiri ocene treba da budu 100.

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
