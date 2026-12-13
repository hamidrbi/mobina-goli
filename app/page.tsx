import {
  ArrowDown,
  ArrowUpLeft,
  CalendarDays,
  MapPin,
  Move,
  ScanFace,
  Sparkles,
} from "lucide-react";
import { faq, img, info, services, studios, topics, url } from "../lib/content";
export const metadata = { alternates: { canonical: "/mobina-goli/" } };
const jump = (id: string) => url("/" + id + "/");
export default function Home() {
  return (
    <>
      <section className="hero">
        <picture className="hero-media">
          <source
            media="(max-width: 700px)"
            srcSet={url("/images/hero-mobile.avif")}
            type="image/avif"
          />
          <source srcSet={url("/images/hero-desktop.avif")} type="image/avif" />
          <img
            className="hero-photo"
            src={img("hero")}
            srcSet={img("hero-small") + " 850w, " + img("hero") + " 1536w"}
            sizes="100vw"
            alt="تصویر مفهومی مراقبت پوست در نور طبیعی"
            fetchPriority="high"
          />
        </picture>
        <div className="hero-wash" />
        <div className="wrap hero-frame">
          <div className="hero-copy">
            <div className="eyebrow">
              <span /> THE SCIENCE OF BEAUTY
            </div>
            <h1>
              زیبایی، از سلامت
              <br />
              آغاز می‌شود.
            </h1>
            <p>تجربه‌ای شخصی‌سازی‌شده برای مراقبت از پوست، مو و زیبایی.</p>
            <div className="buttons">
              <a className="button primary" href={jump("booking")}>
                درخواست نوبت <ArrowUpLeft size={17} />
              </a>
              <a className="button outline" href="#services">
                کشف خدمات
              </a>
            </div>
          </div>
        </div>
        <div className="hero-bottom wrap">
          <a href="#intro" aria-label="بخش بعدی">
            <ArrowDown size={18} />
          </a>
          <span>تصویر مفهومی مراقبت پوست</span>
        </div>
      </section>
      <div className="contact-strip">
        <div className="wrap">
          <a href={jump("contact")}>
            <MapPin size={19} /> شاهرود، کوچه مزجی
          </a>
          <span>
            <CalendarDays size={18} /> صبح ۱۰ تا ۱۳ · عصر ۱۶ تا ۲۱
          </span>
          <a href={"tel:" + info.phones[0]} dir="ltr">
            {info.phones[0]}
          </a>
        </div>
      </div>
      <section className="wrap intro" id="intro">
        <span className="eyebrow">DR. MOBINA GOLI</span>
        <div>
          <h2>مراقبت با شناخت شروع می‌شود.</h2>
          <p>
            ویترین پیشنهادی دکتر مبینا گلی در شاهرود، برای آشنایی با موضوعات
            پوست، مو و زیبایی و آماده‌شدن برای گفت‌وگو در جلسهٔ مشاوره.
          </p>
        </div>
        <a className="text-link" href={jump("about")}>
          دربارهٔ مطب <ArrowUpLeft size={16} />
        </a>
      </section>
      <section className="wrap section" id="services">
        <div className="section-head">
          <div>
            <span className="eyebrow">CARE & AESTHETICS</span>
            <h2>مسیر مراقبت شما</h2>
            <p>معرفی آموزشی موضوعات · ارائهٔ خدمات نیازمند تأیید پزشک</p>
          </div>
          <a className="text-link" href={jump("services")}>
            همهٔ خدمت‌ها <ArrowUpLeft size={16} />
          </a>
        </div>
        <div className="service-grid">
          {services.map((s) => (
            <section className="service" key={s.id}>
              <a href={url("/service/" + s.id + "/")}>
                <div className="card-photo">
                  <img src={img("tile-" + s.picture)} alt="" loading="lazy" />
                  <span>
                    <ArrowUpLeft size={21} />
                  </span>
                </div>
                <h3>{s.title}</h3>
                <p>{s.summary}</p>
              </a>
            </section>
          ))}
        </div>
      </section>
      <section className="philosophy">
        <div className="philosophy-image">
          <img
            src={img("tile-21")}
            loading="lazy"
            alt="ترکیب مفهومی محصولات مراقبت پوست و سنگ طبیعی"
          />
        </div>
        <div>
          <div className="eyebrow">BEAUTY. SCIENCE. CONFIDENCE.</div>
          <h2>ظرافت در انتخابی آگاهانه</h2>
          <p>
            هر مراجعه فرصتی برای پرسیدن، شفاف کردن انتظارها و مرور گزینه‌هاست.
            پیش از جلسه، موضوعاتی را که برای شما مهم‌اند پیدا کنید.
          </p>
          <a className="button outline" href={jump("concerns")}>
            آمادگی برای مشاوره <ArrowUpLeft size={16} />
          </a>
        </div>
      </section>
      <section className="studio-band">
        <div className="wrap section">
          <div className="section-head">
            <div>
              <span className="eyebrow">THE CONSULTATION STUDIO</span>
              <h2>با پرسش‌های روشن‌تر وارد شوید</h2>
            </div>
            <div className="orb">
              <ScanFace size={52} strokeWidth={0.85} />
            </div>
          </div>
          <div className="studio-grid">
            {studios.map(([id, title, desc]) => (
              <section key={id}>
                <a href={jump(id)}>
                  <Sparkles size={19} />
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <ArrowUpLeft size={16} />
                </a>
              </section>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap section editorial">
        <a className="editorial-image" href={jump("tour")}>
          <img src={img("room-0")} alt="پذیرش مفهومی" loading="lazy" />
        </a>
        <div>
          <span className="eyebrow">A QUIET SPACE</span>
          <h2>مسیری آرام تا جلسهٔ مشاوره</h2>
          <p>
            نشانی و ساعت مراجعه را مرور کنید. تور، چهار محیط پیشنهادی را نمایش
            می‌دهد.
          </p>
          <p className="note">تصویر مفهومی؛ فضای واقعی مطب نیست</p>
          <div className="buttons">
            <a className="button primary" href={jump("contact")}>
              مسیر مراجعه <MapPin size={17} />
            </a>
            <a className="button outline" href={jump("tour")}>
              تور مفهومی <Move size={17} />
            </a>
          </div>
        </div>
      </section>
      <section className="wrap section">
        <div className="section-head">
          <div>
            <h2>مجلهٔ مراقبت و زیبایی</h2>
            <p>مطالب آموزشی برای مرور گزینه‌ها و آماده‌شدن برای جلسه.</p>
          </div>
          <a className="text-link" href={jump("journal")}>
            مشاهدهٔ مجله <ArrowUpLeft size={16} />
          </a>
        </div>
        <div className="journal-grid">
          {[topics[1], topics[7], topics[14]].map(([id, title], i) => (
            <section key={id}>
              <a href={url("/article/" + id + "/")}>
                <img
                  src={img("tile-" + [22, 35, 27][i])}
                  alt=""
                  loading="lazy"
                />
                <h3>
                  {title} <ArrowUpLeft size={16} />
                </h3>
              </a>
            </section>
          ))}
        </div>
      </section>
      <section className="wrap section resource-grid">
        <section>
          <h2>گالری آموزشی</h2>
          <p>بافت طبیعی پوست، محصولات و فضاهای پیشنهادی.</p>
          <a className="text-link" href={jump("gallery")}>
            مشاهده گالری <ArrowUpLeft size={16} />
          </a>
        </section>
        <section>
          <h2>آمادگی برای مراجعه</h2>
          <p>نشانی، سؤال‌های جلسه و نکات پیگیری را مرور کنید.</p>
          <a className="text-link" href={jump("checklist")}>
            چک‌لیست مراجعه <ArrowUpLeft size={16} />
          </a>
        </section>
        <section>
          <h2>درباره تجهیزات</h2>
          <p>اطلاعات دستگاه‌ها پس از تأیید پزشک درج می‌شوند.</p>
          <a className="text-link" href={jump("about")}>
            اطلاعات مطب <ArrowUpLeft size={16} />
          </a>
        </section>
      </section>
      <section className="wrap section faq">
        <h2>سؤال‌های متداول</h2>
        <div>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section className="booking-banner">
        <div className="wrap">
          <div>
            <h2>برای جلسهٔ مشاوره آماده شوید.</h2>
            <p>زمان نمونه را انتخاب کنید و پیش‌نویس درخواستتان را مرور کنید.</p>
          </div>
          <a className="button primary" href={jump("booking")}>
            درخواست نوبت <CalendarDays size={18} />
          </a>
        </div>
      </section>
    </>
  );
}
