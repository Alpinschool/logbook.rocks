# Alpine unit architecture (`logbook.rocks`)

Authoritative owner brief: Project store `docs/site-brief-fa.md` (Persian verbatim). Shared unit translations: `internal/unit-translations.md`.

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

Home, Disciplines, Courses, Programs & events, Reports, News, Archive & route log, About, Contact, Account (not operational yet), 404 + empty states.

## Content lists

`src/data/sample.ts` — discipline keys only; course/program/report/route/news arrays stay empty until confirmed entries exist. No sample badges or disclaimer notices in the UI.
