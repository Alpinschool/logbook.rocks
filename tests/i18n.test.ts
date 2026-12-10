import { describe, expect, it } from "vitest";
import {
  defaultLocale,
  localeMeta,
  localePath,
  locales,
  routeKeys,
  switchLocalePath,
} from "../packages/tcs-shared/locales";
import { getMessages } from "../packages/tcs-shared/i18n";

describe("locale routing", () => {
  it("keeps Persian at the domain root", () => {
    expect(defaultLocale).toBe("fa");
    expect(localePath("fa", "home")).toBe("/");
    expect(localePath("fa", "archive")).toBe("/archive/");
    expect(localePath("fa", "disciplines")).toBe("/disciplines/");
  });

  it("prefixes non-default locales", () => {
    expect(localePath("en", "home")).toBe("/en/");
    expect(localePath("ar", "contact")).toBe("/ar/contact/");
    expect(switchLocalePath("de", "programs")).toBe("/de/programs/");
    expect(switchLocalePath("fr", "account")).toBe("/fr/account/");
  });

  it("marks fa/ar as RTL and others as LTR", () => {
    expect(localeMeta.fa.dir).toBe("rtl");
    expect(localeMeta.ar.dir).toBe("rtl");
    expect(localeMeta.en.dir).toBe("ltr");
    expect(localeMeta.fr.dir).toBe("ltr");
    expect(localeMeta.de.dir).toBe("ltr");
  });
});

describe("translation catalogs", () => {
  it("exposes catalogs for every locale with alpine routes", () => {
    for (const locale of locales) {
      const messages = getMessages(locale);
      expect(messages.meta.siteName.length).toBeGreaterThan(0);
      expect(messages.meta.motherUrl).toBe("https://climbingschool.ir");
      expect(messages.nav.archive.length).toBeGreaterThan(0);
      expect(messages.nav.disciplines.length).toBeGreaterThan(0);
      expect(messages.sample.badge.length).toBeGreaterThan(0);
      expect(messages.sample.devBadge.length).toBeGreaterThan(0);
      expect(messages.disciplines.mountaineering.title.length).toBeGreaterThan(0);
      expect(messages.disciplines.ice.title.length).toBeGreaterThan(0);
      expect(messages.disciplines.drytool.title.length).toBeGreaterThan(0);
      expect(messages.disciplines.big.title.length).toBeGreaterThan(0);
      expect(messages.disciplines.mixed.title.length).toBeGreaterThan(0);
    }
  });

  it("keeps route key coverage for language switching", () => {
    expect(routeKeys).toEqual(
      expect.arrayContaining([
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
      ]),
    );
  });
});
