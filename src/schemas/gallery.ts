import { z } from 'astro/zod';
import type { SchemaContext } from 'astro:content';

export const GALLERY_CATEGORIES = ['cafe', 'food', 'drink'] as const;
export const galleryCategorySchema = z.enum(GALLERY_CATEGORIES);
export type GalleryCategory = z.infer<typeof galleryCategorySchema>;

/**
 * A function rather than a plain schema, because Astro passes in the `image`
 * helper. `image()` checks the file exists and turns the path into image
 * metadata (src, width, height, format) ready for <Image> and <Picture>.
 */
export const createGalleryImageSchema = ({ image }: SchemaContext) =>
  z.object({
    /** Path relative to the YAML file, e.g. ../assets/images/gallery/latte.jpg */
    image: image(),
    /** Describes the photo for screen-reader users and search engines. Required. */
    alt: z.string().trim().min(1),
    caption: z.string().trim().min(1).optional(),
    category: galleryCategorySchema,
    /** Shown on the home page. */
    featured: z.boolean().default(false),
    order: z.number().int(),
  });
