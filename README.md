# CloudSheep

Sajt inženjerskog studija [cloudsheep.dev](https://cloudsheep.dev): projekti, beleške, kalkulatori i
kontakt, na engleskom (`/`) i srpskom (`/sr`). Čist frontend: Next.js u build-u napravi statične HTML
fajlove, bez servera i baze.

## Pokretanje

Potrebni su Node 22.18 ili noviji i pnpm.

```bash
pnpm install
pnpm dev
```

| Komanda         | Šta radi                                                           |
| --------------- | ------------------------------------------------------------------ |
| `pnpm dev`      | razvojni server na `localhost:3000`                                |
| `pnpm build`    | statični sajt u `out/`                                             |
| `pnpm start`    | služi `out/` kao na produkciji                                     |
| `pnpm test`     | unit testovi (Vitest)                                              |
| `pnpm e2e`      | Playwright: SEO, pristupačnost, raspored od 320 px, linkovi, forme |
| `pnpm lh`       | Lighthouse za glavne stranice, na telefonu i računaru              |
| `pnpm validate` | tipovi, lint, testovi, build i e2e; pokreni pre push-a             |

`e2e` i `lh` rade nad `out/`, pa prvo pokreni `build`. Lokalno koriste instalirani Chrome.

## Struktura

```
src/
  app/          rute: (en) i (sr)/sr; tanki fajlovi koji zovu view
  views/        jedna stranica = jedan view, isti za oba jezika
  components/   ui · layout · sections · projects · tools · notes · contact
  features/     kalkulatori: računica, tekst i registar
  content/      projekti, beleške, oblasti, tehnologije
  i18n/         jezici i rečnici
  lib/          podaci o sajtu, metapodaci, JSON-LD
e2e/            testovi u pregledaču
infra/          nginx, deploy, server, Search Console
```

Svaka komponenta ima svoj folder: `X.tsx`, `X.styles.ts` (Tailwind klase), po potrebi `useX.ts` i
`X.utils.ts`, i `index.ts`.

## Česte izmene

- **Mejl i linkovi:** `src/lib/site.ts`. Novi mejl se menja samo tu.
- **Projekat:** dodaj objekat u `src/content/projects.ts`. Stranica, filter i sitemap nastaju sami.
- **Beleška:** `src/content/notes.ts`, najnovija prva.
- **Kalkulator:** folder u `src/features/calculators/definitions/` sa `logic.ts` i `text.ts`, pa po
  jedan red u `registry.ts` i `texts.ts`. Dodaj proveru u `calculators.test.ts`.
- **Tekst na sajtu:** `src/i18n/dictionaries/en.ts` i `sr.ts`. TypeScript prijavljuje prevod koji fali.
- **Boje, fontovi, razmaci:** `src/app/globals.css`.

## Grane

`dev` je razvoj, `prod` je produkcija. Puštanje je opisano u [infra/DEPLOY.md](infra/DEPLOY.md).
