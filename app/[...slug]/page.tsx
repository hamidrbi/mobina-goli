import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowUpLeft, MapPin, Phone } from "lucide-react";
import {
  faq,
  img,
  info,
  references,
  services,
  topics,
  url,
} from "../../lib/content";
import { articlePrompts } from "../../lib/editorial";
import { describe, slugs } from "../../lib/routes";
import { Admin, Booking, Patient } from "../../components/booking";
import {
  Atlas,
  Checklist,
  Compare,
  Concerns,
  Gallery,
  Laser,
  SearchStudio,
  Tour,
} from "../../components/studios";
type Params = Promise<{ slug: string[] }>;
export function generateStaticParams() {
  return slugs().map((slug) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const text = describe(slug);
  return text
    ? {
        title: text[0],
        description: text[1],
        alternates: { canonical: "/mobina-goli/" + slug.join("/") + "/" },
      }
    : {};
}
function Source({ reference }: { reference: keyof typeof references }) {
  const [label, href] = references[reference];
  return (
    <div className="source">
      <a href={href}>
        {label} <ArrowUpLeft size={15} />
      </a>
      <p>مرور منبع در ۲۲ آذر ۱۴۰۵ · بازبینی پزشک در انتظار تأیید</p>
    </div>
  );
}
function Contact() {
  return (
    <div className="tool-columns">
      <div className="panel">
        <h2>
          <MapPin size={22} /> نشانی اعلام‌شده
        </h2>
        <p>{info.address}</p>
        <p>صبح ۱۰ تا ۱۳ · عصر ۱۶ تا ۲۱ · به‌جز تعطیلات</p>
        <p className="note">اطلاعات تماس و ساعت‌ها نیازمند تأیید مطب‌اند.</p>
        <div className="buttons">
          {info.phones.map((p) => (
            <a key={p} className="button outline" dir="ltr" href={"tel:" + p}>
              <Phone size={15} />
              {p}
            </a>
          ))}
          <a
            className="button primary"
            href={
              "https://www.google.com/maps/search/?api=1&query=" +
              encodeURIComponent(info.address)
            }
          >
            جستجوی نشانی روی نقشه
          </a>
          <a className="button outline" href={info.social}>
            صفحه اینستاگرام
          </a>
        </div>
      </div>
      <img
        className="contact-art"
        src={img("room-0")}
        alt="تصویر مفهومی؛ فضای واقعی مطب نیست"
      />
    </div>
  );
}
function Single({ id }: { id: string }) {
  switch (id) {
    case "booking":
      return <Booking />;
    case "atlas":
      return <Atlas />;
    case "concerns":
      return <Concerns />;
    case "laser-studio":
      return <Laser />;
    case "tour":
      return <Tour />;
    case "checklist":
      return <Checklist />;
    case "compare":
      return <Compare />;
    case "search":
      return <SearchStudio />;
    case "gallery":
      return <Gallery />;
    case "patient":
      return <Patient />;
    case "admin":
      return <Admin />;
    case "contact":
      return <Contact />;
    case "about":
      return (
        <div className="tool-columns">
          <div className="panel">
            <h2>سلامت پوست شما دغدغه ماست.</h2>
            <p>
              حوزه‌های درج‌شده در معرفی مجموعه شامل پوست، مو، زیبایی و لیزر است.
              مدارک حرفه‌ای، تجهیزات، فهرست خدمات و تصویر پزشک پیش از نسخهٔ رسمی
              بررسی می‌شوند.
            </p>
            <p>در این نسخه از نمایش پرترهٔ ساختگی برای پزشک خودداری شده است.</p>
            <a className="button primary" href={url("/contact/")}>
              اطلاعات مراجعه
            </a>
          </div>
          <img src={img("room-2")} alt="تصویر مفهومی؛ فضای واقعی مطب نیست" />
        </div>
      );
    case "privacy":
      return (
        <div className="panel prose">
          <h2>داده‌های این نسخه</h2>
          <p>
            فرم‌ها فیلد هویتی و پزشکی ندارند. پاسخ دغدغه‌ها، موضوع نوبت و انتخاب
            اعضای بدن در حافظه همان صفحه‌اند و برای مطب ارسال نمی‌شوند. تنها
            ساعت و روز نمونه ممکن است در حافظهٔ نشست مرورگر بمانند.
          </p>
          <p>
            تماس تلفنی یا بازکردن نقشه و اینستاگرام به انتخاب شما انجام می‌شود.
          </p>
        </div>
      );
    case "services":
      return (
        <div className="service-grid">
          {services.map((s) => (
            <article className="service" key={s.id}>
              <a href={url("/service/" + s.id + "/")}>
                <div className="card-photo">
                  <img loading="lazy" src={img("tile-" + s.picture)} alt="" />
                  <span>
                    <ArrowUpLeft size={20} />
                  </span>
                </div>
                <h2>{s.title}</h2>
                <p>{s.summary}</p>
              </a>
            </article>
          ))}
        </div>
      );
    case "journal":
      return (
        <div className="journal-grid">
          {topics.map(([key, title], i) => (
            <article key={key}>
              <a href={url("/article/" + key + "/")}>
                <img loading="lazy" src={img("tile-" + (16 + i))} alt="" />
                <h2>
                  {title} <ArrowUpLeft size={16} />
                </h2>
              </a>
            </article>
          ))}
        </div>
      );
  }
}
export default async function Route({ params }: { params: Params }) {
  const { slug } = await params,
    desc = describe(slug);
  if (!desc) notFound();
  const [group, id] = slug,
    s = group === "service" ? services.find((x) => x.id === id) : null,
    a = group === "article" ? topics.find((x) => x[0] === id) : null;
  return (
    <div className="wrap interior">
      <nav className="crumb" aria-label="مسیر صفحه">
        <a href={url("/")}>خانه</a>
        {s && (
          <>
            {" "}
            / <a href={url("/services/")}>خدمات</a>
          </>
        )}
        {a && (
          <>
            {" "}
            / <a href={url("/journal/")}>مجله</a>
          </>
        )}{" "}
        / {desc[0]}
      </nav>
      <header className={s ? "page-head service-head" : "page-head"}>
        <div>
          {s && <div className="eyebrow">{s.en}</div>}
          <h1>{desc[0]}</h1>
          {!a && <p>{desc[1]}</p>}
          {s && <p className="note">معرفی آموزشی · تأیید ارائهٔ خدمت با مطب</p>}
        </div>
        {s && (
          <img src={img("tile-" + s.picture)} alt={"تصویر مفهومی " + s.title} />
        )}
      </header>
      {s ? (
        <div className="tool-columns">
          <article className="prose">
            <h2>کاربرد عمومی</h2>
            <p>{s.summary}</p>
            <h2>محدودیت‌ها و عوارض احتمالی</h2>
            <p>{s.risk}</p>
            <h2>آمادگی برای مشاوره</h2>
            <p>
              هدف خود و تجربه‌های قبلی را در جلسه شرح دهید. درباره مناسب‌بودن
              روش، جایگزین‌ها، مراقبت و نحوهٔ پیگیری بپرسید. ارزیابی فردی در جلسهٔ
              پزشک انجام می‌شود.
            </p>
            <Source reference={s.reference} />
          </article>
          <aside className="panel accent">
            <h2>پرسش‌های پیش از مراجعه</h2>
            {faq.slice(0, 2).map(([q, v]) => (
              <details key={q}>
                <summary>{q}</summary>
                <p>{v}</p>
              </details>
            ))}
            <div className="buttons spaced">
              <a className="button primary" href={url("/booking/")}>
                درخواست نوبت
              </a>
              {s.id === "laser" && (
                <a className="button outline" href={url("/laser-studio/")}>
                  استودیوی لیزر
                </a>
              )}
            </div>
          </aside>
        </div>
      ) : a ? (
        <article className="prose article">
          <p>{a[3]}</p>
          <h2>پیش از جلسه چه بپرسیم؟</h2>
          <p>{articlePrompts[a[0]]}</p>
          <Source reference={a[2]} />
          <a className="button outline" href={url("/journal/")}>
            بازگشت به مجله
          </a>
        </article>
      ) : (
        <Single id={group} />
      )}
    </div>
  );
}
