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
      expect(messages.disciplines.mountaineering.title.length).toBeGreaterThan(0);
      expect(messages.disciplines.ice.title.length).toBeGreaterThan(0);
      expect(messages.disciplines.drytool.title.length).toBeGreaterThan(0);
      expect(messages.disciplines.big.title.length).toBeGreaterThan(0);
      expect(messages.disciplines.mixed.title.length).toBeGreaterThan(0);
      expect(messages).not.toHaveProperty("sample");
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

  it("uses verbatim Persian brief unit names and shared translations", () => {
    const fa = getMessages("fa");
    const en = getMessages("en");
    const ar = getMessages("ar");
    const fr = getMessages("fr");
    const de = getMessages("de");
    expect(fa.meta.shortName).toBe("واحد آلپاین");
    expect(fa.home.disciplinesLead).toBe(
      "کوهنوردی، یخ‌نوردی، درای‌تولینگ، صعودهای بلند و صعودهای میکس.",
    );
    expect(fa.disciplines.mixed.title).toBe("صعودهای میکس");
    expect(fa.disciplines.big.title).toBe("صعودهای بلند");
    expect(en.meta.shortName).toBe("Alpine unit");
    expect(en.disciplines.big.title).toBe("big/long climbs");
    expect(en.disciplines.mixed.title).toBe("mixed climbs");
    expect(en.home.disciplinesLead).toBe(
      "mountaineering, ice climbing, dry-tooling, big/long climbs and mixed climbs.",
    );
    expect(ar.meta.shortName).toBe("الوحدة الألبية");
    expect(ar.disciplines.mixed.title).toBe("التسلق المختلط");
    expect(fr.meta.shortName).toBe("unité alpine");
    expect(fr.disciplines.mixed.title).toBe("escalades mixtes");
    expect(de.meta.shortName).toBe("Alpin-Einheit");
    expect(de.disciplines.big.title).toBe("große / lange Touren");
    expect(fa.cross.siblingSportLink).toBe("واحد سنگ‌نوردی و صعود ورزشی");
    expect(fa.cross.siblingSkiLink).toBe("واحد اسکی کوهستان");
    expect(en.cross.siblingSportLink).toBe("Rock climbing and sport climbing unit");
    expect(en.cross.siblingSkiLink).toBe("Mountain skiing unit");
    expect(ar.cross.siblingSkiLink).toBe("وحدة التزلج الجبلي");
    expect(fr.cross.siblingSkiLink).toBe("unité de ski de montagne");
    expect(de.cross.siblingSkiLink).toBe("Bergski-Einheit");
  });

  it("contains no sample/placeholder disclaimer strings in any catalog", () => {
    const banned = [
      /داده نمونه/,
      /قابل جایگزینی/,
      /علامت‌گذاری/,
      /آمادهٔ توسعه/,
      /حساب نمونه/,
      /نمونهٔ/,
      /\(نمونه\)/,
      /نمونه‌ای از/,
      /Sample data/i,
      /sample content/i,
      /replaceable/i,
      /\bplaceholder\b/i,
      /illustrative/i,
      /ready for development/i,
      /ready-for-development/i,
      /Sample account/,
      /Sample login/,
      /Submit sample/,
      /بيانات نموذجية/,
      /قابلاً للاستبدال/,
      /جاهز للتطوير/,
      /نموذجية/,
      /Données exemples/,
      /remplaçable/i,
      /Prêt pour le développement/,
      /Compte exemple/,
      /Beispieldaten/,
      /ersetzbar/i,
      /Bereit zur Entwicklung/,
      /Beispielkonto/,
      /Beispiel-/,
      /sample@example\.com/i,
    ];
    for (const locale of locales) {
      const blob = JSON.stringify(getMessages(locale));
      for (const pattern of banned) {
        expect(blob, `${locale} hit ${pattern}`).not.toMatch(pattern);
      }
    }
  });

  it("has no coming-soon / empty-state filler or form-status disclaimers", () => {
    const banned = [
      /به‌زودی/,
      /برمی‌گردیم/,
      /coming soon/i,
      /Nothing to show yet/,
      /موردی برای نمایش نیست/,
      /Noch nichts anzuzeigen/,
      /Rien à afficher pour l’instant/,
      /لا يوجد ما يُعرض بعد/,
      /فرم زیر اعتبارسنجی/,
      /سرویس ارسال واقعی/,
      /وصل نیست/,
      /not connected to a (live|real) service/i,
      /client-side validation/i,
      /اعتبارسنجی سمت/,
    ];
    for (const locale of locales) {
      const blob = JSON.stringify(getMessages(locale));
      for (const pattern of banned) {
        expect(blob, `${locale} hit ${pattern}`).not.toMatch(pattern);
      }
      const contact = getMessages(locale).contact;
      expect(contact.sending.length).toBeGreaterThan(0);
      expect(contact.error.length).toBeGreaterThan(0);
      expect(contact.retry.length).toBeGreaterThan(0);
      expect(contact.success.length).toBeGreaterThan(0);
    }
  });
});

