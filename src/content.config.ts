/**
 * Content collections: Astro loads these files at build time, validates them
 * against the schemas, and gives us typed data via getCollection().
 * https://docs.astro.build/en/guides/content-collections/
 */
import { file } from 'astro/loaders';
import { defineCollection } from 'astro:content';

import { createGalleryImageSchema } from '@/schemas/gallery';
import { menuSectionSchema } from '@/schemas/menu';
import { testimonialSchema } from '@/schemas/testimonial';

const menu = defineCollection({
  loader: file('src/content/menu.yaml'),
  schema: menuSectionSchema,
});

const testimonials = defineCollection({
  loader: file('src/content/testimonials.yaml'),
  schema: testimonialSchema,
});

const gallery = defineCollection({
  loader: file('src/content/gallery.yaml'),
  schema: createGalleryImageSchema,
});

export const collections = { menu, testimonials, gallery };
