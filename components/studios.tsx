"use client";
import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { faq, img, normalize, services, url } from "../lib/content";

const Panorama = dynamic(() => import("./panorama"), {
  ssr: false,
  loading: () => <p>در حال آماده‌سازی پانوراما…</p>,
});
const FaceScene = dynamic(() => import("./face-scene"), {
  ssr: false,
  loading: () => <p>در حال آماده‌سازی نمای سه‌بعدی…</p>,
});
export const faceZones = [
  "پیشانی",
  "اطراف چشم",
  "گونه",
  "بینی",
  "لب",
  "چانه",
  "خط فک",
  "گردن",
];
const faceNotes = [
  "خطوط و بافت پیشانی را در گفت‌وگو مطرح کنید.",
  "برای گفت‌وگو درباره پوست نازک اطراف چشم از پزشک بپرسید.",
  "حجم، رنگ و بافت گونه موضوعاتی مستقل‌اند.",
  "فرم بینی و کیفیت پوست دو موضوع جداگانه برای ارزیابی‌اند.",
  "در مشاوره، تقارن، حجم و محدودیت هر گزینه را مرور کنید.",
  "زاویه نگاه بر برداشت از فرم چانه اثر می‌گذارد.",
  "نمای روبه‌رو و نیم‌رخ برداشت متفاوتی از خط فک ایجاد می‌کنند.",
  "بافت و خطوط گردن در ارزیابی جداگانه بررسی می‌شوند.",
];
const related = [
  "rejuvenation",
  "skin",
  "spots",
  "skin",
  "filler",
  "rejuvenation",
  "hifu",
  "hifu",
];
const markers = [
  [160, 87],
  [114, 135],
  [112, 180],
  [160, 160],
  [160, 201],
  [160, 226],
  [202, 217],
  [160, 276],
];
export function Atlas() {
  const [active, setActive] = useState(0),
    [mode, setMode] = useState(false),
    [error, setError] = useState(""),
    [view, setView] = useState("front"),
    [reset, setReset] = useState(0);
  function enable() {
    const gl = document.createElement("canvas").getContext("webgl2");
    if (gl) {
      gl.getExtension("WEBGL_lose_context")?.loseContext();
      setMode(true);
      setError("");
    } else setError("WebGL در این دستگاه در دسترس نیست. نقشهٔ دوبعدی فعال است.");
  }
  return (
    <div className="tool-columns">
      <div className="panel atlas-panel">
        <div className="atlas-stage">
          {mode ? (
            <FaceScene
              active={active}
              onSelect={setActive}
              view={view}
              reset={reset}
              onError={() => {
                setMode(false);
                setError("رندر سه‌بعدی در دسترس نیست. نقشهٔ دوبعدی فعال است.");
              }}
            />
          ) : (
            <svg
              viewBox="0 0 320 320"
              role="group"
              aria-label="نقشهٔ دوبعدی صورت"
            >
              <defs>
                <linearGradient id="face-shade" x2="1" y2="1">
                  <stop stopColor="#f5d6bd" />
                  <stop offset="1" stopColor="#c79478" />
                </linearGradient>
              </defs>
              <path
                d="M127 219Q130 261 107 291Q160 315 213 291Q190 261 193 219"
                fill="url(#face-shade)"
                stroke="#795747"
              />
              <path
                d="M93 133q-24-15-17 18t24 20m127-38q24-15 17 18t-24 20"
                fill="#d2a189"
                stroke="#795747"
              />
              <path
                d="M93 126C82 31 237 26 229 125q0 70-35 104q-32 31-66 1Q94 202 93 126Z"
                fill="url(#face-shade)"
                stroke="#795747"
              />
              <path
                d="M102 126q15-13 39-2m39 0q25-10 40 2m-115 12q14 10 31 1m47 0q15 9 31-1m-56-9q-13 33 0 38q6 3 12-1m-31 34q21-13 42 0q-20 12-42 0Z"
                fill="none"
                stroke="#795747"
                strokeWidth="2"
              />
              {markers.map(([x, y], i) => (
                <g
                  key={i}
                  role="button"
                  aria-label={faceZones[i]}
                  tabIndex={0}
                  aria-pressed={i === active}
                  onClick={() => setActive(i)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActive(i);
                    }
                  }}
                >
                  <circle
                    cx={x}
                    cy={y}
                    r={i === active ? 12 : 8}
                    fill={i === active ? "#007078" : "#fff7e8"}
                    stroke="#007078"
                    strokeWidth="2"
                  />
                </g>
              ))}
            </svg>
          )}
        </div>
        <div className="buttons spaced">
          {mode ? (
            <button className="button outline" onClick={() => setMode(false)}>
              نمای دوبعدی
            </button>
          ) : (
            <button className="button primary" onClick={enable}>
              فعال‌سازی سه‌بعدی
            </button>
          )}
          {mode && (
            <>
              <button
                className="button outline"
                onClick={() => setView(view === "front" ? "side" : "front")}
              >
                تغییر زاویه
              </button>
              <button
                className="button outline"
                onClick={() => {
                  setView("front");
                  setReset(reset + 1);
                }}
              >
                بازنشانی نما
              </button>
            </>
          )}
        </div>
        <p role="status">{error}</p>
      </div>
      <div className="panel accent">
        <h2>انتخاب ناحیه</h2>
        <div className="chips">
          {faceZones.map((z, i) => (
            <button
              key={z}
              aria-pressed={i === active}
              onClick={() => setActive(i)}
            >
              {z}
            </button>
          ))}
        </div>
        <div className="spaced" aria-live="polite">
          <h3>{faceZones[active]}</h3>
          <p>{faceNotes[active]}</p>
        </div>
        <p className="note">
          نمای مفهومی آموزشی · ارزیابی فردی در جلسهٔ پزشک انجام می‌شود.
        </p>
        <div className="buttons">
          <a
            className="button outline"
            href={url("/service/" + related[active] + "/")}
          >
            موضوع و محدودیت‌ها
          </a>
          <a className="button primary" href={url("/booking/")}>
            درخواست مشاوره
          </a>
        </div>
      </div>
    </div>
  );
}
const concerns = [
  "خشکی پوست",
  "چربی پوست",
  "لک",
  "جوش",
  "حساسیت",
  "چین‌وچروک",
  "ریزش مو",
  "دغدغه‌های زیبایی",
];
const questions = [
  "چه عواملی روی خشکی پوست اثر دارند؟",
  "چطور درباره چربی پوست و انتخاب محصول تصمیم بگیریم؟",
  "چه تغییراتی در لک باید بررسی شوند؟",
  "سابقه و الگوی جوش را چگونه توضیح بدهم؟",
  "چه محرک‌هایی در جلسه باید مطرح شوند؟",
  "درباره محدودیت روش‌های جوان‌سازی چه بپرسم؟",
  "چه اطلاعاتی درباره شروع و الگوی ریزش اهمیت دارد؟",
  "برای بیان انتظار و بررسی گزینه‌ها چه پرسش‌هایی مطرح کنم؟",
];
export function Concerns() {
  const [selected, setSelected] = useState<string[]>([]),
    [done, setDone] = useState(false);
  return (
    <div className="tool-columns">
      <div className="panel">
        <h2>موضوعات جلسه</h2>
        <p>انتخاب‌ها فقط در همین صفحه نگه داشته می‌شوند.</p>
        <div className="chips">
          {concerns.map((c) => (
            <button
              key={c}
              aria-pressed={selected.includes(c)}
              onClick={() => {
                setDone(false);
                setSelected(
                  selected.includes(c)
                    ? selected.filter((x) => x !== c)
                    : [...selected, c],
                );
              }}
            >
              {c}
            </button>
          ))}
        </div>
        <button
          className="button primary spaced"
          disabled={!selected.length}
          onClick={() => setDone(true)}
        >
          مرور سؤال‌ها
        </button>
      </div>
      <div className="panel accent">
        <h2>پرسش‌های پیشنهادی</h2>
        {done ? (
          <ul>
            {selected.map((c) => (
              <li key={c}>{questions[concerns.indexOf(c)]}</li>
            ))}
          </ul>
        ) : (
          <p>با انتخاب موضوع، فهرست پرسش‌های جلسه را آماده کنید.</p>
        )}
        <a className="button outline" href={url("/booking/")}>
          آمادگی برای مراجعه
        </a>
      </div>
    </div>
  );
}
const laserZones = ["صورت", "زیر بغل", "بازو", "سینه", "شکم", "ساق پا"];
export function Laser() {
  const [selected, setSelected] = useState<string[]>([]),
    [summary, setSummary] = useState(false);
  const toggle = (s: string) => {
    setSelected(
      selected.includes(s) ? selected.filter((x) => x !== s) : [...selected, s],
    );
    setSummary(false);
  };
  return (
    <div className="tool-columns">
      <div className="panel atlas-panel">
        <svg
          viewBox="0 0 280 350"
          className="body-map"
          role="group"
          aria-label="نقشهٔ شماتیک بدن"
        >
          <path
            d="M127 67v18l-37 12-22 82 20 6 22-62-4 86 8 117h20l6-93 6 93h20l8-117-4-86 22 62 20-6-22-82-37-12V67"
            fill="#d7ddcb"
            stroke="#759081"
            strokeWidth="2"
          />
          <ellipse
            cx="140"
            cy="48"
            rx="25"
            ry="33"
            fill="#d7ddcb"
            stroke="#759081"
            strokeWidth="2"
          />
          {[
            [140, 46],
            [171, 113],
            [187, 148],
            [140, 116],
            [140, 158],
            [157, 286],
          ].map(([x, y], i) => (
            <g
              key={i}
              role="button"
              tabIndex={0}
              aria-label={laserZones[i] + " روی نقشه"}
              aria-pressed={selected.includes(laserZones[i])}
              onClick={() => toggle(laserZones[i])}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  toggle(laserZones[i]);
                }
              }}
            >
              <circle
                cx={x}
                cy={y}
                r="11"
                fill={selected.includes(laserZones[i]) ? "#007078" : "#fffff7"}
                stroke="#007078"
                strokeWidth="2"
              />
            </g>
          ))}
        </svg>
      </div>
      <div className="panel accent">
        <h2>نواحی مورد نظر</h2>
        <div className="chips">
          {laserZones.map((x) => (
            <button
              key={x}
              aria-pressed={selected.includes(x)}
              onClick={() => toggle(x)}
            >
              {x}
            </button>
          ))}
        </div>
        <p>
          برای هر ناحیه درباره رنگ پوست و مو، محدودیت روش و راه پیگیری عوارض با
          پزشک گفت‌وگو کنید.
        </p>
        <div className="buttons">
          <button
            className="button primary"
            disabled={!selected.length}
            onClick={() => setSummary(true)}
          >
            پیش‌نویس استعلام
          </button>
          <a className="button outline" href={url("/service/laser/")}>
            اطلاعات آموزشی
          </a>
        </div>
        {summary && (
          <div className="spaced" role="status">
            <h3>خلاصهٔ استعلام آزمایشی</h3>
            <p>
              {selected.join("، ")}. هزینه و امکان انجام پس از بررسی مطب مشخص
              می‌شود.
            </p>
            <a className="text-link" href={url("/booking/")}>
              مرور زمان‌های نمونه
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
export function SearchStudio() {
  const [query, setQuery] = useState("");
  const q = normalize(query);
  const matches = services.filter((s) =>
    normalize(s.title + " " + s.summary).includes(q),
  );
  const answers = faq.filter((f) => normalize(f.join(" ")).includes(q));
  return (
    <div className="panel">
      <label>
        جستجوی خدمات و پرسش‌ها
        <input
          type="search"
          maxLength={100}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="مثلاً لیزر یا نوبت"
        />
      </label>
      <div className="tool-columns spaced">
        <section>
          <h2>خدمات آموزشی</h2>
          {matches.map((s) => (
            <p key={s.id}>
              <a className="text-link" href={url("/service/" + s.id + "/")}>
                {s.title}
              </a>
            </p>
          ))}
          {!matches.length && <p>خدمتی پیدا نشد.</p>}
        </section>
        <section>
          <h2>پرسش‌های متداول</h2>
          {answers.map(([question, answer]) => (
            <details key={question}>
              <summary>{question}</summary>
              <p>{answer}</p>
            </details>
          ))}
          {!answers.length && <p>پرسشی پیدا نشد.</p>}
        </section>
      </div>
    </div>
  );
}
export function Compare() {
  const [a, setA] = useState("laser"),
    [b, setB] = useState("skin");
  return (
    <div className="tool-columns">
      {(
        [
          [a, setA, "موضوع اول"],
          [b, setB, "موضوع دوم"],
        ] as const
      ).map(([id, set, label]) => {
        const s = services.find((x) => x.id === id)!;
        return (
          <section className="panel" key={label}>
            <label>
              {label}
              <select
                aria-label={label}
                value={id}
                onChange={(e) => set(e.target.value)}
              >
                {services.map((x) => (
                  <option key={x.id} value={x.id}>
                    {x.title}
                  </option>
                ))}
              </select>
            </label>
            <h2 className="spaced">{s.title}</h2>
            <p>{s.summary}</p>
            <p>
              <strong>محدودیت و ریسک</strong> {s.risk}
            </p>
            <a className="text-link" href={url("/service/" + id + "/")}>
              مطالعه راهنما
            </a>
          </section>
        );
      })}
    </div>
  );
}
const list = [
  "هماهنگی ساعت و نشانی مطب",
  "آماده‌کردن سؤال‌های جلسه",
  "مرور محصولات و اقدامات قبلی برای گفت‌وگوی حضوری",
  "پرسیدن روش پیگیری پس از مراجعه",
];
export function Checklist() {
  const [checked, setChecked] = useState<string[]>([]);
  return (
    <div className="panel">
      <div className="choice-list">
        {list.map((s) => (
          <label key={s}>
            <input
              type="checkbox"
              checked={checked.includes(s)}
              onChange={() =>
                setChecked(
                  checked.includes(s)
                    ? checked.filter((x) => x !== s)
                    : [...checked, s],
                )
              }
            />
            {s}
          </label>
        ))}
      </div>
      <p role="status">
        {checked.length.toLocaleString("fa-IR")} از{" "}
        {list.length.toLocaleString("fa-IR")} مورد
      </p>
      <a className="button primary" href={url("/contact/")}>
        مشاهدهٔ نشانی مطب
      </a>
    </div>
  );
}
const rooms = ["پذیرش", "اتاق انتظار", "اتاق مشاوره", "فضای خدمات زیبایی"];
export function Tour() {
  const [room, setRoom] = useState(0),
    [angle, setAngle] = useState(50),
    [error, setError] = useState(""),
    [sphere, setSphere] = useState(false);
  const panel = useRef<HTMLDivElement>(null),
    drag = useRef<number | null>(null);
  return (
    <>
      <div
        className="panorama"
        ref={panel}
        onPointerDown={(e) => {
          if (sphere) return;
          drag.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (drag.current !== null) {
            const dx = e.clientX - drag.current;
            drag.current = e.clientX;
            setAngle((a) => Math.max(0, Math.min(100, a - dx * 0.22)));
          }
        }}
        onPointerUp={() => {
          drag.current = null;
        }}
        onPointerCancel={() => {
          drag.current = null;
        }}
      >
        {sphere ? (
          <Panorama
            room={room}
            angle={angle}
            fallback={() => {
              setSphere(false);
              setError("پیش‌نمایش تصویری فعال شد.");
            }}
          />
        ) : (
          <img
            src={img("room-" + room)}
            style={{
              transform: "translateX(" + (50 - angle) * 0.18 + "%) scale(1.2)",
            }}
            alt={"تصویر مفهومی " + rooms[room]}
          />
        )}
        <span className="panorama-label">
          تصویر مفهومی؛ فضای واقعی مطب نیست
        </span>
      </div>
      <div className="panel">
        <div className="chips">
          {rooms.map((r, i) => (
            <button
              key={r}
              aria-pressed={room === i}
              onClick={() => {
                setRoom(i);
                setAngle(50);
              }}
            >
              {r}
            </button>
          ))}
        </div>
        <label>
          زاویهٔ افقی
          <input
            type="range"
            min="0"
            max="100"
            value={angle}
            onChange={(e) => setAngle(Number(e.target.value))}
          />
        </label>
        <div className="buttons">
          {
            <button
              className="button primary"
              onClick={() => {
                if (sphere) {
                  setSphere(false);
                  return;
                }
                const gl = document
                  .createElement("canvas")
                  .getContext("webgl2");
                if (gl) {
                  gl.getExtension("WEBGL_lose_context")?.loseContext();
                  setError("");
                  setSphere(true);
                } else
                  setError(
                    "نمای ۳۶۰ در دسترس نیست؛ پیش‌نمایش تصویری فعال است.",
                  );
              }}
            >
              {sphere ? "نمای تصویری" : "نمای ۳۶۰ درجه"}
            </button>
          }
          <button
            className="button outline"
            onClick={() => {
              setRoom((room + 1) % rooms.length);
              setAngle(50);
            }}
          >
            فضای بعدی
          </button>
          <button
            className="button outline"
            onClick={() => {
              const el = panel.current;
              if (!el?.requestFullscreen) {
                setError("تمام‌صفحه در این مرورگر در دسترس نیست.");
                return;
              }
              void el
                .requestFullscreen()
                .catch(() => setError("تمام‌صفحه در دسترس نیست."));
            }}
          >
            تمام‌صفحه
          </button>
        </div>
        <p role="status">{error}</p>
      </div>
    </>
  );
}
const groups = ["بافت طبیعی پوست", "محصولات مراقبتی", "فضا و تجهیزات مفهومی"];
export function Gallery() {
  const [group, setGroup] = useState(0),
    [active, setActive] = useState(0),
    [zoom, setZoom] = useState(false),
    [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <>
      <div className="chips">
        {groups.map((g, i) => (
          <button
            key={g}
            aria-pressed={group === i}
            onClick={() => setGroup(i)}
          >
            {g}
          </button>
        ))}
      </div>
      <div className="service-grid spaced">
        {Array.from({ length: 16 }, (_, i) => group * 16 + i).map((i) => (
          <button
            className="gallery-item"
            key={i}
            onClick={() => {
              setActive(i);
              setZoom(false);
              setExpanded(false);
              dialog.current?.showModal();
            }}
            aria-label={"مشاهدهٔ تصویر " + (i + 1).toLocaleString("fa-IR")}
          >
            <img
              src={img("tile-" + i)}
              loading={i % 16 < 4 ? "eager" : "lazy"}
              alt={groups[group]}
            />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        aria-label="نمای تصویر آموزشی"
        className={expanded ? "gallery-expanded" : undefined}
      >
        <button
          className="close icon-btn"
          aria-label="بستن"
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        <div className="lightbox">
          <img
            style={{ transform: zoom ? "scale(1.7)" : undefined }}
            src={img("tile-" + active)}
            alt="تصویر مفهومی آموزشی"
          />
        </div>
        <p>تصویر مفهومی آموزشی · بدون نمایش نتیجهٔ درمان</p>
        <button
          className="button outline"
          aria-pressed={zoom}
          onClick={() => setZoom(!zoom)}
        >
          بزرگ‌نمایی
        </button>
        <button
          className="button outline"
          aria-pressed={expanded}
          onClick={() => setExpanded(!expanded)}
        >
          نمای تمام‌صفحه
        </button>
      </dialog>
    </>
  );
}
