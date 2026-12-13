import { test, expect } from "@playwright/test";

test("static home keeps React and WebGL bootstrap off the initial load", async ({
  page,
}) => {
  const scriptRequests: string[] = [];
  page.on("request", (r) => {
    if (r.resourceType() === "script")
      scriptRequests.push(new URL(r.url()).pathname);
  });
  await page.goto("./", { waitUntil: "networkidle" });
  await expect(page.locator("h1")).toBeVisible();
  expect(scriptRequests).toEqual([expect.stringMatching(/\/home\.js$/)]);
  await expect
    .poll(() =>
      page
        .locator(".hero-photo")
        .evaluate(
          (img: HTMLImageElement) =>
            img instanceof HTMLImageElement &&
            img.complete &&
            img.naturalWidth > 0,
        ),
    )
    .toBe(true);
});

test("demo inputs stay on device during concern selection and booking", async ({
  page,
}) => {
  const writes: string[] = [];
  let active = false;
  page.on("request", (r) => {
    if (active && /^https?:/.test(r.url()))
      writes.push(r.method() + " " + r.url());
  });
  await page.goto("./concerns/", { waitUntil: "networkidle" });
  active = true;
  await page.getByRole("button", { name: "خشکی پوست" }).click();
  await page.getByRole("button", { name: "مرور سؤال‌ها" }).click();
  await expect(
    page.getByText("چه عواملی روی خشکی پوست اثر دارند؟"),
  ).toBeVisible();
  expect(
    await page.evaluate(() => [localStorage.length, sessionStorage.length]),
  ).toEqual([0, 0]);
  active = false;
  await page.goto("./booking/", { waitUntil: "networkidle" });
  active = true;
  await page.getByLabel("موضوع جلسه").selectOption("مراقبت پوست");
  await page.locator(".day-grid button:enabled").first().click();
  await page.locator(".chips button").first().click();
  await page.getByRole("button", { name: "مرور پیش‌نویس" }).click();
  await page.getByRole("button", { name: "تأیید پیش‌نویس" }).click();
  await expect(page.getByRole("status")).toContainText(
    "پیش‌نویس آزمایشی آماده است",
  );
  expect(writes).toEqual([]);
  const data = await page.evaluate(() =>
    JSON.parse(sessionStorage.getItem("mobina-demo-slot") || "null"),
  );
  expect(Object.keys(data).sort()).toEqual(["day", "time"]);
  expect(JSON.stringify(data)).not.toContain("مراقبت پوست");
});
test("comparison, preparation checklist and patient favorites are interactive", async ({
  page,
}) => {
  await page.goto("./compare/");
  await page.getByLabel("موضوع اول").selectOption("filler");
  await expect(page.getByRole("heading", { name: "فیلر لب" })).toBeVisible();
  await page.goto("./checklist/");
  await page.getByRole("checkbox").first().check();
  await expect(page.getByRole("status")).toContainText("۱ از ۴");
  await page.goto("./patient/");
  await page.getByRole("button", { name: "مراقبت پوست", exact: true }).click();
  await expect(
    page.getByRole("link", { name: "مراقبت پوست", exact: true }),
  ).toBeVisible();
  await page.getByRole("button", { name: "مراقبت پوست", exact: true }).click();
  await expect(
    page.getByRole("link", { name: "مراقبت پوست", exact: true }),
  ).toHaveCount(0);
});

test("gallery first row loads and modal expands without losing controls", async ({
  page,
}) => {
  await page.goto("./gallery/", { waitUntil: "load" });
  const photos = page.locator(".gallery-item img");
  await expect
    .poll(() =>
      photos.evaluateAll((images) =>
        images
          .slice(0, 4)
          .every(
            (img) =>
              img instanceof HTMLImageElement &&
              img.complete &&
              img.naturalWidth > 0,
          ),
      ),
    )
    .toBe(true);
  await page.locator(".gallery-item").first().click();
  const dialog = page.getByRole("dialog", { name: "نمای تصویر آموزشی" });
  await dialog.getByRole("button", { name: "نمای تمام‌صفحه" }).click();
  await expect(dialog).toHaveClass("gallery-expanded");
  expect(
    await dialog.evaluate((el) =>
      Math.abs(el.getBoundingClientRect().width - innerWidth),
    ),
  ).toBeLessThan(2);
  await dialog.getByRole("button", { name: "بستن" }).click();
  await expect(dialog).toHaveCount(0);
});
