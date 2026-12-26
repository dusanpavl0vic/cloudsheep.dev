# Cloudflare Pages

Sajt je skup statičnih fajlova. Cloudflare Pages prati granu `main`: svaki push na nju pravi i objavljuje
sajt. Nema servera, baze ni tajni.

Radi se jednom. Koraci 1 do 3 ne diraju domen, pa sajt možeš prvo da pogledaš na probnoj adresi.

## 1. Napravi projekat

[dash.cloudflare.com](https://dash.cloudflare.com) → **Workers & Pages → Create → Pages → Connect to Git**
→ odobri pristup samo repou `cloudsheep.dev`.

| Polje                  | Vrednost                   |
| ---------------------- | -------------------------- |
| Production branch      | `main`                     |
| Framework preset       | `None`                     |
| Build command          | `pnpm build`               |
| Build output directory | `out`                      |
| Variable               | `PNPM_VERSION` = `11.22.0` |

Verzija Node-a se čita iz `.node-version`. **Save and Deploy**.

## 2. Samo main

**Settings → Builds → Branch control**: isključi preview deployments, da stare grane ne prave svoje verzije.

## 3. Pogledaj probnu adresu

Cloudflare prikaže adresu oblika `https://<projekat>.pages.dev`. Ona nije vidljiva Google-u.

## 4. Domen

Redosled je važan. Domen ima uključen **DNSSEC**, i ako se nameserveri promene dok je uključen, sajt
prestaje da se otvara.

1. Cloudflare → **Add a domain** → `cloudsheep.dev` → **Free**. Proveri da je preneo `TXT` zapis
   `google-site-verification=…`. Obriši `A` i `CNAME` zapise koji vode na stari server.
2. Namecheap → **Domain List → Manage → Advanced DNS → DNSSEC**: isključi. Sačekaj da ova komanda ne
   ispiše ništa, što može da traje do jednog dana:

   ```bash
   dig +short DS cloudsheep.dev
   ```

3. Namecheap → **Domain → Nameservers → Custom DNS**: upiši dva nameservera koja ti je dao Cloudflare.
4. Kad domen postane **Active**: Pages projekat → **Custom domains** → dodaj `cloudsheep.dev`.
5. `www`: dodaj `CNAME` zapis `www` → `cloudsheep.dev` (Proxied), pa **Rules → Redirect Rules** → šablon
   „Redirect from WWW to root".
6. Po želji ponovo uključi DNSSEC, ovog puta kroz Cloudflare, i upiši njihov DS zapis na Namecheap-u.

## Povratak na prethodnu verziju

Pages projekat → **Deployments** → stara verzija → **Rollback to this deployment**.
