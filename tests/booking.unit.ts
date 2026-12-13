import { expect, it } from "vitest";
import { days, validDraft } from "../lib/booking";
import { normalize } from "../lib/content";
it("blocks Friday and past Tehran slots", () => {
  const now = new Date("2026-12-10T09:30:00Z");
  const calendar = days(now);
  expect(calendar[0].slots[0]).toBe("۱۶:۰۰");
  expect(calendar[1].slots).toEqual([]);
  expect(validDraft(calendar[1].id, "۱۰:۰۰", now)).toBe(false);
  expect(validDraft(calendar[0].id, "۱۲:۰۰", now)).toBe(false);
  expect(validDraft(calendar[0].id, "۱۶:۰۰", now)).toBe(true);
});
it("handles year rollover and rejects unlisted dates", () => {
  const now = new Date("2026-12-31T21:00:00Z");
  expect(days(now)[0].id).toBe("2027-01-01");
  expect(validDraft("۱۴۰۵/۱۳/۹۹", "۱۰:۰۰", now)).toBe(false);
});
it("normalizes Arabic glyphs for Persian search", () =>
  expect(normalize("  پوست  چرب و كك ")).toBe("پوست چرب و کک"));
