import sharp from "sharp";
import AxeBuilder from "@axe-core/playwright";
import { test, expect, type Page } from "@playwright/test";
import { mkdir } from "node:fs/promises";
test.beforeAll(() =>
  mkdir(process.env.QA_SCREENSHOTS || "qa/screenshots", { recursive: true }),
);
const shot = async (page: Page, name: string, fullPage = true) => {
  await page.evaluate(async () => {
    await document.fonts.ready;
    window.scrollTo({ top: 0, behavior: "instant" });
  });
  await page.screenshot({
    path:
      (process.env.QA_SCREENSHOTS || "qa/screenshots") + "/" + name + ".png",
    fullPage,
  });
};
async function book(page: Page) {
  await expect(
    page.getByRole("button", { name: "مرور پیش‌نویس" }),
  ).toBeDisabled();
  await page.locator(".day-grid button:enabled").first().click();
  await page.locator(".chips button").first().click();
  await page.getByRole("button", { name: "مرور پیش‌نویس" }).click();
  await page.getByRole("button", { name: "تأیید پیش‌نویس" }).click();
  await expect(page.getByRole("status")).toContainText(
    "پیش‌نویس آزمایشی آماده است",
  );
}
test("new visitor: home, biography, service, contact and draft", async ({
  page,
}, i) => {
  test.skip(i.project.name !== "desktop");
  await page.goto("./");
  await shot(page, "home-desktop");
  await page.getByRole("link", { name: "دربارهٔ مطب", exact: true }).click();
  await expect(page.locator("h1")).toContainText("دکتر مبینا گلی");
  await page
    .locator(".header")
    .getByRole("link", { name: "خدمات", exact: true })
    .click();
  await expect(page.locator(".service")).toHaveCount(8);
  await shot(page, "services");
  await page
    .locator(".header")
    .getByRole("link", { name: "تماس", exact: true })
    .click();
  await expect(page.getByText("نشانی اعلام‌شده")).toBeVisible();
  await page
    .locator(".header")
    .getByRole("link", { name: "درخواست نوبت" })
    .click();
  await book(page);
  await shot(page, "booking");
  await page.goto("./patient/");
  await expect(page.getByText(/زمان نمونه.+ساعت/)).toBeVisible();
  await page.getByRole("link", { name: "تغییر پیش‌نویس" }).click();
  await expect(page.locator(".day-grid [aria-pressed=true]")).toHaveCount(1);
});
test("laser visitor: chooses zones and reaches booking", async ({
  page,
}, i) => {
  test.skip(i.project.name !== "desktop");
  await page.goto("./service/laser/");
  await expect(page.getByText("محدودیت‌ها و عوارض احتمالی")).toBeVisible();
  await shot(page, "laser-service");
  await page.getByRole("link", { name: "استودیوی لیزر" }).click();
  await page.getByRole("button", { name: "بازو", exact: true }).click();
  await page.getByRole("button", { name: "ساق پا", exact: true }).click();
  await page.getByRole("button", { name: "پیش‌نویس استعلام" }).click();
  await expect(page.getByRole("status")).toContainText("بازو، ساق پا");
  await shot(page, "laser-studio");
  await page.getByRole("link", { name: "مرور زمان‌های نمونه" }).click();
  await expect(page.locator("h1")).toContainText("درخواست نوبت");
});
test("aesthetic visitor: 3D atlas, change region and view risks", async ({
  page,
}, i) => {
  test.skip(i.project.name !== "desktop");
  await page.goto("./atlas/");
  await page.getByRole("button", { name: "فعال‌سازی سه‌بعدی" }).click();
  await expect(page.locator("canvas")).toBeVisible({ timeout: 20000 });
  await page
    .locator(".chips")
    .getByRole("button", { name: "لب", exact: true })
    .click();
  await page.getByRole("button", { name: "تغییر زاویه" }).click();
  await page.getByRole("button", { name: "بازنشانی نما" }).click();
  const canvas = await page.locator("canvas").boundingBox();
  if (canvas) {
    await page.mouse.move(canvas.x + 100, canvas.y + 100);
    await page.mouse.down();
    await page.mouse.move(canvas.x + 135, canvas.y + 115, { steps: 5 });
    await page.mouse.up();
  }
  await shot(page, "atlas");
  await page.getByRole("link", { name: "موضوع و محدودیت‌ها" }).click();
  await expect(page.locator("h1")).toContainText("فیلر لب");
  await expect(page.getByText(/انسداد عروقی/)).toBeVisible();
  await page
    .locator("aside")
    .getByRole("link", { name: "درخواست نوبت" })
    .click();
  await expect(page.locator("h1")).toContainText("درخواست نوبت");
});
test("concern visitor: anonymous educational questions", async ({
  page,
}, i) => {
  test.skip(i.project.name !== "desktop");
  const writes: string[] = [];
  page.on("request", (r) => {
    if (r.method() !== "GET") writes.push(r.url());
  });
  await page.goto("./concerns/");
  await page.getByRole("button", { name: "خشکی پوست" }).click();
  await page.getByRole("button", { name: "مرور سؤال‌ها" }).click();
  await expect(
    page.getByText("چه عواملی روی خشکی پوست اثر دارند؟"),
  ).toBeVisible();
  expect(
    await page.evaluate(() => [localStorage.length, sessionStorage.length]),
  ).toEqual([0, 0]);
  expect(writes).toEqual([]);
  await page.getByRole("link", { name: "آمادگی برای مراجعه" }).click();
  await expect(page.locator("h1")).toContainText("درخواست نوبت");
});
test("mobile iPhone WebKit: navigation, booking, face, tour and contact", async ({
  page,
}, i) => {
  test.skip(i.project.name !== "iphone-13");
  await page.goto("./");
  await shot(page, "home-iphone-13", false);
  await page.getByRole("button", { name: "باز کردن منو" }).tap();
  await expect(page.getByRole("dialog", { name: "منو" })).toBeVisible();
  await page.getByRole("button", { name: "بستن" }).tap();
  await page
    .getByRole("navigation", { name: "دسترسی سریع" })
    .getByRole("link", { name: "درخواست نوبت" })
    .tap();
  await book(page);
  await shot(page, "booking-mobile");
  await page.goto("./atlas/");
  await page
    .locator(".chips")
    .getByRole("button", { name: "بینی", exact: true })
    .tap();
  await expect(page.getByRole("heading", { name: "بینی" })).toBeVisible();
  await page.goto("./tour/");
  await page.getByRole("button", { name: "اتاق انتظار" }).tap();
  await expect(page.locator(".panorama img")).toHaveAttribute(
    "alt",
    "تصویر مفهومی اتاق انتظار",
  );
  await shot(page, "tour-mobile");
  await expect(page.locator(".mobile-dock a[href^='tel:']")).toBeVisible();
});
test("slow network and no WebGL fallback", async ({ page, context }, i) => {
  test.skip(i.project.name !== "desktop");
  const cdp = await context.newCDPSession(page);
  await cdp.send("Network.emulateNetworkConditions", {
    offline: false,
    latency: 150,
    downloadThroughput: 85000,
    uploadThroughput: 35000,
  });
  await cdp.send("Emulation.setCPUThrottlingRate", { rate: 4 });
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (
      this: HTMLCanvasElement,
      t: string,
      ...args: unknown[]
    ) {
      return t.startsWith("webgl")
        ? null
        : Reflect.apply(original, this, [t, ...args]);
    } as typeof original;
  });
  const start = Date.now();
  await page.goto("./", { waitUntil: "domcontentloaded" });
  await expect(page.locator("h1")).toBeVisible();
  console.log("Slow home heading ms", Date.now() - start);
  await page.goto("./atlas/");
  await page.getByRole("button", { name: "فعال‌سازی سه‌بعدی" }).click();
  await expect(page.getByRole("status")).toContainText("نقشهٔ دوبعدی فعال است.");
  await page.locator(".chips").getByRole("button", { name: "چانه" }).click();
  await expect(page.getByRole("heading", { name: "چانه" })).toBeVisible();
});
test("hurried visitor finds contact and booking", async ({ page }, i) => {
  test.skip(i.project.name !== "desktop");
  await page.goto("./");
  await expect(
    page.getByText("صبح ۱۰ تا ۱۳ · عصر ۱۶ تا ۲۱").first(),
  ).toBeVisible();
  await expect(page.locator(".contact-strip a[href^='tel:']")).toBeVisible();
  await page.getByRole("link", { name: "کشف خدمات" }).click();
  await expect(page.locator(".service").first()).toBeVisible();
  await page
    .locator(".header")
    .getByRole("link", { name: "درخواست نوبت" })
    .click();
  await book(page);
});
test("receptionist changes sample scheduling and service", async ({
  page,
}, i) => {
  test.skip(i.project.name !== "desktop");
  await page.goto("./admin/");
  await page.getByLabel("ساعت کاری نمونه").fill("۹ تا ۱۴");
  await page.getByLabel("جابه‌جایی مشاوره نمونه").selectOption("۱۱:۳۰");
  await page.getByLabel("وضعیت مشاوره نمونه").selectOption("لغو آزمایشی");
  await page.getByRole("button", { name: "اعمال تغییرات نمایشی" }).click();
  await expect(page.getByRole("status")).toContainText("تغییرات");
  await shot(page, "admin");
  await page.getByRole("button", { name: "خدمات", exact: true }).click();
  await page.getByLabel("مراقبت پوست", { exact: true }).uncheck();
  await expect(
    page.getByLabel("مراقبت پوست", { exact: true }),
  ).not.toBeChecked();
});
test("owner review: concept labels, responsive widths and gallery", async ({
  page,
}, i) => {
  test.skip(i.project.name !== "desktop");
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("./");
  for (const width of [320, 360, 375, 390, 414, 430, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width);
  }
  await page.goto("./tour/");
  await expect(
    page.getByText("تصویر مفهومی؛ فضای واقعی مطب نیست"),
  ).toBeVisible();
  await shot(page, "tour");
  await page.goto("./gallery/");
  await page
    .getByRole("button", { name: "مشاهدهٔ تصویر ۱", exact: true })
    .click();
  await page.getByRole("button", { name: "بزرگ‌نمایی" }).click();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.goto("./privacy/");
  await expect(
    page.getByText(/فرم‌ها فیلد هویتی و پزشکی ندارند/),
  ).toBeVisible();
  expect(errors).toEqual([]);
});
test("bug hunting: blocked session storage, search and direct history", async ({
  page,
}, i) => {
  test.skip(i.project.name !== "desktop");
  await page.addInitScript(() =>
    Object.defineProperty(window, "sessionStorage", {
      get() {
        throw Error("blocked");
      },
    }),
  );
  await page.goto("./booking/");
  await book(page);
  await expect(page.getByRole("status")).toContainText(
    "ذخیرهٔ نشست در دسترس نیست",
  );
  await page.getByRole("button", { name: "حذف پیش‌نویس" }).click();
  await expect(page.getByRole("status")).toContainText("پاک شد");
  await page.goto("./search/");
  await page.getByRole("searchbox").fill("  ليزر  ");
  await expect(
    page.getByRole("link", { name: "لیزر موهای زائد", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("link", { name: "لیزر موهای زائد", exact: true })
    .click();
  await page.reload();
  await page.goBack();
  await expect(page.locator("h1")).toContainText("جستجوی راهنما");
});
test("accessibility, panorama, and keyboard navigation", async ({
  page,
}, i) => {
  test.skip(i.project.name !== "desktop");
  await page.goto("./");
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(
    results.violations.map((v) => ({
      id: v.id,
      targets: v.nodes.map((n) => n.target),
    })),
  ).toEqual([]);
  await page.goto("./booking/");
  await expect(
    (
      await new AxeBuilder({ page })
        .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
        .analyze()
    ).violations.map((v) => v.id),
  ).toEqual([]);
  await page.goto("./atlas/");
  const marker = page
    .locator("svg")
    .getByRole("button", { name: "پیشانی", exact: true });
  await marker.focus();
  await page.keyboard.press("Enter");
  await expect(marker).toHaveAttribute("aria-pressed", "true");
  await page.goto("./tour/");
  const firstTexture = page.waitForResponse((r) =>
    r.url().endsWith("/panorama-0.webp"),
  );
  await page
    .getByRole("button", { name: "نمای ۳۶۰ درجه", exact: false })
    .click();
  await expect(page.locator("canvas")).toBeVisible();
  await page.locator("input[type=range]").fill("75");
  expect((await firstTexture).ok()).toBe(true);
  await expect
    .poll(async () => {
      const pixels = await sharp(await page.locator("canvas").screenshot())
        .extract({ left: 35, top: 35, width: 64, height: 64 })
        .stats();
      return pixels.channels.slice(0, 3).some((c) => c.stdev > 3);
    })
    .toBe(true);
  await shot(page, "tour-360");
  for (const [index, name] of [
    "اتاق انتظار",
    "اتاق مشاوره",
    "فضای خدمات زیبایی",
  ].entries()) {
    const response = page.waitForResponse((r) =>
      r.url().endsWith("/panorama-" + (index + 1) + ".webp"),
    );
    await page.getByRole("button", { name, exact: true }).click();
    expect((await response).ok()).toBe(true);
    await expect(page.locator("canvas")).toBeVisible();
  }
  await page.getByRole("button", { name: "نمای تصویری", exact: true }).click();
  await expect(page.locator(".panorama img")).toBeVisible();
});
