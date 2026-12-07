/**
 * Booking form helpers:
 * - limits the date picker to today … 90 days ahead
 * - only offers times when the café is open on the chosen day
 *   (last table one hour before closing)
 */
import type { DayOfWeek, OpeningHoursEntry } from '@/types/business';

const LAST_BOOKING_BEFORE_CLOSE_MINUTES = 60;
const MAX_DAYS_AHEAD = 90;

/** JavaScript's getDay() starts the week on Sunday. */
const JS_DAYS: readonly DayOfWeek[] = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

const toMinutes = (time: string): number => {
  const [hours = '0', minutes = '0'] = time.split(':');
  return Number(hours) * 60 + Number(minutes);
};

/** Local date as YYYY-MM-DD (toISOString() would use UTC and can be a day out). */
const toDateValue = (date: Date): string =>
  [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');

export function initBookingForm(form: HTMLFormElement): void {
  const dateInput = form.querySelector<HTMLInputElement>('input[name=date]');
  const timeSelect = form.querySelector<HTMLSelectElement>('select[name=time]');
  const hoursData = form.dataset['openingHours'];
  if (!dateInput || !timeSelect || !hoursData) return;

  const hours = JSON.parse(hoursData) as OpeningHoursEntry[];

  const today = new Date();
  const latest = new Date();
  latest.setDate(today.getDate() + MAX_DAYS_AHEAD);
  dateInput.min = toDateValue(today);
  dateInput.max = toDateValue(latest);

  const updateTimes = (): void => {
    const value = dateInput.value;
    // Noon avoids any daylight-saving edge cases when finding the weekday.
    const day = value ? JS_DAYS[new Date(`${value}T12:00:00`).getDay()] : undefined;
    const entry = day ? hours.find((period) => period.days.includes(day)) : undefined;
    const open = entry && !('closed' in entry) ? entry : undefined;

    for (const option of Array.from(timeSelect.options)) {
      if (option.value === '') continue; // the "Choose a time" placeholder
      if (!day) {
        option.disabled = false;
        continue;
      }
      const minutes = toMinutes(option.value);
      option.disabled =
        !open ||
        minutes < toMinutes(open.opens) ||
        minutes > toMinutes(open.closes) - LAST_BOOKING_BEFORE_CLOSE_MINUTES;
    }

    if (timeSelect.selectedOptions[0]?.disabled) timeSelect.value = '';
  };

  dateInput.addEventListener('change', updateTimes);
  form.addEventListener('form:reset', updateTimes);
}
