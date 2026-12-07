import { site } from '@/config/site';

const priceFormatter = new Intl.NumberFormat(site.lang, {
  style: 'currency',
  currency: site.currency,
  minimumFractionDigits: 2,
});

/** 3.5 → "£3.50" (currency and format come from the site config). */
export function formatPrice(amount: number): string {
  return priceFormatter.format(amount);
}
