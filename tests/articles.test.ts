import { readdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import { localePath, locales, switchLocalePath } from "../packages/tcs-shared/locales";

const root = resolve("src/content/articles");
const slugs = readdirSync(root);
const read = (slug: string, locale: string) =>
  readFileSync(resolve(root, slug, `${locale}.md`), "utf8");

describe("articles", () => {
  it("keeps the slug when switching language", () => {
    expect(localePath("fa", "courses", "x")).toBe("/courses/x/");
    expect(switchLocalePath("de", "courses", "x")).toBe("/de/courses/x/");
  });

  it.each(slugs)("%s has matching structure and links in every locale", (slug) => {
    const shape = (text: string) => ({
      headings: text.match(/^## /gm)?.length,
      items: text.match(/^- /gm)?.length,
      paragraphs: text.trim().split(/\n{2,}/).length,
      links: text.match(/\]\([^)]+\)/g),
    });
    for (const locale of locales) {
      expect(shape(read(slug, locale)), locale).toEqual(shape(read(slug, "fa")));
    }
  });

  it("credits the author, linked, in every locale", () => {
    const names = {
      fa: "کاوه رضائی\u200cشیراز",
      en: "Kaveh Rezaei Shiraz",
      ar: "كاوه رضائي شيراز",
      fr: "Kaveh Rezaei Shiraz",
      de: "Kaveh Rezaei Shiraz",
    };
    for (const locale of locales) {
      const text = read("why-mountain-walking-course", locale);
      expect(text).toContain(`author: "${names[locale]}"`);
      expect(text).toContain('authorUrl: "https://www.kavehrs.com"');
    }
  });

  it.each(slugs)("%s names no outside organization", (slug) => {
    for (const locale of locales) {
      const text = read(slug, locale).replace(/\]\([^)]+\)/g, "]");
      expect(text, locale).not.toMatch(
        /فدراسیون|کمیته|اتحاد|لجنة|federation|committee|fédération|comité|verband|föderation|komitee|MSFI/i,
      );
    }
  });
});
