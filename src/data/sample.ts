/** Content lists stay empty until the owner supplies confirmed entries. */
export const disciplineKeys = [
  "mountaineering",
  "ice",
  "drytool",
  "big",
  "mixed",
] as const;

export type DisciplineKey = (typeof disciplineKeys)[number];

export const sampleCourses = [] as const;
export const samplePrograms = [] as const;
export const sampleEvents = [] as const;
export const sampleReports = [] as const;
export const sampleRoutes = [] as const;
export const sampleNews = [] as const;
