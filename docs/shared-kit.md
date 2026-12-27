# Shared design system & i18n kit (`packages/tcs-shared`)

Copied from the mother site (`Alpinschool/climbingschool.ir`) and adapted for واحد آلپاین / Alpine unit.

## Copied

```
packages/tcs-shared/
  locales.ts          # locale list, RTL/LTR, alpine route keys, path helpers
  i18n/
    fa.json en.json ar.json fr.json de.json
    index.ts
  styles/
    tokens.css
    base.css
```

Alpine-specific route keys: `disciplines`, `archive`, `account` (plus shared `home` / `about` / `courses` / `programs` / `reports` / `news` / `contact`).

## Accent overrides

`src/styles/site.css` overrides `--tcs-fir`, `--tcs-ice`, and related accents for a cooler alpine identity while keeping the mother `--tcs-*` contract.

## Fonts

Same families and settings as the mother site.

- FA/AR headings: Lalezar, `public/fonts/lalezar/Lalezar-Regular.woff2` (`--tcs-font-fa-display`). It has a single heavy weight, so always set `font-weight: 400`.
- FA/AR body and UI: Vazirmatn (variable, `wght` 100–900), `public/fonts/vazirmatn/Vazirmatn-Variable.woff2` (`--tcs-font-fa`)
- Both are self-hosted and under the SIL Open Font License; each folder carries its `OFL.txt`.
- FA/AR pages preload both files and load no third-party fonts. Never add letter-spacing to FA/AR text.
- Latin pair: Syne (display) + Figtree (UI), loaded on LTR pages only.

## Mother link

Every page header/footer links to `https://climbingschool.ir`.
