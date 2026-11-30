const KST_TIME_ZONE = 'Asia/Seoul';

function getKstDateParts(date: Date = new Date()): { year: number; month: number; day: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: KST_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);

  const year = Number(parts.find((p) => p.type === 'year')?.value);
  const month = Number(parts.find((p) => p.type === 'month')?.value);
  const day = Number(parts.find((p) => p.type === 'day')?.value);
  return { year, month, day };
}

export function getTodayIsoDate(): string {
  const { year, month, day } = getKstDateParts(new Date());
  return toIsoDate(year, month - 1, day);
}

export function msToLocalIsoDate(ms: number, fallbackDate: string): string {
  if (!Number.isFinite(ms) || ms <= 0) return fallbackDate;
  const { year, month, day } = getKstDateParts(new Date(ms));
  if (!year || !month || !day) return fallbackDate;
  return toIsoDate(year, month - 1, day);
}

export function isWeekdayIsoDate(isoDate: string): boolean {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return false;
  const [year, month, day] = parts;
  const d = new Date(year, month - 1, day);
  if (d.getFullYear() !== year || d.getMonth() !== month - 1 || d.getDate() !== day) {
    return false;
  }
  const weekday = d.getDay();
  return weekday >= 1 && weekday <= 5;
}

export function getNearestWeekdayIsoDate(isoDate: string): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return getTodayIsoDate();
  const [year, month, day] = parts;
  const d = new Date(year, month - 1, day);
  const weekday = d.getDay();
  if (weekday === 6) {
    d.setDate(d.getDate() + 2);
  } else if (weekday === 0) {
    d.setDate(d.getDate() + 1);
  }
  return toIsoDate(d.getFullYear(), d.getMonth(), d.getDate());
}

export function getUpcomingWeekdays(
  fromIsoDate: string,
  count = 5
): Array<{ isoDate: string; shortLabel: string }> {
  const parts = fromIsoDate.split('-').map(Number);
  const cursor =
    parts.length === 3 && !parts.some(Number.isNaN)
      ? new Date(parts[0], parts[1] - 1, parts[2])
      : new Date();

  const results: Array<{ isoDate: string; shortLabel: string }> = [];
  while (results.length < count) {
    const weekday = cursor.getDay();
    if (weekday >= 1 && weekday <= 5) {
      const m = cursor.getMonth() + 1;
      const d = cursor.getDate();
      const dayName = WEEKDAY_NAMES_KO[weekday] ?? '';
      results.push({
        isoDate: toIsoDate(cursor.getFullYear(), cursor.getMonth(), d),
        shortLabel: `${m}/${d} (${dayName})`,
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }
  return results;
}

const WEEKDAY_NAMES_KO = ['일', '월', '화', '수', '목', '금', '토'];

export function formatKoreanDate(isoDate: string): string {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const [year, month, day] = parts;
  const dateObj = new Date(year, month - 1, day);
  const weekday = WEEKDAY_NAMES_KO[dateObj.getDay()] ?? '';
  return `${year}년 ${month}월 ${day}일 (${weekday})`;
}

export function formatMonthTitle(year: number, monthIndexZeroBased: number): string {
  return `${year}년 ${monthIndexZeroBased + 1}월`;
}

export function toIsoDate(year: number, monthIndexZeroBased: number, day: number): string {
  const m = String(monthIndexZeroBased + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

export interface CalendarCell {
  isoDate: string;
  day: number;
  inCurrentMonth: boolean;
}

export function buildMonthGrid(year: number, monthIndexZeroBased: number): CalendarCell[] {
  const firstDayOfMonth = new Date(year, monthIndexZeroBased, 1);
  const startWeekday = firstDayOfMonth.getDay(); // 0 (Sun) - 6 (Sat)
  const daysInMonth = new Date(year, monthIndexZeroBased + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, monthIndexZeroBased, 0).getDate();

  const cells: CalendarCell[] = [];

  // Leading days from previous month
  const prevMonthDate = new Date(year, monthIndexZeroBased - 1, 1);
  const prevYear = prevMonthDate.getFullYear();
  const prevMonthIdx = prevMonthDate.getMonth();
  for (let i = startWeekday - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    cells.push({
      isoDate: toIsoDate(prevYear, prevMonthIdx, day),
      day,
      inCurrentMonth: false,
    });
  }

  // Current month days
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({
      isoDate: toIsoDate(year, monthIndexZeroBased, day),
      day,
      inCurrentMonth: true,
    });
  }

  // Trailing days to complete 6 rows or 5 rows cleanly
  const totalCells = cells.length <= 35 ? 35 : 42;
  const nextMonthDate = new Date(year, monthIndexZeroBased + 1, 1);
  const nextYear = nextMonthDate.getFullYear();
  const nextMonthIdx = nextMonthDate.getMonth();
  let nextDay = 1;
  while (cells.length < totalCells) {
    cells.push({
      isoDate: toIsoDate(nextYear, nextMonthIdx, nextDay),
      day: nextDay,
      inCurrentMonth: false,
    });
    nextDay++;
  }

  return cells;
}
