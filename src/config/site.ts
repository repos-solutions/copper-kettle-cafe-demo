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
  geo: {
    latitude: 51.6405,
    longitude: -3.9415,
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

  footerNote:
    'The Copper Kettle is a fictional café. This website is a design and development demo.',
};
