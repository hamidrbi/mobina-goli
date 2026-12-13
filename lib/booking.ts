export const slots = [
  "۱۰:۰۰",
  "۱۰:۳۰",
  "۱۱:۰۰",
  "۱۱:۳۰",
  "۱۲:۰۰",
  "۱۶:۰۰",
  "۱۷:۰۰",
  "۱۸:۰۰",
  "۱۹:۰۰",
  "۲۰:۰۰",
];
export const tehran = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Tehran",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});
const tehranClock = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Tehran",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
export function days(now: Date) {
  const today = tehran.format(now),
    clock = tehranClock.format(now);
  return Array.from({ length: 14 }, (_, i) => {
    const date = new Date(today + "T12:00:00Z");
    date.setUTCDate(date.getUTCDate() + i);
    const id = tehran.format(date);
    return {
      id,
      label: new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
        weekday: "long",
        month: "long",
        day: "numeric",
        timeZone: "Asia/Tehran",
      }).format(date),
      slots:
        date.getUTCDay() === 5
          ? []
          : slots.filter((s) => id !== today || ascii(s) > clock),
    };
  });
}
const ascii = (value: string) =>
  value.replace(/[۰-۹]/g, (c) => String(c.charCodeAt(0) - 1776));
export function validDraft(date: string, time: string, now: Date) {
  return days(now).some((d) => d.id === date && d.slots.includes(time));
}
