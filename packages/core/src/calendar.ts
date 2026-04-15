import { TimeKitValue } from './types';

/**
 * Returns number of days in a month for a given year.
 */
export function getDaysInMonth(year: number, month: number): number {
  return new Date(year, month + 1, 0).getDate();
}

/**
 * Generates a grid of dates for a given month and year.
 * weekStartsOn: 0 (Sunday) to 6 (Saturday)
 */
export function getMonthGrid(year: number, month: number, weekStartsOn: 0 | 1 = 0) {
  const daysInMonth = getDaysInMonth(year, month);
  const firstDayOfMonth = new Date(year, month, 1).getDay();
  
  // Calculate offset based on weekStartsOn
  let offset = firstDayOfMonth - weekStartsOn;
  if (offset < 0) offset += 7;

  const previousMonthDays = getDaysInMonth(year, month === 0 ? 11 : month - 1);
  const grid: { date: Date; isCurrentMonth: boolean; isToday: boolean }[] = [];
  
  const today = new Date();
  const isCurrentYearMonth = today.getFullYear() === year && today.getMonth() === month;

  // Previous month trailing days
  for (let i = 0; i < offset; i++) {
    const d = previousMonthDays - offset + i + 1;
    grid.push({
      date: new Date(year, month === 0 ? 11 : month - 1, d),
      isCurrentMonth: false,
      isToday: false,
    });
  }

  // Current month days
  for (let i = 1; i <= daysInMonth; i++) {
    grid.push({
      date: new Date(year, month, i),
      isCurrentMonth: true,
      isToday: isCurrentYearMonth && today.getDate() === i,
    });
  }

  // Next month leading days (fill up to 42 cells, i.e., 6 rows)
  const remainingCells = 42 - grid.length;
  for (let i = 1; i <= remainingCells; i++) {
    grid.push({
      date: new Date(year, month === 11 ? 0 : month + 1, i),
      isCurrentMonth: false,
      isToday: false,
    });
  }

  return grid;
}

export function toIsoDateString(date: Date): string {
  // Returns YYYY-MM-DD
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function parseIsoDateString(dateString: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateString)) return null;
  const [y, m, d] = dateString.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  // Check validity
  if (date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d) {
    return date;
  }
  return null;
}
