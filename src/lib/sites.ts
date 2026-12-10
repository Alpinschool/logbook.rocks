import { defaultLocale, type Locale } from "./i18n";

/** Suite domains and known routes — only link to routes listed here. */
export const sites = {
  mother: {
    id: "mother",
    origin: "https://climbingschool.ir",
    routes: [
      "home",
      "about",
      "courses",
      "programs",
      "reports",
      "instructors",
      "news",
      "library",
      "contact",
    ] as const,
  },
  alpine: {
    id: "alpine",
    origin: "https://logbook.rocks",
    routes: [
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
    ] as const,
  },
  sport: {
    id: "sport",
    origin: "https://sportclimbing.ir",
    routes: [
      "home",
      "about",
      "disciplines",
      "courses",
      "programs",
      "reports",
      "news",
      "contact",
    ] as const,
  },
  ski: {
    id: "ski",
    origin: "https://skibergsteigen.ir",
    routes: [
      "home",
      "about",
      "disciplines",
      "courses",
      "programs",
      "reports",
      "news",
      "contact",
    ] as const,
  },
} as const;

export type SiteId = keyof typeof sites;
export type SuiteRoute = string;

const routeSegments: Record<string, string> = {
  home: "",
  about: "about",
  disciplines: "disciplines",
  courses: "courses",
  programs: "programs",
  reports: "reports",
  instructors: "instructors",
  news: "news",
  library: "library",
  archive: "archive",
  contact: "contact",
  account: "account",
};

export function siteHasRoute(site: SiteId, route: SuiteRoute): boolean {
  return (sites[site].routes as readonly string[]).includes(route);
}

/** Locale-aware absolute URL; falls back to that site's language home if route missing. */
export function suiteUrl(
  site: SiteId,
  locale: Locale,
  route: SuiteRoute = "home",
): string {
  const origin = sites[site].origin;
  const resolved = siteHasRoute(site, route) ? route : "home";
  const segment = routeSegments[resolved] ?? "";
  if (locale === defaultLocale) {
    return segment ? `${origin}/${segment}/` : `${origin}/`;
  }
  return segment ? `${origin}/${locale}/${segment}/` : `${origin}/${locale}/`;
}
