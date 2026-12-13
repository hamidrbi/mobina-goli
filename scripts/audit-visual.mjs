import { chromium, webkit, devices } from "playwright";
import { mkdir } from "node:fs/promises";
const site = new URL(
  process.env.QA_SITE || "https://hamidrbi.github.io/mobina-goli/",
);
const xml = await fetch(new URL("sitemap.xml", site)).then((r) => r.text());
const routes = [...xml.matchAll(/<loc>(.*?)<\/loc>/gs)].map(
  ([, u]) => new URL(u).pathname,
);
if (routes.length !== 45) throw Error("Unexpected route count");
await mkdir("qa/public-visual", { recursive: true });
const errors = [];
for (const [name, type, options, launch] of [
  [
    "desktop",
    chromium,
    { viewport: { width: 1440, height: 950 } },
    { executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe" },
  ],
  ["iphone-13", webkit, devices["iPhone 13"], {}],
]) {
  const browser = await type.launch(launch);
  try {
    const page = await browser.newPage({ ...options, reducedMotion: "reduce" });
    page.on("pageerror", (error) =>
      errors.push({
        name,
        path: new URL(page.url()).pathname,
        error: error.message,
      }),
    );
    for (const route of routes) {
      const response = await page.goto(new URL(route, site).href);
      await page.evaluate(async () => {
        await document.fonts.ready;
        await Promise.all(
          [...document.images]
            .filter((i) => i.offsetWidth)
            .map(async (i) => {
              i.loading = "eager";
              await i.decode().catch(() => {});
            }),
        );
      });
      const flags = await page.evaluate(() => {
        const errors = [];
        const heroButtons = [
          ...document.querySelectorAll(".hero-copy .buttons > .button"),
        ].map((el) => el.getBoundingClientRect());
        if (
          heroButtons.length === 2 &&
          (Math.abs(heroButtons[0].width - heroButtons[1].width) > 1 ||
            Math.abs(heroButtons[0].height - heroButtons[1].height) > 1)
        )
          errors.push("unequal hero buttons");
        if (document.documentElement.scrollWidth > window.innerWidth + 1)
          errors.push("horizontal overflow");
        const cards = [
          ...document.querySelectorAll(
            ".service-grid .service, .service-grid .gallery-item, .journal-grid > *, .studio-grid > *",
          ),
        ];
        const rows = new Map();
        for (const card of cards) {
          const r = card.getBoundingClientRect();
          const key = card.parentElement.className + ":" + Math.round(r.top);
          const old = rows.get(key) || [];
          old.push(r.height);
          rows.set(key, old);
        }
        if ([...rows.values()].some((a) => Math.max(...a) - Math.min(...a) > 1))
          errors.push("unequal card heights");
        return errors;
      });
      if (!response?.ok()) flags.push("HTTP " + response?.status());
      if (flags.length) errors.push({ name, route, flags });
      await page.screenshot({
        path:
          "qa/public-visual/" +
          name +
          "-" +
          (route.split("/").filter(Boolean).slice(1).join("-") || "home") +
          ".png",
        fullPage: true,
      });
    }
  } finally {
    await browser.close();
  }
}
console.log(
  JSON.stringify(
    {
      routes: routes.length,
      viewports: 2,
      screenshots: routes.length * 2,
      errors,
    },
    null,
    2,
  ),
);
process.exitCode = errors.length ? 1 : 0;
