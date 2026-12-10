import { describe, expect, it } from "vitest";
import {
  disciplineKeys,
  sampleCourses,
  sampleEvents,
  sampleNews,
  samplePrograms,
  sampleReports,
  sampleRoutes,
} from "../src/data/sample";

describe("sample content guards", () => {
  it("marks every course/program/report/route/news item as sample", () => {
    const collections = [
      ...sampleCourses,
      ...samplePrograms,
      ...sampleEvents,
      ...sampleReports,
      ...sampleRoutes,
      ...sampleNews,
    ];
    expect(collections.length).toBeGreaterThan(0);
    for (const item of collections) {
      expect(item.sample).toBe(true);
    }
  });

  it("covers the five alpine disciplines", () => {
    expect([...disciplineKeys]).toEqual([
      "mountaineering",
      "ice",
      "drytool",
      "big",
      "mixed",
    ]);
  });

  it("provides localized titles for every locale key used on the site", () => {
    const locales = ["fa", "en", "ar", "fr", "de"] as const;
    for (const course of sampleCourses) {
      for (const locale of locales) {
        expect(course.titles[locale].length).toBeGreaterThan(0);
        expect(course.levels[locale].length).toBeGreaterThan(0);
      }
    }
  });
});
