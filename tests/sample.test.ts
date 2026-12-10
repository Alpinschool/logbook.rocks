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

describe("content lists", () => {
  it("keeps course/program/report/route/news lists empty until confirmed data exists", () => {
    expect(sampleCourses).toEqual([]);
    expect(samplePrograms).toEqual([]);
    expect(sampleEvents).toEqual([]);
    expect(sampleReports).toEqual([]);
    expect(sampleRoutes).toEqual([]);
    expect(sampleNews).toEqual([]);
  });

  it("covers the five alpine disciplines from the brief", () => {
    expect([...disciplineKeys]).toEqual([
      "mountaineering",
      "ice",
      "drytool",
      "big",
      "mixed",
    ]);
  });
});
