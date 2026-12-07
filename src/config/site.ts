import type { SiteConfig } from '@/types/business';

/**
 * Everything specific to this business lives here.
 * To reuse the site for another client, start by replacing this file.
 *
 * NOTE: The Copper Kettle is fictional. The address, postcode, phone number
 * and email are deliberately not real:
 * - "SA1 2CK" can't be a real postcode (C and K are never used in that position).
 * - 01632 960xxx is an Ofcom range reserved for TV and drama.
 * - .example is a domain reserved for documentation.
 * The map pin sits near the old Hafod-Morfa Copperworks in Landore, a nod to
 * Swansea's history as "Copperopolis".
 */
export const site: SiteConfig = {
  name: 'The Copper Kettle',
  tagline: 'Independent café in Swansea',
  description:
    'The Copper Kettle is an independent café in Swansea serving speciality coffee, seasonal brunch and homemade cakes. Book a table or drop in.',
  lang: 'en-GB',
  ogLocale: 'en_GB',
  currency: 'GBP',
  businessType: 'CafeOrCoffeeShop',

  address: {
    streetAddress: '3 Copperworks Yard, Landore',
    locality: 'Swansea',
    postalCode: 'SA1 2CK',
    country: 'United Kingdom',
    countryCode: 'GB',
  },
  // The pin is on the public Hafod-Morfa Copperworks heritage site (the chimney
  // west of the Vivian engine house, a listed landmark), not on a real home or
  // business. Source: Cadw listing via britishlistedbuildings.co.uk.
  geo: {
    latitude: 51.6377,
    longitude: -3.9355,
  },
  contact: {
    phone: { display: '01632 960482', href: 'tel:+441632960482' },
    email: 'hello@copperkettle.example',
  },

  openingHours: [
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '07:30',
      closes: '17:00',
    },
    { days: ['Saturday'], opens: '08:30', closes: '17:00' },
    { days: ['Sunday'], opens: '09:30', closes: '15:00' },
  ],

  nav: [
    { label: 'Home', href: '/' },
    { label: 'Our Story', href: '/our-story' },
    { label: 'Menu', href: '/menu' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Contact', href: '/contact' },
  ],
  cta: { label: 'Book a table', href: '/contact#booking' },

  // Placeholders: point these at real profiles for a real client.
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/' },
    { label: 'Facebook', href: 'https://www.facebook.com/' },
  ],

  // Notification emails for form submissions are set in the Netlify dashboard
  // (Forms > Submission notifications), so no email address is stored here.
  forms: {
    successPath: '/thank-you',
  },

  priceRange: '££',
  cuisine: ['Welsh', 'British', 'Breakfast', 'Brunch', 'Coffee'],

  seo: {
    // A fictional café shouldn't appear in real search results, so the demo
    // tells search engines not to index it. Set to true for a real client.
    allowIndexing: false,
    ogImage: {
      src: '/og-image.png',
      alt: 'The Copper Kettle: independent café in Swansea',
      width: 1200,
      height: 630,
    },
  },

  footerNote:
    'The Copper Kettle is a fictional café. This website is a design and development demo.',
};
