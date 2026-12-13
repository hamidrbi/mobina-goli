"use client";
import { useEffect, useState } from "react";
import { days, validDraft } from "../lib/booking";
import { info, services, url } from "../lib/content";
type Draft = { day: string; time: string };
const key = "mobina-demo-slot";
function getDraft(): Draft | null {
  try {
    const item = JSON.parse(sessionStorage.getItem(key) || "null");
    return item &&
      typeof item.day === "string" &&
      typeof item.time === "string" &&
      validDraft(item.day, item.time, new Date())
      ? { day: item.day, time: item.time }
      : null;
  } catch {
    return null;
  }
}
export function Booking() {
  const [day, setDay] = useState(""),
    [time, setTime] = useState(""),
    [topic, setTopic] = useState("مشاوره عمومی"),
    [state, setState] = useState<"edit" | "review" | "done">("edit"),
    [clock, setClock] = useState<Date | null>(null),
    [status, setStatus] = useState("");
  useEffect(() => {
    const timer = setTimeout(() => {
      setClock(new Date());
      const draft = getDraft();
      if (draft) {
        setDay(draft.day);
        setTime(draft.time);
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);
  const calendar = clock ? days(clock) : [];
  const selected = calendar.find((d) => d.id === day);
  function save() {
    if (!validDraft(day, time, new Date())) {
      setClock(new Date());
      setState("edit");
      setTime("");
      setStatus("این ساعت نمونه گذشته است. ساعت دیگری انتخاب کنید.");
      return;
    }
    try {
      sessionStorage.setItem(key, JSON.stringify({ day, time }));
      setStatus(
        "پیش‌نویس آزمایشی آماده است. فقط روز و ساعت در همین نشست نگهداری می‌شوند.",
      );
    } catch {
      setStatus("پیش‌نویس آزمایشی آماده است. ذخیرهٔ نشست در دسترس نیست.");
    }
    setState("done");
  }
  function remove() {
    try {
      sessionStorage.removeItem(key);
    } catch {}
    setDay("");
    setTime("");
    setState("edit");
    setStatus("پیش‌نویس پاک شد.");
  }
  return (
    <div className="tool-columns">
      <div className="panel">
        <div className="steps">
          <span>۱. موضوع</span>
          <span>۲. روز و ساعت</span>
          <span>۳. مرور</span>
        </div>
        {state === "edit" ? (
          <>
            <label>
              موضوع جلسه
              <select
                aria-label="موضوع جلسه"
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              >
                <option>مشاوره عمومی</option>
                {services.map((s) => (
                  <option key={s.id}>{s.title}</option>
                ))}
              </select>
            </label>
            <p className="field-title">روز نمونه در تقویم شمسی</p>
            <div className="day-grid">
              {calendar.map((d) => (
                <button
                  type="button"
                  disabled={!d.slots.length}
                  aria-pressed={day === d.id}
                  key={d.id}
                  onClick={() => {
                    setDay(d.id);
                    setTime("");
                    setStatus("");
                  }}
                >
                  {d.label}
                  {!d.slots.length && <small>بدون ساعت نمونه</small>}
                </button>
              ))}
            </div>
            {selected && (
              <>
                <p className="field-title">ساعت نمونه</p>
                <div className="chips">
                  {selected.slots.map((slot) => (
                    <button
                      key={slot}
                      aria-pressed={time === slot}
                      onClick={() => setTime(slot)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </>
            )}
            <button
              className="button primary spaced"
              disabled={!clock || !validDraft(day, time, clock)}
              onClick={() => {
                setStatus("");
                setState("review");
              }}
            >
              مرور پیش‌نویس
            </button>
          </>
        ) : (
          <>
            <h2>{state === "review" ? "مرور پیش‌نویس" : "پیش‌نویس آزمایشی"}</h2>
            <dl className="specs">
              <div>
                <dt>موضوع</dt>
                <dd>{topic}</dd>
              </div>
              <div>
                <dt>روز</dt>
                <dd>{selected?.label}</dd>
              </div>
              <div>
                <dt>ساعت نمونه</dt>
                <dd>{time}</dd>
              </div>
            </dl>
            <div className="buttons">
              {state === "review" && (
                <button className="button primary" onClick={save}>
                  تأیید پیش‌نویس
                </button>
              )}
              <button
                className="button outline"
                onClick={() => {
                  setState("edit");
                  setStatus("");
                }}
              >
                تغییر انتخاب
              </button>
              <button className="button outline" onClick={remove}>
                حذف پیش‌نویس
              </button>
            </div>
          </>
        )}
        <p role="status">{status}</p>
      </div>
      <aside className="panel accent">
        <h2>پیش از مراجعه</h2>
        <p>
          ساعت‌ها نمونه‌اند. جمعه در تقویم نمونه بسته است. تعطیلات رسمی و ظرفیت
          واقعی را با مطب بررسی کنید.
        </p>
        <p>برای هماهنگی واقعی ابتدا با مطب تماس بگیرید.</p>
        <div className="buttons">
          <a
            className="button outline"
            dir="ltr"
            href={"tel:" + info.phones[0]}
          >
            {info.phones[0]}
          </a>
          <a className="button outline" href={url("/contact/")}>
            نشانی مطب
          </a>
        </div>
      </aside>
    </div>
  );
}
export function Patient() {
  const [draft, setDraft] = useState<Draft | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);
  useEffect(() => {
    const timer = setTimeout(() => setDraft(getDraft()), 0);
    return () => clearTimeout(timer);
  }, []);
  return (
    <div className="tool-columns">
      <section className="panel">
        <h2>پیش‌نویس این نشست</h2>
        <p>
          {draft
            ? "زمان نمونه " +
              (days(new Date()).find((d) => d.id === draft.day)?.label || "") +
              "، ساعت " +
              draft.time
            : "پیش‌نویسی در این نشست وجود ندارد."}
        </p>
        <div className="buttons">
          <a className="button primary" href={url("/booking/")}>
            {draft ? "تغییر پیش‌نویس" : "ایجاد پیش‌نویس"}
          </a>
          {draft && (
            <button
              className="button outline"
              onClick={() => {
                try {
                  sessionStorage.removeItem(key);
                } catch {}
                setDraft(null);
              }}
            >
              حذف پیش‌نویس
            </button>
          )}
        </div>
      </section>
      <section className="panel">
        <h2>دسترسی‌های مراجعه</h2>
        <p>
          این پنل نمایشی است. یادآوری نمونه: هماهنگی ساعت را پیش از حرکت انجام
          دهید.
        </p>
        <p>
          <a className="text-link" href={url("/checklist/")}>
            چک‌لیست آمادگی
          </a>
        </p>
        <h3 className="spaced">موضوعات مورد علاقه در این صفحه</h3>
        <div className="chips">
          {services.map((service) => (
            <button
              key={service.id}
              aria-pressed={favorites.includes(service.id)}
              onClick={() =>
                setFavorites((current) =>
                  current.includes(service.id)
                    ? current.filter((id) => id !== service.id)
                    : [...current, service.id],
                )
              }
            >
              {service.title}
            </button>
          ))}
        </div>
        <ul>
          {services
            .filter((service) => favorites.includes(service.id))
            .map((service) => (
              <li key={service.id}>
                <a
                  className="text-link"
                  href={url("/service/" + service.id + "/")}
                >
                  {service.title}
                </a>
              </li>
            ))}
        </ul>
      </section>
    </div>
  );
}
const sample = [
  { id: 1, title: "مشاوره نمونه", time: "۱۰:۳۰", status: "در انتظار" },
  { id: 2, title: "مراقبت پوست نمونه", time: "۱۷:۰۰", status: "تأیید آزمایشی" },
];
export function Admin() {
  const [items, setItems] = useState(sample),
    [hours, setHours] = useState("۱۰ تا ۱۳ · ۱۶ تا ۲۱"),
    [enabled, setEnabled] = useState<string[]>(services.map((s) => s.id)),
    [reminder, setReminder] = useState(false),
    [active, setActive] = useState("نوبت‌ها"),
    [saved, setSaved] = useState(""),
    [title, setTitle] = useState("آمادگی برای مشاوره"),
    [note, setNote] = useState("مرور اطلاعات پیش از انتشار رسمی"),
    [read, setRead] = useState(false);
  const tabs = ["نوبت‌ها", "خدمات", "محتوا و پیام‌ها"];
  return (
    <>
      <div className="chips">
        {tabs.map((t) => (
          <button
            key={t}
            aria-pressed={active === t}
            onClick={() => {
              setActive(t);
              setSaved("");
            }}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="tool-columns spaced">
        <section className="panel">
          <h2>{active}</h2>
          {active === "نوبت‌ها" ? (
            items.map((item) => (
              <div className="admin-row" key={item.id}>
                <h3>{item.title}</h3>
                <label>
                  جابه‌جایی ساعت
                  <select
                    aria-label={"جابه‌جایی " + item.title}
                    value={item.time}
                    onChange={(e) =>
                      setItems(
                        items.map((x) =>
                          x.id === item.id ? { ...x, time: e.target.value } : x,
                        ),
                      )
                    }
                  >
                    {["۱۰:۳۰", "۱۱:۳۰", "۱۷:۰۰", "۱۸:۰۰"].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
                <label>
                  وضعیت
                  <select
                    aria-label={"وضعیت " + item.title}
                    value={item.status}
                    onChange={(e) =>
                      setItems(
                        items.map((x) =>
                          x.id === item.id
                            ? { ...x, status: e.target.value }
                            : x,
                        ),
                      )
                    }
                  >
                    {["در انتظار", "تأیید آزمایشی", "لغو آزمایشی"].map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </label>
              </div>
            ))
          ) : active === "خدمات" ? (
            <div className="choice-list">
              {services.map((s) => (
                <label key={s.id}>
                  <input
                    type="checkbox"
                    checked={enabled.includes(s.id)}
                    onChange={() =>
                      setEnabled(
                        enabled.includes(s.id)
                          ? enabled.filter((id) => id !== s.id)
                          : [...enabled, s.id],
                      )
                    }
                  />
                  {s.title}
                </label>
              ))}
            </div>
          ) : (
            <>
              <label>
                عنوان مقالهٔ نمونه
                <input
                  maxLength={70}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </label>
              <label>
                یادداشت محتوایی نمونه
                <textarea
                  maxLength={180}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                />
              </label>
              <div className="spaced">
                <h3>{title || "پیش‌نمایش مقاله نمونه"}</h3>
                <p>{note}</p>
              </div>
              <p>پیام نمونه: مسیر ورود از کوچه مزجی را واضح‌تر کنید.</p>
              <button
                className="button outline"
                aria-pressed={read}
                onClick={() => setRead(!read)}
              >
                {read ? "نشان‌کردن به‌عنوان خوانده‌نشده" : "علامت خوانده‌شده"}
              </button>
            </>
          )}
        </section>
        <aside className="panel accent">
          <h2>تنظیمات آزمایشی</h2>
          <label>
            ساعت کاری نمونه
            <input
              maxLength={60}
              value={hours}
              onChange={(e) => setHours(e.target.value)}
            />
          </label>
          <label className="check">
            <input
              type="checkbox"
              checked={reminder}
              onChange={(e) => setReminder(e.target.checked)}
            />
            نمایش یادآوری نمونه
          </label>
          <p>
            {items.length.toLocaleString("fa-IR")} نوبت نمونه ·{" "}
            {enabled.length.toLocaleString("fa-IR")} موضوع فعال
          </p>
          <button
            className="button primary"
            onClick={() =>
              setSaved(
                hours.trim()
                  ? "تغییرات همین صفحه اعمال شدند."
                  : "ساعت کاری نمونه را وارد کنید.",
              )
            }
          >
            اعمال تغییرات نمایشی
          </button>
          {reminder && (
            <p>یادآوری نمونه: مرور نوبت‌های آزمایشی پیش از شروع ساعت کاری.</p>
          )}
          <p role="status">{saved}</p>
        </aside>
      </div>
    </>
  );
}
