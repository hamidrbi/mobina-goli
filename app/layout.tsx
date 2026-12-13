import type { Metadata } from "next";
import "@fontsource-variable/vazirmatn";
import "@fontsource/cormorant-garamond/500.css";
import "./style.css";
import { Shell } from "../components/shell";
import { url } from "../lib/content";
export const metadata: Metadata = {
  metadataBase: new URL("https://hamidrbi.github.io"),
  title: {
    default: "دکتر مبینا گلی | پوست، مو و زیبایی در شاهرود",
    template: "%s | دکتر مبینا گلی",
  },
  description:
    "ویترین مفهومی دکتر مبینا گلی در شاهرود، راهنمای آموزشی و پیش‌نویس نوبت.",
  robots: { index: false, follow: false },
  openGraph: { images: [url("/images/hero.webp")] },
  icons: { icon: url("/mark.svg") },
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html dir="rtl" lang="fa">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "ویترین مفهومی دکتر مبینا گلی",
              url: "https://hamidrbi.github.io/mobina-goli/",
              inLanguage: "fa",
            }),
          }}
        />
        <Shell>{children}</Shell>
      </body>
    </html>
  );
}
