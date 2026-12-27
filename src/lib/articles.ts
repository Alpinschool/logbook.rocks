import { getCollection } from "astro:content";
import type { Locale } from "./i18n";

/** Articles live at `src/content/articles/<slug>/<locale>.md`; every article needs all five locales. */
export async function getArticles(locale: Locale) {
  const entries = await getCollection("articles", ({ id }) => id.endsWith(`/${locale}`));
  return entries.map((entry) => ({ slug: entry.id.split("/")[0], entry }));
}

export async function articlePaths(locale: Locale) {
  return (await getArticles(locale)).map(({ slug, entry }) => ({
    params: { article: slug },
    props: { slug, entry },
  }));
}
