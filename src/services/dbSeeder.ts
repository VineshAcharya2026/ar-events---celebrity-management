import { collection, getDocs, doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore';
import { db } from './firebase';
import { isSuperAdminEmail, getSeedAdminByEmail } from '@/src/lib/adminAuth';

export async function seedInitialDatabase() {
  try {
    // 1. Check if leads collection is empty or not
    const leadSnap = await getDocs(collection(db, 'leads'));
    if (!leadSnap.empty) {
      console.log('Database already seeded or populated.');
      return;
    }

    console.log('Seeding initial CRM database defaults...');

    // 2. Initial high-profile Vendors
    const initialVendors = [
      { id: 'v-decor-1', name: 'Zuri Luxury Decorators', category: 'Decorator', phone: '+91 98765 43210', email: 'info@zuridecor.in', rate: '₹5,00,000 / event', pricingDetails: 'Premium floral hangings, royal stage canopy, and customized lighting coordination.', rating: 5 },
      { id: 'v-sound-1', name: 'L-Acoustics Arena Sound', category: 'Sound Vendor', phone: '+91 98111 22233', email: 'rental@lacoustics.in', rate: '₹3,50,000 / night', pricingDetails: 'Line array sound system, stage monitors, and wireless gold microphone packages.', rating: 4.8 },
      { id: 'v-light-1', name: 'Sway Laser & Light Design', category: 'Light Vendor', phone: '+91 98333 44455', email: 'stages@swaylights.in', rate: '₹2,50,000 / night', pricingDetails: 'Sharpy beams, LED wall backdrops, haze machines, and ambient wash lights.', rating: 5 },
      { id: 'v-artist-1', name: 'Arijit Singh Ensemble', category: 'Artist', phone: '+91 99999 11111', email: 'management@arijit.com', rate: '₹1,50,00,000 / gig', pricingDetails: 'A-list exclusive musical performance for luxury weddings and private elite festivals.', rating: 5 },
      { id: 'v-photo-1', name: 'Stories by Joseph Radhik', category: 'Photographer', phone: '+91 97777 88888', email: 'studios@josephradhik.com', rate: '₹6,00,000 / day', pricingDetails: 'Candid wedding capture, dynamic lighting shots, cinematic highlight teaser video.', rating: 5 },
      { id: 'v-venue-1', name: 'The Taj Lake Palace, Udaipur', category: 'Venue', phone: '+91 294 242 8800', email: 'reservations.lake@tajhotels.com', rate: '₹45,00,000 / weekend', pricingDetails: 'Heritage luxury island palace venue with premium suites, royal courtyard and boats.', rating: 5 }
    ];

    for (const vendor of initialVendors) {
      await setDoc(doc(db, 'vendors', vendor.id), {
        ...vendor,
        performanceHistory: [
          { eventName: 'The Rajput Palace Wedding', date: '2026-03-12', rating: 5, review: 'Absolute precision with timing. Exquisite results.' }
        ],
        createdAt: new Date().toISOString()
      });
    }

    // 3. Initial Client profiles
    const initialClients = [
      { id: 'c-client-1', name: 'Rohit Sharma', companyName: 'Tech Alpha Group', phone: '+91 98888 77777', email: 'rohit@techalpha.com', address: 'Bandra West, Mumbai, MH, India', totalRevenue: 12500000, eventIds: ['e-event-2'] },
      { id: 'c-client-2', name: 'Anjali Deshmukh', companyName: 'Deshmukh Residencies', phone: '+91 97777 66666', email: 'anjali@deshmukhhomes.com', address: 'Juhu Heights, Mumbai, MH, India', totalRevenue: 28000000, eventIds: ['e-event-1'] }
    ];

    for (const client of initialClients) {
      await setDoc(doc(db, 'clients', client.id), {
        ...client,
        createdAt: new Date().toISOString()
      });
    }

    // 4. Initial Leads
    const initialLeads = [
      {
        id: 'l-lead-1',
        name: 'Aarav Mehta',
        companyName: 'Reliance Brands Limited',
        phone: '+91 91111 22222',
        whatsapp: '+91 91111 22222',
        email: 'aarav.mehta@reliancebrands.com',
        address: 'Reliance Corporate Park, Navi Mumbai, India',
        source: 'Website',
        eventType: 'Product Launch',
        eventDate: '2026-09-24',
        location: 'Jio World Convention Centre, Mumbai',
        guestCount: 800,
        budget: '₹45,00,000',
        priority: 'Hot',
        status: 'Negotiation',
        assignedExecutive: 'Vikram Grover (Sales VP)',
        notes: 'Discussions on launching the luxury Italian fall apparel lineup. Requires interactive LED mirrors and high-security handling for 20 A-Class influencers.',
        createdAt: new Date()
      },
      {
        id: 'l-lead-2',
        name: 'Prerna Sen',
        companyName: 'Sen Jewels India',
        phone: '+91 92222 33333',
        whatsapp: '+91 92222 33333',
        email: 'prerna@senjewels.com',
        address: 'Alipore, Kolkata, WB, India',
        source: 'Instagram',
        eventType: 'Wedding',
        eventDate: '2026-11-18',
        location: 'Umaid Bhawan Palace, Jodhpur',
        guestCount: 350,
        budget: '₹2,50,00,000',
        priority: 'Hot',
        status: 'Converted',
        assignedExecutive: 'Devika Nair (Elite Weddings)',
        notes: 'Royal heritage destination wedding. Wants top Bollywood singers booked for cocktail event. Budget approved. Contract successfully signed.',
        createdAt: new Date(Date.now() - 36000000)
      },
      {
        id: 'l-lead-3',
        name: 'David Gandy',
        companyName: 'LVMH Perfumes',
        phone: '+44 7911 123456',
        whatsapp: '+44 7911 123456',
        email: 'dgandy@lvmh.co.uk',
        address: 'London, United Kingdom',
        source: 'Referral',
        eventType: 'Celebrity Event',
        eventDate: '2026-10-05',
        location: 'The Taj Mahal Palace, Mumbai',
        guestCount: 150,
        budget: '₹85,00,000',
        priority: 'Warm',
        status: 'Proposal Sent',
        assignedExecutive: 'Vikram Grover (Sales VP)',
        notes: 'Exclusive afterparty and designer branding session following perfume activation launch. Expecting 5 star international celebrities.',
        createdAt: new Date(Date.now() - 72000000)
      },
      {
        id: 'l-lead-4',
        name: 'Kabir Kapoor',
        companyName: 'Kapoor Estates Ltd',
        phone: '+91 95555 44444',
        whatsapp: '+91 95555 44444',
        email: 'kabir@kapoorestates.com',
        address: 'New Friends Colony, New Delhi, India',
        source: 'Google',
        eventType: 'Private Party',
        eventDate: '2026-07-12',
        location: 'Private Villa, Alibaug',
        guestCount: 80,
        budget: '₹20,00,000',
        priority: 'Cold',
        status: 'Contacted',
        assignedExecutive: 'Riya Sen (Leads)',
        notes: 'Intimate 50th birthday party with curated French gourmet chef, unplugged acoustic band, and luxurious custom bar pavilion.',
        createdAt: new Date(Date.now() - 100000000)
      }
    ];

    for (const lead of initialLeads) {
      await setDoc(doc(db, 'leads', lead.id), {
        ...lead,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
    }

    // 5. Initial Events
    const initialEvents = [
      {
        id: 'e-event-1',
        name: 'The Royal Udaipur Residency Wedding',
        clientName: 'Anjali Deshmukh',
        clientId: 'c-client-2',
        eventType: 'Wedding',
        eventDate: '2026-08-10',
        venue: 'Jagmandir Island Palace, Udaipur',
        budget: '₹2,80,00,000',
        eventManager: 'Devika Nair',
        vendorAssigned: {
          decorator: 'Zuri Luxury Decorators',
          sound: 'L-Acoustics Arena Sound',
          light: 'Sway Laser & Light Design',
          artist: 'Arijit Singh Ensemble',
          photographer: 'Stories by Joseph Radhik'
        },
        status: 'Planning',
        checklist: [
          { id: 'chk-1', task: 'Royal Palace permissions and safety NOCs', done: true },
          { id: 'chk-2', task: 'Udaipur Airport VIP lounge booking & logistics', done: true },
          { id: 'chk-3', task: 'Bollywood artist security layout and staging design', done: false },
          { id: 'chk-4', task: 'Tailored palace catering theme and tasting session', done: true },
          { id: 'chk-5', task: 'Gold chandelier and luxury canopy layout preview', done: false }
        ],
        timeline: [
          { id: 't-1', time: '14:00', activity: 'VIP Royal Boat Arrival & High Tea Reception' },
          { id: 't-2', time: '17:00', activity: 'Sunset Sangeet Ceremony with Instrumental Trio' },
          { id: 't-3', time: '20:30', activity: 'Gala Dinner & Celebrity Solo Staged Performance' },
          { id: 't-4', time: '23:30', activity: 'After-glow Lounge bar and fireworks celebration' }
        ],
        productionRequirements: 'Laser projection mapping on ancient palace brick walls, specialized flame units for water-edge stage, heavy structural floating stage floating directly over Lake Pichola.',
        artistRequirements: 'Secure private helicopter transfer from Maharana Pratap Airport directly to palace helipad, customized green rooms equipped with strict dietary specs.',
        stageRequirements: '50-foot wide water-floating truss rig, mirror finish stage platform with built-in interactive LEDs.',
        logisticsTracking: '32 Mercedes Coach line transports and luxury Audi A8 fleet reserved for premium guests and dignitaries during the three-day stay.',
        hospitalityTracking: 'Dedicated executive butler matching 1-on-1 with family members, customized royal gift luggage wrappers.',
        completionReport: 'Report to be finalized after execution of the final banquet night.'
      }
    ];

    for (const event of initialEvents) {
      await setDoc(doc(db, 'events', event.id), {
        ...event,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }

    // 6. Initial Invoices
    const initialInvoices = [
      {
        id: 'inv-001',
        leadId: 'l-lead-2',
        clientId: 'c-client-2',
        clientName: 'Anjali Deshmukh',
        type: 'Proforma Invoice',
        date: '2026-06-12',
        dueDate: '2026-07-12',
        totalAmount: 25000000,
        amountPaid: 10000000,
        amountPending: 15000000,
        status: 'Partially Paid',
        items: [
          { id: 'item-1', description: 'Palace Booking Booking Fee Advance', amount: 5000000 },
          { id: 'item-2', description: 'Exclusive Global Artist Securing & Flight Advance', amount: 5000000 },
          { id: 'item-3', description: 'Royal Palace Sound, Lights, and Truss Setup Design', amount: 15000000 }
        ]
      }
    ];

    for (const inv of initialInvoices) {
      await setDoc(doc(db, 'invoices', inv.id), {
        ...inv,
        createdAt: new Date().toISOString()
      });
    }

    // 7. Initial Follow ups
    const initialFollowups = [
      {
        id: 'f-1',
        leadId: 'l-lead-1',
        leadName: 'Aarav Mehta',
        title: 'Present Italian Lineup Stage Deck',
        date: '2026-06-18',
        time: '11:00 AM',
        type: 'Meeting',
        notes: 'Schedule direct conference call with Reliance executive committee to pitch custom stages and LED visual layouts.',
        status: 'Pending',
        createdAt: new Date().toISOString()
      },
      {
        id: 'f-2',
        leadId: 'l-lead-3',
        leadName: 'David Gandy',
        title: 'Check Hotel Suites Options Availability',
        date: '2026-06-16',
        time: '04:30 PM',
        type: 'Call',
        notes: 'Confirm Taj Mahal VIP suites block of 25 keys with director of palace reservations.',
        status: 'Pending',
        createdAt: new Date().toISOString()
      }
    ];

    for (const f of initialFollowups) {
      await setDoc(doc(db, 'followups', f.id), {
        ...f,
        createdAt: new Date().toISOString()
      });
    }

    // 8. Communication entries
    const initialComms = [
      {
        id: 'comm-1',
        type: 'WhatsApp',
        recipient: '+91 91111 22222',
        direction: 'Outbound',
        templateName: 'Lead Welcome & Brochure',
        content: 'Dear Aarav Mehta, Thank you for reaching out to AR Events. It is our absolute honor to discuss your upcoming Product Launch. I have attached our luxury portfolio. Kind Regards, AR Events Desk.',
        status: 'Sent',
        timestamp: new Date()
      }
    ];

    for (const comm of initialComms) {
      await setDoc(doc(db, 'communications', comm.id), {
        ...comm,
        timestamp: new Date().toISOString()
      });
    }

    console.log('Database seeded successfully!');
  } catch (err) {
    console.error('Error seeding CRM database: ', err);
  }
}
export async function bootstrapCurrentActiveAdmin(uid: string, email: string, displayName?: string) {
  try {
    const adminDocRef = doc(db, 'admins', uid);
    const snap = await getDoc(adminDocRef);
    if (snap.exists()) {
      await setDoc(adminDocRef, {
        lastLogin: new Date().toISOString(),
      }, { merge: true });
    } else {
      const seed = getSeedAdminByEmail(email);
      if (isSuperAdminEmail(email) || seed) {
        await setDoc(adminDocRef, {
          name: displayName || seed?.name || 'VIDESH VJ (PRINCIPAL)',
          email,
          role: seed?.role || 'Super Admin',
          status: 'active',
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
        });
      }
    }
  } catch (err) {
    console.error('Error updating admin profile: ', err);
  }
}
