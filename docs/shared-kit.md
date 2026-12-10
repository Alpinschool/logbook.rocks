# Shared design system & i18n kit (`packages/tcs-shared`)

Copied from the mother site (`Alpinschool/climbingschool.ir`, branch `cursor/rebuild-mother-site-d9d7`) and adapted for the Alpine section.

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

## Mother link

Every page header/footer links to `https://climbingschool.ir`.
