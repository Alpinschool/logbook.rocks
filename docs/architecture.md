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

Home, Disciplines, Courses, Programs & events, Reports, News, Archive & route log, About, Contact, Account, 404.

List sections that have no confirmed entries are hidden. Pages carry brief-grounded copy (unit fields, logbook/archive concept, mother and sibling links) instead of “coming soon” empty states.

## Articles

`src/content/articles/<slug>/<locale>.md` with `title`, `description`, `author` and `authorUrl` frontmatter, one file per locale. Each article is published at `/courses/<slug>/` (plus locale prefix) and listed on the Courses page. Language switching and `hreflang` keep the same slug.

## Content lists

`src/data/sample.ts` — discipline keys only; course/program/report/route/news arrays stay empty until confirmed entries exist.

## Contact delivery

See [`docs/contact-form.md`](contact-form.md) — FormSubmit AJAX to `me@kavehrs.com`.
