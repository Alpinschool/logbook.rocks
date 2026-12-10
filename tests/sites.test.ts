import { describe, expect, it } from "vitest";
import { siteHasRoute, sites, suiteUrl } from "../src/lib/sites";
import { locales } from "../packages/tcs-shared/locales";

describe("suite cross-site routing", () => {
  it("only lists routes that exist on inspected main branches", () => {
    expect(sites.mother.routes).toEqual(
      expect.arrayContaining([
        "home",
        "about",
        "courses",
        "programs",
        "library",
        "contact",
      ]),
    );
    expect(siteHasRoute("mother", "library")).toBe(true);
    expect(siteHasRoute("mother", "disciplines")).toBe(false);
    expect(siteHasRoute("sport", "disciplines")).toBe(true);
    expect(siteHasRoute("ski", "disciplines")).toBe(true);
    expect(siteHasRoute("sport", "archive")).toBe(false);
    expect(siteHasRoute("ski", "library")).toBe(false);
  });

  it("builds locale-aware absolute URLs and falls back to language home", () => {
    expect(suiteUrl("mother", "fa", "library")).toBe(
      "https://climbingschool.ir/library/",
    );
    expect(suiteUrl("mother", "en", "about")).toBe(
      "https://climbingschool.ir/en/about/",
    );
    expect(suiteUrl("sport", "ar", "disciplines")).toBe(
      "https://sportclimbing.ir/ar/disciplines/",
    );
    expect(suiteUrl("ski", "de", "home")).toBe(
      "https://skibergsteigen.ir/de/",
    );
    // Missing route on destination → language home
    expect(suiteUrl("sport", "fr", "library")).toBe(
      "https://sportclimbing.ir/fr/",
    );
    expect(suiteUrl("mother", "fa", "archive")).toBe(
      "https://climbingschool.ir/",
    );
  });

  it("covers every suite locale for mother deep links used by alpine pages", () => {
    for (const locale of locales) {
      for (const route of ["about", "courses", "programs", "reports", "library", "contact"] as const) {
        const url = suiteUrl("mother", locale, route);
        expect(url.startsWith("https://climbingschool.ir/")).toBe(true);
        if (locale === "fa") {
          expect(url).not.toContain("/fa/");
        } else {
          expect(url).toContain(`/${locale}/`);
        }
      }
    }
  });
});
