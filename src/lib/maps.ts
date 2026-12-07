import type { GeoLocation } from '@/types/business';

/**
 * A Google Maps directions link (official "Maps URLs" format).
 * Just a link: nothing loads from Google until the visitor clicks it.
 */
export function getDirectionsUrl({ latitude, longitude }: GeoLocation): string {
  const params = new URLSearchParams({ api: '1', destination: `${latitude},${longitude}` });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}
