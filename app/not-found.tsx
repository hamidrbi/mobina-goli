import { url } from "../lib/content";
export default function Missing() {
  return (
    <div className="wrap interior">
      <h1>این صفحه پیدا نشد</h1>
      <p>برای ادامه به صفحهٔ اصلی برگردید.</p>
      <a className="button primary spaced" href={url("/")}>
        صفحهٔ اصلی
      </a>
    </div>
  );
}
