/**
 * Types describing a business website's configuration.
 * Kept separate from the data (src/config/site.ts) so they can move into a
 * shared package later and be reused for other client sites.
 */

export type DayOfWeek =
  'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday';

/** 24-hour clock time, e.g. "07:30" or "17:00". */
export type Time = `${number}:${number}`;

export interface OpenPeriod {
  days: readonly DayOfWeek[];
  opens: Time;
  closes: Time;
}

export interface ClosedPeriod {
  days: readonly DayOfWeek[];
  closed: true;
}

export type OpeningHoursEntry = OpenPeriod | ClosedPeriod;

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface PostalAddress {
  streetAddress: string;
  locality: string;
  region?: string;
  postalCode: string;
  country: string;
  /** ISO 3166-1 alpha-2 code, e.g. "GB". Used in structured data. */
  countryCode: string;
}

export interface GeoLocation {
  latitude: number;
  longitude: number;
}

export interface ContactDetails {
  phone: {
    /** Human-friendly format shown on the page. */
    display: string;
    /** International format used in the tel: link. */
    href: `tel:${string}`;
  };
  email: string;
}

/** schema.org types we expect to use across client sites. */
export type BusinessType =
  'CafeOrCoffeeShop' | 'Restaurant' | 'Bakery' | 'BarOrPub' | 'Store' | 'LocalBusiness';

export interface SiteConfig {
  name: string;
  tagline: string;
  /** Default meta description, used when a page doesn't provide its own. */
  description: string;
  /** BCP 47 language tag for <html lang>, e.g. "en-GB". */
  lang: string;
  /** Open Graph locale, e.g. "en_GB". */
  ogLocale: string;
  /** ISO 4217 currency code for prices, e.g. "GBP". */
  currency: string;
  businessType: BusinessType;
  address: PostalAddress;
  geo: GeoLocation;
  contact: ContactDetails;
  openingHours: readonly OpeningHoursEntry[];
  nav: readonly NavItem[];
  /** Highlighted call-to-action shown in the header. */
  cta: NavItem;
  social: readonly SocialLink[];
  /** Form settings shared by every form on the site. */
  forms: {
    /** Page shown after a form is submitted without JavaScript. */
    successPath: string;
  };
  /** Price indication for search engines, e.g. "££". */
  priceRange?: string;
  /** Types of food served, for search engines, e.g. ["Welsh", "Breakfast"]. */
  cuisine?: readonly string[];
  /** Search engine and social sharing settings. */
  seo: {
    /**
     * false adds "noindex" to every page so search engines leave the site out
     * of their results, e.g. for demos or sites still being built.
     */
    allowIndexing: boolean;
    /** Default image for social sharing (in /public), 1200×630 recommended. */
    ogImage: { src: string; alt: string; width: number; height: number };
  };
  /** Optional note shown in the footer, e.g. that the business is fictional. */
  footerNote?: string;
}
