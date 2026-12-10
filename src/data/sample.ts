/** All entries are replaceable sample content — never present as final. */
export const disciplineKeys = [
  "mountaineering",
  "ice",
  "drytool",
  "big",
  "mixed",
] as const;

export type DisciplineKey = (typeof disciplineKeys)[number];

export const sampleCourses = [
  {
    id: "course-alpine-skills",
    sample: true,
    titles: {
      fa: "مهارت‌های پایه آلپی (نمونه)",
      en: "Foundational alpine skills (sample)",
      ar: "مهارات ألبية أساسية (نموذج)",
      fr: "Compétences alpines de base (exemple)",
      de: "Alpine Grundlagen (Beispiel)",
    },
    levels: {
      fa: "مقدماتی — نمونه · قیمت اعلام نشده",
      en: "Beginner — sample · price TBD",
      ar: "مبتدئ — نموذج · السعر لاحقًا",
      fr: "Débutant — exemple · prix à préciser",
      de: "Anfänger — Beispiel · Preis folgt",
    },
  },
  {
    id: "course-ice-intro",
    sample: true,
    titles: {
      fa: "آشنایی با یخ‌نوردی (نمونه)",
      en: "Intro to ice climbing (sample)",
      ar: "مقدمة في تسلق الجليد (نموذج)",
      fr: "Introduction à la cascade de glace (exemple)",
      de: "Einführung Eisklettern (Beispiel)",
    },
    levels: {
      fa: "مقدماتی تا متوسط — نمونه",
      en: "Beginner to intermediate — sample",
      ar: "مبتدئ إلى متوسط — نموذج",
      fr: "Débutant à intermédiaire — exemple",
      de: "Anfänger bis Fortgeschritten — Beispiel",
    },
  },
  {
    id: "course-drytool",
    sample: true,
    titles: {
      fa: "کارگاه درای‌تولینگ (نمونه)",
      en: "Dry-tooling workshop (sample)",
      ar: "ورشة أدوات جافة (نموذج)",
      fr: "Atelier dry-tooling (exemple)",
      de: "Drytooling-Workshop (Beispiel)",
    },
    levels: {
      fa: "متوسط — نمونه",
      en: "Intermediate — sample",
      ar: "متوسط — نموذج",
      fr: "Intermédiaire — exemple",
      de: "Fortgeschritten — Beispiel",
    },
  },
] as const;

export const samplePrograms = [
  {
    id: "prog-ridge-training",
    sample: true,
    titles: {
      fa: "برنامه آموزشی خط‌الرأس (نمونه)",
      en: "Ridge training program (sample)",
      ar: "برنامج تدريب على الحافة (نموذج)",
      fr: "Programme formative sur crête (exemple)",
      de: "Grat-Ausbildungsprogramm (Beispiel)",
    },
    dates: {
      fa: "تاریخ نمونه — اعلام نشده",
      en: "Sample date — not confirmed",
      ar: "تاريخ نموذجي — غير مؤكد",
      fr: "Date exemple — non confirmée",
      de: "Beispieldatum — nicht bestätigt",
    },
  },
  {
    id: "prog-ice-weekend",
    sample: true,
    titles: {
      fa: "آخر هفته یخ‌نوردی آموزشی (نمونه)",
      en: "Educational ice weekend (sample)",
      ar: "عطلة نهاية أسبوع جليدية تعليمية (نموذج)",
      fr: "Week-end glace pédagogique (exemple)",
      de: "Pädagogisches Eis-Wochenende (Beispiel)",
    },
    dates: {
      fa: "فصل نمونه — اعلام نشده",
      en: "Sample season — not confirmed",
      ar: "موسم نموذجي — غير مؤكد",
      fr: "Saison exemple — non confirmée",
      de: "Beispielsaison — nicht bestätigt",
    },
  },
] as const;

export const sampleEvents = [
  {
    id: "event-clinic",
    sample: true,
    titles: {
      fa: "کلینیک ایمنی آلپی (نمونه)",
      en: "Alpine safety clinic (sample)",
      ar: "عيادة سلامة ألبية (نموذج)",
      fr: "Clinique sécurité alpine (exemple)",
      de: "Alpine Sicherheitsklinik (Beispiel)",
    },
    dates: {
      fa: "زمان نمونه",
      en: "Sample timing",
      ar: "توقيت نموذجي",
      fr: "Horaire exemple",
      de: "Beispielzeit",
    },
  },
] as const;

export const sampleReports = [
  {
    id: "rep-ridge",
    sample: true,
    titles: {
      fa: "گزارش نمونه: صعود آموزشی یک‌روزه روی خط‌الرأس",
      en: "Sample report: one-day educational ridge climb",
      ar: "تقرير نموذجي: صعود تدريبي ليوم واحد على الحافة",
      fr: "Compte rendu exemple : course formative d’une journée sur crête",
      de: "Beispielbericht: eintägige Ausbildungsgrat-Tour",
    },
    summaries: {
      fa: "خلاصه نمونه — جزئیات واقعی پس از اجرای برنامه منتشر می‌شود. ساختار بایگانی تجربه را نشان می‌دهد.",
      en: "Sample summary — real details publish after a completed program. Illustrates the experience-archive pattern.",
      ar: "ملخص نموذجي — التفاصيل الحقيقية بعد إتمام البرنامج. يوضح نمط أرشيف التجربة.",
      fr: "Résumé exemple — détails réels après une course réalisée. Illustre le modèle d’archive.",
      de: "Beispielzusammenfassung — echte Details nach Abschluss. Zeigt das Archiv-Muster.",
    },
  },
  {
    id: "rep-ice",
    sample: true,
    titles: {
      fa: "گزارش نمونه: جلسه یخ‌نوردی آموزشی",
      en: "Sample report: educational ice session",
      ar: "تقرير نموذجي: جلسة جليد تعليمية",
      fr: "Compte rendu exemple : session glace pédagogique",
      de: "Beispielbericht: pädagogische Eis-Session",
    },
    summaries: {
      fa: "خلاصه نمونه برای مسیر یخی آموزشی — بدون ادعای تاریخ یا درجه قطعی.",
      en: "Sample blurb for an educational ice line — no claimed date or grade.",
      ar: "وصف نموذجي لمسار جليدي تعليمي — دون تاريخ أو درجة مؤكدة.",
      fr: "Texte exemple pour une ligne de glace pédagogique — sans date ni cotation affirmée.",
      de: "Beispieltext für eine pädagogische Eislinie — ohne behauptetes Datum oder Grad.",
    },
  },
] as const;

export const sampleRoutes = [
  {
    id: "route-a",
    sample: true,
    titles: {
      fa: "مسیر نمونه الف — تیغه آموزشی",
      en: "Sample route A — training ridge",
      ar: "مسار نموذجي أ — حافة تدريبية",
      fr: "Voie exemple A — crête formative",
      de: "Beispielroute A — Ausbildungsgrat",
    },
    meta: {
      fa: "رشته: کوهنوردی · درجه نمونه · GPS نمونه",
      en: "Discipline: mountaineering · sample grade · sample GPS",
      ar: "التخصص: تسلق الجبال · درجة نموذجية · GPS نموذجي",
      fr: "Discipline : alpinisme · cotation exemple · GPS exemple",
      de: "Disziplin: Bergsteigen · Beispielgrad · Beispiel-GPS",
    },
  },
  {
    id: "route-b",
    sample: true,
    titles: {
      fa: "مسیر نمونه ب — خط یخی کوتاه",
      en: "Sample route B — short ice line",
      ar: "مسار نموذجي ب — خط جليدي قصير",
      fr: "Voie exemple B — courte ligne de glace",
      de: "Beispielroute B — kurze Eislinie",
    },
    meta: {
      fa: "رشته: یخ‌نوردی · طول نمونه · بدون ادعای محل قطعی",
      en: "Discipline: ice climbing · sample length · no claimed venue",
      ar: "التخصص: تسلق الجليد · طول نموذجي · دون مكان مؤكد",
      fr: "Discipline : cascade de glace · longueur exemple · lieu non affirmé",
      de: "Disziplin: Eisklettern · Beispiellänge · kein behaupteter Ort",
    },
  },
] as const;

export const sampleNews = [
  {
    id: "news-1",
    sample: true,
    titles: {
      fa: "خبر نمونه: بازطراحی سایت واحد آلپی",
      en: "Sample news: Alpine unit site rebuild",
      ar: "خبر نموذجي: إعادة بناء موقع الوحدة الألبية",
      fr: "Actu exemple : refonte du site de l’unité alpine",
      de: "Beispiel-News: Rebuild der Alpin-Einheit-Website",
    },
    dates: {
      fa: "تاریخ نمونه",
      en: "Sample date",
      ar: "تاريخ نموذجي",
      fr: "Date exemple",
      de: "Beispieldatum",
    },
  },
] as const;
