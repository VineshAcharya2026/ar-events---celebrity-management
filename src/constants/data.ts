import type { SiteImageKey } from '@/src/lib/images';

export const SERVICES = [
  {
    id: 'wedding',
    title: 'Wedding Management',
    tagline: 'A Royal Affair',
    description: 'From majestic palaces to serene beaches, we turn your dream wedding into a historic celebration.',
    imageKey: 'wedding' as SiteImageKey,
    packages: [
      { name: 'Silver Package', price: '₹50,000 – ₹1,00,000', features: ['Venue Selection', 'Basic Decor', 'Photography', 'Standard Catering'] },
      { name: 'Gold Package', price: '₹1,00,000 – ₹3,00,000', features: ['Premier Venues', 'Themed Decor', 'Cinematic Film', 'Luxury Catering', 'Artist Performance'] },
      { name: 'Platinum Package', price: '₹3,00,000+', features: ['Palatial Venues', 'Bespoke Design', 'International Artist', 'Celebrity Presence', 'Destination Management'] }
    ]
  },
  {
    id: 'corporate',
    title: 'Corporate Events',
    tagline: 'Professional Precision',
    description: 'Elevate your brand with world-class product launches, award ceremonies, and elite networking events.',
    imageKey: 'corporate' as SiteImageKey,
    packages: [
      { name: 'Basic Package', price: '₹25,000 – ₹75,000', features: ['Setup & Logistics', 'Audiovisual', 'Basic Branding'] },
      { name: 'Premium Package', price: '₹75,000 – ₹2,00,000', features: ['Luxury Venue', 'Full Branding Suite', 'Live Streaming', 'Cocktail Catering'] },
      { name: 'Elite Package', price: '₹2,00,000+', features: ['Immersive Stage Design', 'Celebrity Host', 'Industrial Standard Production', 'SEO Coverage'] }
    ]
  },
  {
    id: 'celebrity',
    title: 'Celebrity Booking',
    tagline: 'Star-Studded Presence',
    description: 'Connecting you with global stars, influencers, and performers to add that ultimate glitz to your event.',
    imageKey: 'celebrityGala' as SiteImageKey,
    categories: [
      { name: 'Influencers', types: ['Lifestyle', 'Tech', 'Fashion', 'Gaming'] },
      { name: 'Performers', types: ['Singers', 'Actors', 'DJs', 'Dance Troupes'] },
      { name: 'Hosts', types: ['Anchors', 'Comedians', 'Keynote Speakers'] }
    ]
  },
  {
    id: 'concerts',
    title: 'Live Concerts',
    tagline: 'Unforgettable Sound',
    description: 'Full-scale concert production with international standards in sound, lighting, and stage design.',
    imageKey: 'concertArena' as SiteImageKey,
  },
  {
    id: 'luxury-private',
    title: 'Luxury Private Events',
    tagline: 'Intimate Elegance',
    description: 'Exclusive private dinners, secret parties, and high-net-worth individual gatherings.',
    imageKey: 'privateEvent' as SiteImageKey,
  },
  {
    id: 'government',
    title: 'Government Events',
    tagline: 'Protocol & Prestige',
    description: 'High-security, dignified events managed with strict adherence to protocol and excellence.',
    imageKey: 'government' as SiteImageKey,
  }
];

export const CELEBRITIES = [
  { id: 1, name: 'Arijit Singh', category: 'Singers', imgKey: 'portrait4' as SiteImageKey },
  { id: 2, name: 'Ranveer Singh', category: 'Actors', imgKey: 'portrait5' as SiteImageKey },
  { id: 3, name: 'Badshah', category: 'Singers', imgKey: 'portrait6' as SiteImageKey },
  { id: 4, name: 'Zakir Khan', category: 'Comedians', imgKey: 'portrait7' as SiteImageKey },
  { id: 5, name: 'Jacqueline Fernandez', category: 'Actors', imgKey: 'portrait8' as SiteImageKey },
  { id: 6, name: 'DJ Snake', category: 'DJs', imgKey: 'celebrity' as SiteImageKey },
];
