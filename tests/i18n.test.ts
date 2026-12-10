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

  it("keeps footer copyright parts in catalogs with exact Kavehrs.com spelling", () => {
    expect(getMessages("fa").footer.and).toBe("و");
    expect(getMessages("en").footer.and).toBe("and");
    expect(getMessages("ar").footer.and).toBe("و");
    expect(getMessages("fr").footer.and).toBe("et");
    expect(getMessages("de").footer.and).toBe("und");
    for (const locale of locales) {
      const footer = getMessages(locale).footer;
      expect(footer.kavehrs).toBe("Kavehrs.com");
      expect(footer.kavehrsUrl).toBe("https://www.kavehrs.com");
      expect(footer.copyrightMark).toBe("©");
    }
  });

  it("uses brief unit names and exact alpine field lists", () => {
    const fa = getMessages("fa");
    const en = getMessages("en");
    const ar = getMessages("ar");
    const fr = getMessages("fr");
    const de = getMessages("de");
    expect(fa.meta.shortName).toBe("واحد آلپی");
    expect(fa.nav.archive).toContain("دفترچه مسیر");
    expect(fa.home.disciplinesLead).toBe(
      "کوهنوردی، یخ‌نوردی، درای‌تولینگ، صعودهای بلند، صعود ترکیبی.",
    );
    expect(fa.disciplines.big.title).toBe("صعودهای بلند");
    expect(fa.disciplines.mixed.title).toBe("صعود ترکیبی");
    expect(en.meta.shortName).toBe("Alpine unit");
    expect(en.disciplines.big.title).toBe("big/long climbs");
    expect(en.disciplines.mixed.title).toBe("mixed climbs");
    expect(ar.meta.shortName).toBe("الوحدة الألبية");
    expect(ar.disciplines.drytool.title).toBe("الدراي تولينغ");
    expect(ar.disciplines.big.title).toBe("الصعودات الطويلة");
    expect(fr.meta.shortName).toBe("unité alpine");
    expect(fr.disciplines.big.title).toBe("grandes voies");
    expect(de.meta.shortName).toBe("Alpin-Einheit");
    expect(de.meta.motherName).toContain("Bergsteigerschule");
    expect(de.disciplines.big.title).toBe("große / lange Touren");
    expect(fa.cross.siblingSportLink).toBe("واحد سنگ‌نوردی ورزشی");
    expect(fa.cross.siblingSkiLink).toBe("واحد کوهنوردی با اسکی");
    expect(en.cross.siblingSportLink).toBe("Sport climbing unit");
    expect(en.cross.siblingSkiLink).toBe("Ski mountaineering unit");
    for (const locale of locales) {
      const blob = JSON.stringify(getMessages(locale));
      expect(blob).not.toMatch(/بخش آلپی/);
      expect(blob).not.toMatch(/\bAlpine section\b/);
      expect(blob).not.toMatch(/Alpin-Fachbereich/);
      expect(blob).not.toMatch(/القسم الألبي/);
      expect(blob).not.toMatch(/Section alpine/);
      expect(blob).not.toMatch(/دیواره‌نوردی/);
    }
  });
});
