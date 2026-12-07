import type { GalleryCategory } from '@/schemas/gallery';

/** Display names for gallery filters. `satisfies` flags any missing category. */
export const GALLERY_CATEGORY_LABELS = {
  cafe: 'The café',
  food: 'Food',
  drink: 'Drinks',
} as const satisfies Record<GalleryCategory, string>;
