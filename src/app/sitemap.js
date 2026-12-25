// lastModified הוא תאריך שינוי התוכן האמיתי, ולא תאריך הבילד.
// במאמרים הוא זהה ל-dateModified שבדף. כשמעדכנים תוכן - מעדכנים בשני המקומות.
export default function sitemap() {
  const baseUrl = "https://adishalev.co.il";

  return [
    {
      url: baseUrl,
      lastModified: "2026-12-25",
      changeFrequency: "weekly",
      priority: 1,
      videos: [
        {
          title: "עדי שלו - רפואה סינית מסורתית, קליניקה בראשון לציון",
          thumbnail_loc: `${baseUrl}/clinic-poster-horizontal.jpg`,
          description:
            "סרטון תדמית של קליניקת עדי שלו לרפואה סינית בראשון לציון. דיקור סיני, שיאצו, כוסות רוח וצמחי מרפא סיניים.",
          content_loc: `${baseUrl}/clinic-horizontal.mp4`,
          duration: 74,
          publication_date: "2026-05-22T10:00:00+03:00",
          family_friendly: "yes",
          live: "no",
          tag: ["דיקור סיני", "שיאצו", "רפואה סינית", "ראשון לציון", "כוסות רוח"],
        },
      ],
    },
    {
      url: `${baseUrl}/about`,
      lastModified: "2026-12-25",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/reviews`,
      lastModified: "2026-12-25",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    // שירותים
    {
      url: `${baseUrl}/dikur-sini`,
      lastModified: "2026-12-25",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shiatsu`,
      lastModified: "2026-12-25",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/cupping`,
      lastModified: "2026-12-25",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${baseUrl}/herbs`,
      lastModified: "2026-09-08",
      changeFrequency: "monthly",
      priority: 0.9,
    },
    // בלוג
    {
      url: `${baseUrl}/blog`,
      lastModified: "2026-12-25",
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/menopause`,
      lastModified: "2026-08-17",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/tension-headache`,
      lastModified: "2026-10-02",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/arm-radiating-pain`,
      lastModified: "2026-09-22",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/knee-pain`,
      lastModified: "2026-08-08",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/frozen-shoulder`,
      lastModified: "2026-08-17",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/what-is-acupuncture`,
      lastModified: "2026-08-17",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/back-pain`,
      lastModified: "2026-08-17",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/migraines`,
      lastModified: "2026-08-17",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/anxiety`,
      lastModified: "2026-08-17",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/digestive-issues`,
      lastModified: "2026-08-17",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/neck-shoulder-pain`,
      lastModified: "2026-08-17",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/sleep`,
      lastModified: "2026-08-17",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/faq-complete`,
      lastModified: "2026-08-17",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/sciatica`,
      lastModified: "2026-08-17",
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/cupping-therapy`,
      lastModified: "2026-08-17",
      changeFrequency: "monthly",
      priority: 0.7,
    },
    {
      url: `${baseUrl}/blog/facial-paralysis`,
      lastModified: "2026-08-17",
      changeFrequency: "monthly",
      priority: 0.75,
    },
    {
      url: `${baseUrl}/blog/back-pain-guide`,
      lastModified: "2026-08-17",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog/shiatsu`,
      lastModified: "2026-08-17",
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/blog/how-acupuncture-works`,
      lastModified: "2026-08-17",
      changeFrequency: "monthly",
      priority: 0.85,
    },
    // דפים משפטיים (/privacy, /accessibility) לא נכללים במפת האתר:
    // הם מסומנים noindex, וכפילות האות מייצרת אזהרה ב-Search Console
  ];
}
