export const locales = ["fa", "en", "ar", "fr", "de"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "fa";

export const localeMeta: Record<
  Locale,
  { dir: "rtl" | "ltr"; htmlLang: string; label: string; ogLocale: string }
> = {
  fa: { dir: "rtl", htmlLang: "fa", label: "فارسی", ogLocale: "fa_IR" },
  en: { dir: "ltr", htmlLang: "en", label: "English", ogLocale: "en_US" },
  ar: { dir: "rtl", htmlLang: "ar", label: "العربية", ogLocale: "ar_SA" },
  fr: { dir: "ltr", htmlLang: "fr", label: "Français", ogLocale: "fr_FR" },
  de: { dir: "ltr", htmlLang: "de", label: "Deutsch", ogLocale: "de_DE" },
};

/** Route keys — keep stable for language switching across unit sites. */
export const routeKeys = [
  "home",
  "about",
  "disciplines",
  "courses",
  "programs",
  "reports",
  "news",
  "archive",
  "contact",
  "account",
] as const;

export type RouteKey = (typeof routeKeys)[number];

/** Path segment per route (same slug in every locale; only prefix differs). */
export const routePaths: Record<RouteKey, string> = {
  home: "",
  about: "about",
  disciplines: "disciplines",
  courses: "courses",
  programs: "programs",
  reports: "reports",
  news: "news",
  archive: "archive",
  contact: "contact",
  account: "account",
};

/** `slug` addresses a page below the route, e.g. an article under `courses`. */
export function localePath(
  locale: Locale,
  route: RouteKey = "home",
  slug?: string,
): string {
  const segment = [routePaths[route], slug].filter(Boolean).join("/");
  if (locale === defaultLocale) {
    return segment ? `/${segment}/` : "/";
  }
  return segment ? `/${locale}/${segment}/` : `/${locale}/`;
}

export function switchLocalePath(
  target: Locale,
  route: RouteKey,
  slug?: string,
): string {
  return localePath(target, route, slug);
}

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}
