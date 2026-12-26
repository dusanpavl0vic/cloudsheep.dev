# Puštanje na produkciju

Sajt je skup statičnih fajlova iza nginx-a. Nema baze, tajni ni promenljivih okruženja.

```
push u prod → CI: provere · testovi · image → ghcr.io/dusanpavl0vic/cloudsheep.dev:prod
                                            → Coolify webhook → pull + restart
```

## Prelazak sa stare aplikacije (jednom)

Merge u `prod` zamenjuje staru aplikaciju: **admin panel, API i sadržaj iz baze više ne postoje na
sajtu.** Pre merge-a:

1. **Backup baze:** Coolify → `cloudsheep-db` → Backups → Backup Now. Preuzmi kopiju.
2. **Kopija otpremljenih slika** iz volumena `/app/uploads`, ako ti trebaju.
3. Proveri da li u bazi ima projekata, utisaka ili poruka koje želiš da sačuvaš.

Posle merge-a, u Coolify resursu aplikacije:

| Polje                 | Vrednost                                           |
| --------------------- | -------------------------------------------------- |
| Image                 | `ghcr.io/dusanpavl0vic/cloudsheep.dev:prod` (isto) |
| Ports Exposes         | `3000` (isto)                                      |
| Health Check Path     | `/api/health` (isto)                               |
| Memory                | može sa `768m` na `64m`                            |
| Environment Variables | više se ne koriste, mogu da se obrišu              |

Bazu i volumen ugasi tek kad se uveriš da ti stari podaci ne trebaju.

## Provera

```bash
curl -s https://cloudsheep.dev/api/health
curl -sI https://cloudsheep.dev/sr
curl -s https://cloudsheep.dev/sitemap.xml | grep -c "<loc>"
```

## Povratak na prethodnu verziju

U Coolify-ju u polje Image upiši prethodni tag `ghcr.io/dusanpavl0vic/cloudsheep.dev:sha-<commit>` i
pokreni Redeploy. Stara aplikacija sa bazom radi iz svog starog taga dok baza postoji.
