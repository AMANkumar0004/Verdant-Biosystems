/**
 * Single source of truth for company details.
 *
 * Contact values are intentionally EMPTY. While a value is empty the site shows
 * a clearly labelled placeholder and renders no link. Fill a value in and the
 * matching link (mailto, tel, WhatsApp, social, map) activates automatically.
 */
interface ContactInfo {
  address: string;
  email: string;
  phone: string;
  whatsapp: string;
  mapEmbedUrl: string;
}

export type SocialId = 'linkedin' | 'instagram' | 'x' | 'youtube';

interface SocialProfile {
  id: SocialId;
  label: string;
  url: string;
}

export const site = {
  name: 'Verdant Biosystems',
  tagline: 'Engineering a Sustainable Tomorrow.',
  industry: 'Biomass manufacturing and sustainable bio-based materials',
  description:
    'Verdant Biosystems transforms biomass resources into manufactured, bio-based materials through advanced processing and responsible engineering.',

  contact: {
    /** Full postal address. Use "\n" for line breaks. */
    address: '',
    /** e.g. "name@your-domain.com" */
    email: '',
    /** Display format, e.g. "+1 000 000 0000" */
    phone: '',
    /** WhatsApp number: country code and digits only, no "+" or spaces. */
    whatsapp: '',
    /** The `src` URL of a map embed (Google Maps, Mapbox, OpenStreetMap...). */
    mapEmbedUrl: '',
  } as ContactInfo,

  social: [
    { id: 'linkedin', label: 'LinkedIn', url: '' },
    { id: 'instagram', label: 'Instagram', url: '' },
    { id: 'x', label: 'X', url: '' },
    { id: 'youtube', label: 'YouTube', url: '' },
  ] as SocialProfile[],

  forms: {
    contactEndpoint: import.meta.env.PUBLIC_CONTACT_ENDPOINT ?? '',
    careersEndpoint: import.meta.env.PUBLIC_CAREERS_ENDPOINT ?? '',
  },

  /** Shown beside photography until the company supplies its own images. */
  imageryNote:
    'Photography is representative of biomass and materials manufacturing and does not depict Verdant Biosystems facilities or staff.',
};

export const mainNav = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about/' },
  { label: 'Products', href: '/products/' },
  { label: 'Manufacturing', href: '/manufacturing/' },
  { label: 'Sustainability', href: '/sustainability/' },
  { label: 'Careers', href: '/careers/' },
  { label: 'Contact', href: '/contact/' },
] as const;

export const legalNav = [
  { label: 'Privacy Policy', href: '/privacy/' },
  { label: 'Image Credits', href: '/credits/' },
] as const;

export function isActivePath(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/';
  return pathname.startsWith(href);
}
