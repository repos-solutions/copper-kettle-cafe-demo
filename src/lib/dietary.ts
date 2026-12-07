import type { DietaryCode } from '@/schemas/menu';

export interface DietaryInfo {
  /** Short code shown next to menu items, e.g. "VG". */
  abbr: string;
  /** Full name, used for the key and for screen readers. */
  label: string;
}

/** `satisfies` makes TypeScript complain if a dietary code is missing here. */
export const DIETARY_INFO = {
  v: { abbr: 'V', label: 'Vegetarian' },
  vg: { abbr: 'VG', label: 'Vegan' },
  gf: { abbr: 'GF', label: 'Gluten-free' },
  df: { abbr: 'DF', label: 'Dairy-free' },
} as const satisfies Record<DietaryCode, DietaryInfo>;

export function getDietaryInfo(code: DietaryCode): DietaryInfo {
  return DIETARY_INFO[code];
}
