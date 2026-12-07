/**
 * Typed helpers for reading content collections.
 * Pages call these rather than getCollection() directly, so sorting and
 * filtering rules live in one place.
 */
import { getCollection, getEntry, type CollectionEntry } from 'astro:content';

import type { GalleryCategory } from '@/schemas/gallery';
import type { MenuItem } from '@/schemas/menu';

export type MenuSectionEntry = CollectionEntry<'menu'>;
export type TestimonialEntry = CollectionEntry<'testimonials'>;
export type GalleryImageEntry = CollectionEntry<'gallery'>;
export type PageEntry = CollectionEntry<'pages'>;

/** getCollection() order isn't guaranteed, so always sort explicitly. */
const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }): number =>
  a.data.order - b.data.order;

export async function getMenuSections(): Promise<MenuSectionEntry[]> {
  const sections = await getCollection('menu');
  return sections.sort(byOrder);
}

export interface FeaturedMenuItem extends MenuItem {
  sectionId: string;
  sectionTitle: string;
}

/** Featured items across all sections, in menu order. */
export async function getFeaturedMenuItems(limit?: number): Promise<FeaturedMenuItem[]> {
  const sections = await getMenuSections();
  const featured = sections.flatMap((section) =>
    section.data.items
      .filter((item) => item.featured)
      .map((item) => ({ ...item, sectionId: section.id, sectionTitle: section.data.title })),
  );
  return limit === undefined ? featured : featured.slice(0, limit);
}

interface ListOptions {
  featuredOnly?: boolean | undefined;
  limit?: number | undefined;
}

export async function getTestimonials({ featuredOnly = false, limit }: ListOptions = {}): Promise<
  TestimonialEntry[]
> {
  const entries = await getCollection('testimonials', ({ data }) => !featuredOnly || data.featured);
  const sorted = entries.sort(byOrder);
  return limit === undefined ? sorted : sorted.slice(0, limit);
}

interface GalleryOptions extends ListOptions {
  category?: GalleryCategory | undefined;
}

export async function getGalleryImages({
  category,
  featuredOnly = false,
  limit,
}: GalleryOptions = {}): Promise<GalleryImageEntry[]> {
  const entries = await getCollection(
    'gallery',
    ({ data }) =>
      (!featuredOnly || data.featured) && (category === undefined || data.category === category),
  );
  const sorted = entries.sort(byOrder);
  return limit === undefined ? sorted : sorted.slice(0, limit);
}

/**
 * A Markdown page by id (its file name). Throws if it's missing, so a renamed
 * or deleted file fails the build with a clear message instead of a blank page.
 */
export async function getPage(id: string): Promise<PageEntry> {
  const page = await getEntry('pages', id);
  if (!page) throw new Error(`Page "${id}" not found in src/content/pages/`);
  return page;
}
