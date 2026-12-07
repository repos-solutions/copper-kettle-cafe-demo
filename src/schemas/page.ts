import { z } from 'astro/zod';
import type { SchemaContext } from 'astro:content';

import { ICON_NAMES } from '@/lib/icons';

/**
 * Markdown pages with structured extras (e.g. an "About" page).
 * The Markdown body is the main text; the frontmatter holds everything else.
 */
export const createPageSchema = ({ image }: SchemaContext) =>
  z.object({
    title: z.string().trim().min(1),
    /** Meta description for search engines. */
    description: z.string().trim().min(1),
    eyebrow: z.string().trim().min(1).optional(),
    intro: z.string().trim().min(1).optional(),
    /** Image shown beside the main text. Path is relative to the Markdown file. */
    image: z
      .object({
        src: image(),
        alt: z.string().trim().min(1),
      })
      .optional(),
    /** Short "what we care about" points, shown with icons. */
    values: z
      .array(
        z.object({
          icon: z.enum(ICON_NAMES).optional(),
          title: z.string().trim().min(1),
          text: z.string().trim().min(1),
        }),
      )
      .default([]),
    /** Timeline entries, shown in the order written. */
    milestones: z
      .array(
        z.object({
          /** Text, so it can be "1810", "c.1808" or "Today". */
          year: z.string().trim().min(1),
          title: z.string().trim().min(1),
          text: z.string().trim().min(1),
        }),
      )
      .default([]),
  });
