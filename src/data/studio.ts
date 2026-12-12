export type PortfolioCategory =
  | 'Studio & Editorial'
  | 'Traditional & Owambe'
  | 'Lagos Street & Documentary';

export type FilterCategory = 'All Work' | PortfolioCategory;

export type ShootLocation =
  | 'VIC OF LAGOS Studio'
  | 'Outdoor Lagos Mainland'
  | 'Outdoor Lagos Island'
  | 'Interstate';

export type TimeSlot =
  | 'Morning Session'
  | 'Afternoon Session'
  | 'Golden Hour';

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  image: string;
  alt: string;
  location: string;
  lightingSetup: string;
  deliverableSummary: string;
  packageId: string;
  aspectClass: string;
  colSpanClass: string;
  objectPositionClass?: string;
}

export interface ServicePackage {
  id: string;
  name: string;
  price: number;
  category: PortfolioCategory;
  duration: string;
  summary: string;
  deliverables: string[];
  turnaround: string;
  featured?: boolean;
}

export interface BookingAddon {
  id: string;
  label: string;
  price: number;
  detail: string;
}

export const STUDIO_CONTACT = {
  brandName: 'VIC OF LAGOS',
  phoneDisplay: '+234 802 526 0463',
  whatsappNumber: '2348025260463',
  whatsappBaseUrl: 'https://wa.me/2348025260463',
  studioCity: 'Lagos, Nigeria',
  studioAddress: 'Victoria Island & Yaba Production Axis, Lagos',
} as const;

export const STUDIO_ASSETS = {
  heroStudio: '/assets/aistudio/f75fad9a8c25c46c1524befcc460d876_5ea4d963.jpg',
  craftGelSetup: '/assets/aistudio/5e390165774aae82e8f4730bd28fe38e_57bc9484.jpg',
  craftArchSet: '/assets/aistudio/4a7a8c8252150e535d3c4412068ddf7b_a478eb8d.jpg',
} as const;

export const PORTFOLIO_FILTERS: FilterCategory[] = [
  'All Work',
  'Studio & Editorial',
  'Traditional & Owambe',
  'Lagos Street & Documentary',
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'chromatic-pink-editorial',
    title: 'Chromatic Lookbook',
    category: 'Studio & Editorial',
    image: '/assets/aistudio/459730dcc6458635916e65cbea1842a4_36149786.jpg',
    alt: 'Editorial studio portrait of a model in vibrant pink tailoring seated on white geometric blocks against a cyan backdrop',
    location: 'VIC OF LAGOS Cyclorama Studio',
    lightingSetup: 'Dual parabolic strobes · High-key color backdrop',
    deliverableSummary: 'Campaign lookbook & high-impact color grading',
    packageId: 'brand-creative-campaign',
    aspectClass: 'aspect-[4/5]',
    colSpanClass: 'lg:col-span-7',
    objectPositionClass: 'object-top',
  },
  {
    id: 'agbada-brotherhood',
    title: 'The Agbada Brotherhood',
    category: 'Traditional & Owambe',
    image: '/assets/aistudio/03dc4fef9cf1459abfdce13dbcaa32f0_0c5e0106.jpg',
    alt: 'Ceremonial Nigerian groomsmen portrait in matching chocolate agbada and striped aso-oke fila',
    location: 'Ikoyi & Victoria Island, Lagos',
    lightingSetup: 'Natural shaded fill · 85mm f/1.4 compression',
    deliverableSummary: 'Full traditional ceremony & family portrait archive',
    packageId: 'traditional-owambe-coverage',
    aspectClass: 'aspect-[3/4]',
    colSpanClass: 'lg:col-span-5',
    objectPositionClass: 'object-top',
  },
  {
    id: 'monochrome-power-sofa',
    title: 'Architectural Muse',
    category: 'Studio & Editorial',
    image: '/assets/aistudio/fc440dc0088511c9cdf606569c3c89de_e7119fec.jpg',
    alt: 'Studio portrait of a woman in a structured black blazer dress seated on a sculpted white sofa with warm recessed shelving',
    location: 'VIC OF LAGOS Set Room B',
    lightingSetup: 'Key octabox · Warm practical recess accents',
    deliverableSummary: 'Executive brand portraits & 48-hour retouched delivery',
    packageId: 'studio-editorial-portrait',
    aspectClass: 'aspect-[4/5]',
    colSpanClass: 'lg:col-span-4',
    objectPositionClass: 'object-top',
  },
  {
    id: 'yaba-street-pulse',
    title: 'Yaba Pulse & Danfo Gold',
    category: 'Lagos Street & Documentary',
    image: '/assets/aistudio/a069466430c18acadbf96900ee9213de_b6e19d0c.jpg',
    alt: 'Lagos street documentary photograph along Yaba corridor showing yellow Danfo buses, okada rider, and pedestrians',
    location: 'Yaba Corridor, Lagos Mainland',
    lightingSetup: 'Available midday light · Documentary grade',
    deliverableSummary: 'Location storytelling & brand documentary series',
    packageId: 'lagos-street-documentary',
    aspectClass: 'aspect-[3/4]',
    colSpanClass: 'lg:col-span-4',
    objectPositionClass: 'object-center',
  },
  {
    id: 'heritage-aso-oke-crown',
    title: 'Heritage Aso-Oke Crown',
    category: 'Traditional & Owambe',
    image: '/assets/aistudio/169d0fa702cf4a818486bd9a6f15ac5c_8dc3d8f1.jpg',
    alt: 'Traditional Nigerian bridal portrait wearing emerald and ivory beads with woven aso-oke attire against textured canvas',
    location: 'VIC OF LAGOS Heritage Set',
    lightingSetup: 'Hand-painted canvas · Single feathered key light',
    deliverableSummary: 'Traditional pre-wedding & heritage portrait print',
    packageId: 'traditional-owambe-coverage',
    aspectClass: 'aspect-[4/5]',
    colSpanClass: 'lg:col-span-4',
    objectPositionClass: 'object-top',
  },
];

export const SERVICE_PACKAGES: ServicePackage[] = [
  {
    id: 'studio-editorial-portrait',
    name: 'Studio Editorial Portrait',
    price: 65000,
    category: 'Studio & Editorial',
    duration: '1.5 hrs studio session',
    summary:
      'Focused portrait production in our Lagos studio with sculpted lighting, styling guidance, and crisp skin-true retouching.',
    deliverables: [
      '1.5 hrs studio session',
      '2 outfit changes',
      '8 high-end retouched images',
      '48-hr delivery',
    ],
    turnaround: '48-hr delivery',
  },
  {
    id: 'brand-creative-campaign',
    name: 'Brand & Creative Campaign',
    price: 150000,
    category: 'Studio & Editorial',
    duration: '3 hrs studio/location',
    summary:
      'End-to-end visual production for fashion labels, artists, and founders needing campaign stills and vertical motion reels.',
    deliverables: [
      '3 hrs studio/location',
      'Creative direction',
      '15 retouched images',
      'Behind-the-scenes reels',
    ],
    turnaround: '72-hr delivery',
    featured: true,
  },
  {
    id: 'traditional-owambe-coverage',
    name: 'Traditional / Owambe & Event Coverage',
    price: 250000,
    category: 'Traditional & Owambe',
    duration: 'Full event coverage in Lagos',
    summary:
      'Comprehensive ceremonial storytelling from morning preparation and family portraits through the grand reception floor.',
    deliverables: [
      'Full event coverage in Lagos',
      'Unlimited color-graded photos',
      '30 retouched highlights',
      'Online gallery',
    ],
    turnaround: '5-day full gallery',
  },
  {
    id: 'lagos-street-documentary',
    name: 'Lagos Street & Lifestyle Documentary',
    price: 95000,
    category: 'Lagos Street & Documentary',
    duration: '2 hrs outdoor Lagos location shoot',
    summary:
      'On-location editorial photography capturing movement, architecture, and authentic Lagos street energy across Mainland or Island routes.',
    deliverables: [
      '2 hrs outdoor Lagos location shoot',
      '12 editorial graded shots',
      'Location scouting guidance',
      '72-hr delivery',
    ],
    turnaround: '72-hr delivery',
  },
];

export const SHOOT_LOCATIONS: ShootLocation[] = [
  'VIC OF LAGOS Studio',
  'Outdoor Lagos Mainland',
  'Outdoor Lagos Island',
  'Interstate',
];

export const TIME_SLOTS: TimeSlot[] = [
  'Morning Session',
  'Afternoon Session',
  'Golden Hour',
];

export const BOOKING_ADDONS: BookingAddon[] = [
  {
    id: 'express-delivery',
    label: 'Express 24-Hr Delivery',
    price: 20000,
    detail: 'Priority overnight culling and retouching',
  },
  {
    id: 'extra-outfit',
    label: 'Extra Outfit Look',
    price: 15000,
    detail: 'Additional lighting setup and styling frame',
  },
  {
    id: 'bts-reel',
    label: 'BTS Reel Video',
    price: 35000,
    detail: 'Edited 9:16 vertical motion reel ready for IG',
  },
];

export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString('en-NG')}`;
}

export interface BookingMessagePayload {
  clientName: string;
  packageName: string;
  location: ShootLocation;
  preferredDate: string;
  timeSlot: TimeSlot;
  addonLabels: string[];
  totalAmount: number;
  depositAmount: number;
  notes: string;
}

export function buildWhatsAppBookingUrl(payload: BookingMessagePayload): string {
  const formattedDate = payload.preferredDate
    ? new Date(`${payload.preferredDate}T00:00:00`).toLocaleDateString('en-NG', {
        weekday: 'short',
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      })
    : 'Flexible';

  const lines = [
    'Hello VIC OF LAGOS! I would like to book a photography session:',
    `• Name: ${payload.clientName.trim()}`,
    `• Package: ${payload.packageName}`,
    `• Location: ${payload.location}`,
    `• Preferred Date & Time: ${formattedDate} (${payload.timeSlot})`,
    `• Add-ons: ${payload.addonLabels.length > 0 ? payload.addonLabels.join(', ') : 'None'}`,
    `• Estimated Total: ${formatNaira(payload.totalAmount)} (50% Deposit: ${formatNaira(payload.depositAmount)})`,
    `• Notes: ${payload.notes.trim() || 'None specified'}`,
  ];

  const encoded = encodeURIComponent(lines.join('\n'));
  return `${STUDIO_CONTACT.whatsappBaseUrl}?text=${encoded}`;
}
