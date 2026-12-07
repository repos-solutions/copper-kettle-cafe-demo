import type { ClosedPeriod, DayOfWeek, OpeningHoursEntry, Time } from '@/types/business';

export const DAYS_OF_WEEK: readonly DayOfWeek[] = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
];

export type DayFormat = 'long' | 'short';

export function isClosed(entry: OpeningHoursEntry): entry is ClosedPeriod {
  return 'closed' in entry;
}

function formatDay(day: DayOfWeek, format: DayFormat): string {
  return format === 'short' ? day.slice(0, 3) : day;
}

/**
 * Formats a list of days for display.
 * Consecutive runs of 3+ days become a range ("Monday – Friday"),
 * anything else is listed ("Saturday, Sunday").
 */
export function formatDays(days: readonly DayOfWeek[], format: DayFormat = 'long'): string {
  const indexes = days.map((day) => DAYS_OF_WEEK.indexOf(day)).sort((a, b) => a - b);
  const first = indexes[0];
  const last = indexes[indexes.length - 1];
  const isConsecutive = indexes.every(
    (value, i) => i === 0 || value === (indexes[i - 1] ?? -2) + 1,
  );

  if (first !== undefined && last !== undefined && indexes.length >= 3 && isConsecutive) {
    const from = DAYS_OF_WEEK[first];
    const to = DAYS_OF_WEEK[last];
    if (from && to) return `${formatDay(from, format)} – ${formatDay(to, format)}`;
  }
  return days.map((day) => formatDay(day, format)).join(', ');
}

/** "07:30" → "7:30am", "17:00" → "5pm", "12:00" → "12pm" (UK style). */
export function formatTime(time: Time): string {
  const [hoursText = '0', minutesText = '0'] = time.split(':');
  const hours = Number(hoursText);
  const minutes = Number(minutesText);
  const suffix = hours >= 12 ? 'pm' : 'am';
  const displayHours = hours % 12 === 0 ? 12 : hours % 12;
  const displayMinutes = minutes === 0 ? '' : `:${String(minutes).padStart(2, '0')}`;
  return `${displayHours}${displayMinutes}${suffix}`;
}
