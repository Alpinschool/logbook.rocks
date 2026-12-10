# logbook.rocks — واحد آلپاین (Tehran Climbing School)

Multilingual static site for **واحد آلپاین** / Alpine unit of مدرسه کوهنوردی تهران / Tehran Climbing School.

- Domain: https://logbook.rocks
- Stack: Astro (static) + TypeScript + shared kit in `packages/tcs-shared`
- Locales: `fa` (default at `/`), `en`, `ar`, `fr`, `de`
- Deploy: GitHub Pages, workflow `.github/workflows/deploy.yml`
- Backup of pre-rebuild Jekyll site: branch `backup/pre-rebuild-2026-12-10`
- Mother site: https://climbingschool.ir

## Run locally

```bash
npm install
npm run dev          # http://localhost:4321
npm test
npm run build && npm run preview
```

## Shared design system / i18n

See [`docs/shared-kit.md`](docs/shared-kit.md) and [`docs/architecture.md`](docs/architecture.md).

## Content note

Course, program, report, route, and news lists stay empty until the owner supplies confirmed data. Registration, login, and report submission are present but not operational. No outside organizational affiliations are claimed in site copy.
