import { z } from 'astro/zod';

export const testimonialSchema = z.object({
  quote: z.string().trim().min(1),
  author: z.string().trim().min(1),
  /** e.g. a neighbourhood or "Regular since 2021" */
  detail: z.string().trim().min(1).optional(),
  rating: z.number().int().min(1).max(5).optional(),
  /** Shown on the home page. */
  featured: z.boolean().default(false),
  order: z.number().int().default(0),
});
export type Testimonial = z.infer<typeof testimonialSchema>;
