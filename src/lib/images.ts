/**
 * Curated free stock images from Pexels (pexels.com/license).
 * Centralized URLs avoid broken hotlinks and keep themes consistent.
 */

const pexels = (id: number, w = 1200, h?: number) =>
  h
    ? `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&h=${h}`
    : `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

export const IMAGES = {
  hero: pexels(2747449, 1600),
  wedding: pexels(1444442, 1200),
  weddingReception: pexels(1024993, 1200),
  weddingDestination: pexels(167636, 1200),
  corporate: pexels(2774556, 1200),
  corporateGala: pexels(3184418, 1200),
  corporateBrand: pexels(265947, 1200),
  concert: pexels(1763075, 1200),
  concertArena: pexels(1105666, 1200),
  concertStage: pexels(906056, 1200),
  celebrity: pexels(1190297, 1200),
  celebrityGala: pexels(1763075, 1200),
  privateEvent: pexels(1543762, 1200),
  government: pexels(3184418, 1200),
  eventPlanning: pexels(3184418, 1200),
  fireworks: pexels(169198, 1200),

  portrait1: pexels(2379004, 400, 400),
  portrait2: pexels(774909, 400, 400),
  portrait3: pexels(1222271, 400, 400),
  portrait4: pexels(91227, 600, 800),
  portrait5: pexels(1239291, 600, 800),
  portrait6: pexels(1681010, 600, 800),
  portrait7: pexels(1462637, 600, 800),
  portrait8: pexels(1516680, 600, 800),

  /** Fallback when any image fails to load */
  placeholder: pexels(2747449, 800, 600),
} as const;

/** Stable identifiers for every editable image on the public site. */
export type SiteImageKey = keyof typeof IMAGES;

export const HOME_SERVICES = [
  { title: 'Royal Weddings', label: 'Heritage', desc: 'Monumental celebrations and family legacies.', imgKey: 'wedding' as SiteImageKey },
  { title: 'Corporate Galas', label: 'Strategic', desc: 'Brand objectives turned into immersive experiences.', imgKey: 'corporateGala' as SiteImageKey },
  { title: 'A-List Bookings', label: 'Exclusive', desc: 'Direct access to global icons and entertainers.', imgKey: 'concert' as SiteImageKey },
] as const;

export const HOME_CELEBRITIES = [
  { imgKey: 'portrait4' as SiteImageKey, name: 'Global Vocalist' },
  { imgKey: 'portrait5' as SiteImageKey, name: 'Elite MC' },
  { imgKey: 'portrait6' as SiteImageKey, name: 'Premium Icon' },
  { imgKey: 'portrait7' as SiteImageKey, name: 'Lead Singer' },
  { imgKey: 'concert' as SiteImageKey, name: 'Arena DJ' },
  { imgKey: 'celebrity' as SiteImageKey, name: 'Stage Curator' },
] as const;

export const GALLERY_ITEMS = [
  { id: 1, type: 'Weddings', imgKey: 'wedding' as SiteImageKey, title: 'Royal Udaipur Wedding', size: 'tall' as const },
  { id: 2, type: 'Corporate', imgKey: 'corporate' as SiteImageKey, title: 'Global Tech Launch', size: 'small' as const },
  { id: 3, type: 'Celebrity', imgKey: 'celebrityGala' as SiteImageKey, title: 'Bollywood Gala Night', size: 'small' as const },
  { id: 4, type: 'Concerts', imgKey: 'concertArena' as SiteImageKey, title: 'Live Arena Mumbai', size: 'wide' as const },
  { id: 5, type: 'Weddings', imgKey: 'weddingDestination' as SiteImageKey, title: 'Dubai Destination Elite', size: 'small' as const },
  { id: 6, type: 'Corporate', imgKey: 'corporateBrand' as SiteImageKey, title: 'Luxury Brand Reveal', size: 'small' as const },
  { id: 7, type: 'Celebrity', imgKey: 'portrait8' as SiteImageKey, title: 'Cannes After Party', size: 'tall' as const },
  { id: 8, type: 'Concerts', imgKey: 'concertStage' as SiteImageKey, title: 'Techno Night Delhi', size: 'small' as const },
];

export const BLOG_POSTS_IMAGE_KEYS = {
  wedding: 'weddingReception' as SiteImageKey,
  celebrity: 'celebrityGala' as SiteImageKey,
  corporate: 'corporate' as SiteImageKey,
  featured: 'concertArena' as SiteImageKey,
} as const;

export const TESTIMONIAL_AVATAR_KEYS = [
  'portrait1' as SiteImageKey,
  'portrait2' as SiteImageKey,
  'portrait3' as SiteImageKey,
] as const;
