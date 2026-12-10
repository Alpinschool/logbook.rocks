# Alpine section architecture (`logbook.rocks`)

Authoritative owner brief: Project store `docs/site-brief.md`.

## Stack

Astro static output → `dist/`, GitHub Pages. `public/CNAME` = `logbook.rocks`. `public/.nojekyll` present.

Pre-rebuild Jekyll personal logbook/news site preserved on branch `backup/pre-rebuild-2026-12-10`.

## Routing

| Locale | Prefix | Direction |
| --- | --- | --- |
| fa | `/` | RTL |
| en | `/en/` | LTR |
| ar | `/ar/` | RTL |
| fr | `/fr/` | LTR |
| de | `/de/` | LTR |

Views in `src/views/*`; thin stubs under `src/pages/`.

## Pages

Home, Disciplines, Courses, Programs & events, Reports, News, Archive & route log, About, Contact, Account (sample/ready-for-development), 404 + empty states.

## Sample content

`src/data/sample.ts` — all `sample: true`. UI shows badges/notices. Login/register/report submit are disabled placeholders.
