export const SERVICES = [
  {
    id: 'wedding',
    title: 'Wedding Management',
    tagline: 'A Royal Affair',
    description: 'From majestic palaces to serene beaches, we turn your dream wedding into a historic celebration.',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80',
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
    image: 'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&q=80',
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
    image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&q=80',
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
    image: 'https://images.unsplash.com/photo-1506157786151-b8491531f063?auto=format&fit=crop&q=80',
  },
  {
    id: 'luxury-private',
    title: 'Luxury Private Events',
    tagline: 'Intimate Elegance',
    description: 'Exclusive private dinners, secret parties, and high-net-worth individual gatherings.',
    image: 'https://images.unsplash.com/photo-1541532713592-79a0317b6b77?auto=format&fit=crop&q=80',
  },
  {
    id: 'government',
    title: 'Government Events',
    tagline: 'Protocol & Prestige',
    description: 'High-security, dignified events managed with strict adherence to protocol and excellence.',
    image: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80',
  }
];

export const CELEBRITIES = [
  { id: 1, name: 'Arijit Singh', category: 'Singers', img: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&q=80&w=600&h=800' },
  { id: 2, name: 'Ranveer Singh', category: 'Actors', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=600&h=800' },
  { id: 3, name: 'Badshah', category: 'Singers', img: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=600&h=800' },
  { id: 4, name: 'Zakir Khan', category: 'Comedians', img: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?auto=format&fit=crop&q=80&w=600&h=800' },
  { id: 5, name: 'Jacqueline Fernandez', category: 'Actors', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600&h=800' },
  { id: 6, name: 'DJ Snake', category: 'DJs', img: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&q=80&w=600&h=800' },
];
