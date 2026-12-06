export const WEEKDAYS_FULL = [
  "Poniedziałek",
  "Wtorek",
  "Środa",
  "Czwartek",
  "Piątek",
  "Sobota",
  "Niedziela",
];

export const WEEKDAYS_SHORT = ["Pon", "Wt", "Śr", "Cz", "Pt", "Sb", "Nd"];

export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(" ");
}

export function pad(n: number): string {
  return String(n).padStart(2, "0");
}

/** Data lokalna w formacie YYYY-MM-DD */
export function isoDate(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function parseISODate(value: string): Date {
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y || 1970, (m || 1) - 1, d || 1);
}

export function addDays(d: Date, n: number): Date {
  const result = new Date(d);
  result.setDate(result.getDate() + n);
  return result;
}

/** Liczba dni od dzisiaj do wskazanej daty (ujemna, gdy data minęła) */
export function daysUntil(iso: string, now: Date = new Date()): number {
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const target = parseISODate(iso);
  return Math.round((target.getTime() - start.getTime()) / 86400000);
}

export function dayOfYear(d: Date): number {
  const start = new Date(d.getFullYear(), 0, 0);
  return Math.floor((d.getTime() - start.getTime()) / 86400000);
}

export function formatDate(iso: string): string {
  return parseISODate(iso).toLocaleDateString("pl-PL", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatLongToday(d: Date): string {
  return d.toLocaleDateString("pl-PL", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

/** Indeks dnia tygodnia, gdzie 0 = poniedziałek */
export function weekdayIndex(d: Date): number {
  return (d.getDay() + 6) % 7;
}

export function timeToMinutes(value: string): number {
  const [h, m] = value.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}

export function nowMinutes(d: Date = new Date()): number {
  return d.getHours() * 60 + d.getMinutes();
}

/** Liczy passę: dni z rzędu z wpisem, zaczynając od dzisiaj (lub wczoraj, jeśli dziś jeszcze brak wpisu) */
export function computeStreak(entries: Array<{ date: string }>, now: Date = new Date()): number {
  const dates = new Set(entries.map((e) => e.date));
  let cursor = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  if (!dates.has(isoDate(cursor))) {
    cursor = addDays(cursor, -1);
  }
  let count = 0;
  while (dates.has(isoDate(cursor))) {
    count += 1;
    cursor = addDays(cursor, -1);
  }
  return count;
}

export function uid(prefix = "id"): string {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

export function daysLabel(n: number): string {
  return Math.abs(n) === 1 ? "dzień" : "dni";
}
