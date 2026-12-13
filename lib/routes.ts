import { services, studios, topics } from "./content";
export const pages = {
  services: [
    "راهنمای خدمات",
    "موضوعات آموزشی برای آشنایی با گزینه‌های مراقبت پوست، مو و زیبایی.",
  ],
  journal: [
    "مجلهٔ مراقبت و زیبایی",
    "راهنمای فارسی برای پرسش‌های پیش از مشاوره.",
  ],
  about: [
    "دربارهٔ دکتر مبینا گلی",
    "طرح پیشنهادی برای حضور دیجیتال مطب در شاهرود.",
  ],
  contact: [
    "تماس و مسیر مراجعه",
    "نشانی و ساعت‌های اعلام‌شده را پیش از حرکت با مطب بررسی کنید.",
  ],
  gallery: ["گالری آموزشی", "بافت طبیعی پوست، محصولات و فضاهای مفهومی."],
  privacy: ["حریم خصوصی دمو", "دامنهٔ پردازش اطلاعات در ابزارهای نمایشی."],
  patient: ["پنل مراجعان دمو", "مرور پیش‌نویس این نشست و راهنمای مراجعه."],
  admin: [
    "پنل مدیریت دمو",
    "داده‌ها و تنظیمات این صفحه آزمایشی‌اند و برای نمایش گردش کار طراحی شده‌اند.",
  ],
} as const;
export const single: Record<string, readonly [string, string]> = {
  ...pages,
  ...Object.fromEntries(
    studios.map(([key, title, desc]) => [key, [title, desc]]),
  ),
};
export const slugs = () => [
  ...Object.keys(single).map((s) => [s]),
  ...services.map((s) => ["service", s.id]),
  ...topics.map(([id]) => ["article", id]),
];
export function describe(slug: string[]) {
  if (slug.length === 1)
    return Object.hasOwn(single, slug[0]) ? single[slug[0]] : undefined;
  if (slug.length !== 2) return undefined;
  if (slug[0] === "service") {
    const s = services.find((x) => x.id === slug[1]);
    return s ? [s.title, s.summary] : undefined;
  }
  if (slug[0] === "article") {
    const a = topics.find((x) => x[0] === slug[1]);
    return a ? [a[1], a[3]] : undefined;
  }
}
