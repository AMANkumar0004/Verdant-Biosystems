/**
 * Single source of truth for company details.
 *
 * Any value left EMPTY shows a clearly labelled placeholder and renders no
 * link. Fill a value in and the matching link (mailto, tel, WhatsApp, social,
 * map) activates automatically.
 */
interface ContactInfo {
  /** Registered business name shown with the address. */
  legalName: string;
  /** Goods and Services Tax Identification Number. */
  gstin: string;
  /** Postal address. Use "\n" for line breaks. */
  address: string;
  /** Structured address, used for search-engine markup. */
  addressParts: { street: string; locality: string; region: string; postalCode: string; country: string };
  email: string;
  /** Display format. Each number becomes a tap-to-call link. */
  phones: string[];
  /** WhatsApp number: country code and digits only, no "+" or spaces. */
  whatsapp: string;
  /** Place to show on the map (loaded from Google Maps only when a visitor asks). */
  mapQuery: string;
}

export type SocialId = 'linkedin' | 'instagram' | 'x' | 'youtube';

interface SocialProfile {
  id: SocialId;
  label: string;
  url: string;
}

export const site = {
  name: 'NS Energy Industries',
  tagline: 'Biomass for a Greener Tomorrow.',
  industry: 'Biomass manufacturing and sustainable bio-based materials',
  description:
    'NS Energy Industries transforms biomass resources into manufactured, bio-based materials through advanced processing and responsible engineering.',

  contact: {
    legalName: 'NS Energy Industries',
    gstin: '06ABAFN6340H1ZG',
    address: 'NS Energy Industries\nVill. Amadalpur, Teh. Jagadhri,\nDistt. Yamunanagar (Haryana) - 135002',
    addressParts: {
      street: 'Vill. Amadalpur, Teh. Jagadhri',
      locality: 'Yamunanagar',
      region: 'Haryana',
      postalCode: '135002',
      country: 'IN',
    },
    email: 'nsenergy05@gmail.com',
    phones: ['+91 98179 00690', '+91 93553 78156'],
    /** Not supplied yet. Add digits only, e.g. "919817900690", to show a WhatsApp link. */
    whatsapp: '+91 93553 78156',
    mapQuery: 'Amadalpur, Jagadhri, Yamunanagar, Haryana 135002',
  } as ContactInfo,

  social: [
    { id: 'linkedin', label: 'LinkedIn', url: '' },
    { id: 'instagram', label: 'Instagram', url: '' },
    { id: 'x', label: 'X', url: '' },
    { id: 'youtube', label: 'YouTube', url: '' },
  ] as SocialProfile[],

  forms: {
    /** Contact enquiries are delivered by Web3Forms (https://web3forms.com). */
    web3formsEndpoint: 'https://api.web3forms.com/submit',
    /** Public access key, emailed by Web3Forms. Safe to expose in the page. */
    web3formsAccessKey: import.meta.env.PUBLIC_WEB3FORMS_ACCESS_KEY ?? '',
    /** Job applications include a resume file, so they use their own endpoint. */
    careersEndpoint: import.meta.env.PUBLIC_CAREERS_ENDPOINT ?? '',
  },

  /** Shown beside photography until the company supplies its own images. */
  imageryNote:
    'Photography is representative of biomass and materials manufacturing and does not depict NS Energy Industries facilities or staff.',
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
