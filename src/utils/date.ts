const WEEKDAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

export const WEEKDAY_MIN = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const;

export const MONTH_SHORT = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
] as const;

export const MONTH_FULL = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
] as const;

/** Normalize a Date to local midnight so day comparisons avoid time-of-day drift. */
export function startOfLocalDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

/** Format a local Date as YYYY-MM-DD without UTC timezone shifting. */
export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Strictly parse a YYYY-MM-DD string into a local midnight Date, or null if invalid. */
export function parseISODate(iso: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso.trim());
  if (!match) return null;

  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const parsed = new Date(year, month, day);

  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month ||
    parsed.getDate() !== day
  ) {
    return null;
  }

  return parsed;
}

export function isSameDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export function isBeforeDay(a: Date, b: Date): boolean {
  if (a.getFullYear() !== b.getFullYear()) return a.getFullYear() < b.getFullYear();
  if (a.getMonth() !== b.getMonth()) return a.getMonth() < b.getMonth();
  return a.getDate() < b.getDate();
}

export function addDays(date: Date, delta: number): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + delta);
}

/** Build a fixed 6x7 (42-day) Sunday-first calendar grid for a given year and 0-indexed month. */
export function getCalendarGridDays(year: number, month: number): Date[] {
  const firstOfMonth = new Date(year, month, 1);
  const leadingDays = firstOfMonth.getDay();
  const gridStart = new Date(year, month, 1 - leadingDays);
  return Array.from({ length: 42 }, (_, idx) => addDays(gridStart, idx));
}

/** Format YYYY-MM-DD into a clear human-readable date like "Fri, 18 Dec 2026". */
export function formatAppointmentDate(iso: string): string {
  const date = parseISODate(iso);
  if (!date) return '';
  const weekday = WEEKDAY_SHORT[date.getDay()];
  const month = MONTH_SHORT[date.getMonth()];
  return `${weekday}, ${date.getDate()} ${month} ${date.getFullYear()}`;
}

/** Format a local Date for screen-reader aria-labels like "Friday, 18 December 2026". */
export function formatFullAriaDate(date: Date): string {
  return `${new Intl.DateTimeFormat('en-IN', { weekday: 'long' }).format(date)}, ${date.getDate()} ${MONTH_FULL[date.getMonth()]} ${date.getFullYear()}`;
}
