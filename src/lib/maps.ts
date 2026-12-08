import { PUBLIC_GOOGLE_MAPS_EMBED_KEY } from 'astro:env/server';

import type { GeoLocation } from '@/types/business';

/**
 * A Google Maps directions link (official "Maps URLs" format).
 * Just a link: nothing loads from Google until the visitor clicks it.
 */
export function getDirectionsUrl({ latitude, longitude }: GeoLocation): string {
  const params = new URLSearchParams({ api: '1', destination: `${latitude},${longitude}` });
  return `https://www.google.com/maps/dir/?${params.toString()}`;
}

/** A link that opens the location in Google Maps. */
export function getMapUrl({ latitude, longitude }: GeoLocation): string {
  const params = new URLSearchParams({ api: '1', query: `${latitude},${longitude}` });
  return `https://www.google.com/maps/search/?${params.toString()}`;
}

/**
 * URL for an embedded map <iframe>.
 * With a Maps Embed API key (free, from Google Cloud) set as the environment
 * variable PUBLIC_GOOGLE_MAPS_EMBED_KEY, it uses the official Embed API.
 * Without one, it falls back to Google's keyless embed URL, which works but
 * isn't an officially documented API, so use a key for client sites.
 */
export function getMapEmbedUrl({ latitude, longitude }: GeoLocation, zoom = 15): string {
  const key = PUBLIC_GOOGLE_MAPS_EMBED_KEY;
  const location = `${latitude},${longitude}`;

  if (key) {
    const params = new URLSearchParams({ key, q: location, zoom: String(zoom) });
    return `https://www.google.com/maps/embed/v1/place?${params.toString()}`;
  }
  const params = new URLSearchParams({ q: location, z: String(zoom), output: 'embed' });
  return `https://www.google.com/maps?${params.toString()}`;
}
