"use client";
import { useRef } from "react";
import {
  ArrowUpLeft,
  CalendarDays,
  Menu,
  Phone,
  Search,
  X,
} from "lucide-react";
import { info, studios, url } from "../lib/content";
const nav = [
  ["/", "خانه"],
  ["/services/", "خدمات"],
  ["/atlas/", "نقشهٔ صورت"],
  ["/journal/", "مجله"],
  ["/contact/", "تماس"],
];
export function Brand() {
  return (
    <a className="brand" href={url("/")}>
      <img src={url("/mark.svg")} width="43" height="43" alt="" />
      <span>
        دکتر مبینا گلی<small dir="ltr">DR. MOBINA GOLI</small>
      </span>
    </a>
  );
}
export function Shell({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  return (
    <>
      <a href="#main" className="skip">
        رفتن به محتوا
      </a>
      <div className="announce">
        <span>ویترین مفهومی مطب · شاهرود</span>
        <a href={url("/contact/")}>
          ساعات مراجعه <ArrowUpLeft size={12} />
        </a>
      </div>
      <header className="header">
        <div className="wrap header-inner">
          <Brand />
          <nav aria-label="منوی اصلی">
            {nav.map(([href, title]) => (
              <a href={url(href)} key={href}>
                {title}
              </a>
            ))}
          </nav>
          <div className="head-actions">
            <a className="icon-btn" href={url("/search/")} aria-label="جستجو">
              <Search size={20} />
            </a>
            <a className="button header-cta" href={url("/booking/")}>
              درخواست نوبت <CalendarDays size={16} />
            </a>
            <button
              className="icon-btn menu-btn"
              aria-label="باز کردن منو"
              data-menu-open
              aria-controls="site-menu"
              onClick={() => ref.current?.showModal()}
            >
              <Menu size={23} />
            </button>
          </div>
        </div>
      </header>
      <dialog id="site-menu" ref={ref} aria-label="منو">
        <button
          className="close icon-btn"
          aria-label="بستن"
          data-menu-close
          onClick={() => ref.current?.close()}
        >
          <X />
        </button>
        <h2>راهنمای سایت</h2>
        <div className="dialog-grid">
          {[
            ...nav,
            ...studios
              .filter(([id]) => id !== "atlas")
              .map(([id, title]) => ["/" + id + "/", title]),
          ].map(([href, title]) => (
            <a href={url(href)} key={href}>
              {title}
              <ArrowUpLeft size={14} />
            </a>
          ))}
        </div>
      </dialog>
      <main id="main">{children}</main>
      <footer>
        <div className="wrap foot">
          <div>
            <Brand />
            <p>سلامت پوست شما دغدغه ماست.</p>
            <p>{info.address}</p>
          </div>
          <div>
            <h2>مراجعه</h2>
            <a href={url("/booking/")}>پیش‌نویس نوبت</a>
            <a href={url("/contact/")}>مسیر و ساعات کاری</a>
            <a href={url("/patient/")}>پنل مراجعان دمو</a>
          </div>
          <div>
            <h2>راهنما</h2>
            <a href={url("/journal/")}>مجله</a>
            <a href={url("/privacy/")}>حریم خصوصی</a>
            <a href={url("/admin/")}>پنل مدیریت دمو</a>
          </div>
          <div>
            <h2>ارتباط با مطب</h2>
            <a dir="ltr" href={"tel:" + info.phones[0]}>
              {info.phones[0]}
            </a>
            <a href={info.social}>اینستاگرام</a>
            <p>اطلاعات در انتظار تأیید پزشک</p>
          </div>
        </div>
        <div className="wrap end">
          <span>طرح پیشنهادی برای برند دکتر مبینا گلی</span>
          <span dir="ltr">DESIGNED BY HAMID.IWEB</span>
        </div>
      </footer>
      <nav className="mobile-dock" aria-label="دسترسی سریع">
        <a href={"tel:" + info.phones[0]}>
          <Phone size={17} /> تماس
        </a>
        <a href={url("/booking/")}>
          <CalendarDays size={17} /> درخواست نوبت
        </a>
      </nav>
    </>
  );
}
