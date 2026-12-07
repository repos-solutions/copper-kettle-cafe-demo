import { z } from 'astro/zod';

/**
 * Menu schemas: reusable for any café, restaurant or bar.
 * Astro validates every entry in src/content/menu.yaml against these at build
 * time, so a typo (e.g. a missing price) fails the build instead of the page.
 */

export const DIETARY_CODES = ['v', 'vg', 'gf', 'df'] as const;
export const dietaryCodeSchema = z.enum(DIETARY_CODES);
export type DietaryCode = z.infer<typeof dietaryCodeSchema>;

export const priceOptionSchema = z.object({
  /** e.g. "Regular", "Large". Leave out when there's only one price. */
  label: z.string().trim().min(1).optional(),
  amount: z.number().nonnegative(),
});
export type PriceOption = z.infer<typeof priceOptionSchema>;

/**
 * Editors can write either `price: 3.5` or a list of sized prices:
 *   price:
 *     - { label: Regular, amount: 3.4 }
 *     - { label: Large, amount: 3.8 }
 * Both are normalised to a list, so templates only handle one shape.
 */
const priceSchema = z
  .union([z.number().nonnegative(), z.array(priceOptionSchema).min(1)])
  .transform((value): PriceOption[] => (typeof value === 'number' ? [{ amount: value }] : value));

export const menuItemSchema = z.object({
  name: z.string().trim().min(1),
  description: z.string().trim().min(1).optional(),
  price: priceSchema,
  dietary: z.array(dietaryCodeSchema).default([]),
  /** Shown in "highlights" on the home page. */
  featured: z.boolean().default(false),
});
export type MenuItem = z.infer<typeof menuItemSchema>;

export const menuSectionSchema = z.object({
  title: z.string().trim().min(1),
  description: z.string().trim().min(1).optional(),
  /** e.g. "Served 7:30 – 11:30am" */
  availability: z.string().trim().min(1).optional(),
  /** Short notes shown under the section, e.g. milk alternatives. */
  notes: z.array(z.string().trim().min(1)).default([]),
  /** Sections are displayed in ascending order. */
  order: z.number().int(),
  items: z.array(menuItemSchema).min(1),
});
export type MenuSection = z.infer<typeof menuSectionSchema>;
