import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { 
  getFirestore, 
  collection as fCollection, 
  doc as fDoc, 
  getDoc as fGetDoc,
  getDocs as fGetDocs, 
  addDoc as fAddDoc, 
  updateDoc as fUpdateDoc, 
  deleteDoc as fDeleteDoc, 
  setDoc as fSetDoc, 
  onSnapshot as fOnSnapshot,
  query as fQuery,
  orderBy as fOrderBy,
  limit as fLimit,
  serverTimestamp as fServerTimestamp
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

export function isLocalMode() {
  return (
    localStorage.getItem('ar_local_session') === 'true' ||
    !!localStorage.getItem('ar_jwt_token')
  );
}

// ----------------------------------------------------
// LOCAL STORAGE DATA STRUCTURES SEEDER
// ----------------------------------------------------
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
    createdAt: { seconds: Math.floor(Date.now() / 1000) }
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
    createdAt: { seconds: Math.floor((Date.now() - 36000000) / 1000) }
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
    createdAt: { seconds: Math.floor((Date.now() - 72000000) / 1000) }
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
    createdAt: { seconds: Math.floor((Date.now() - 100000000) / 1000) }
  }
];

const initialClients = [
  { id: 'c-client-1', name: 'Rohit Sharma', companyName: 'Tech Alpha Group', phone: '+91 98888 77777', email: 'rohit@techalpha.com', address: 'Bandra West, Mumbai, MH, India', totalRevenue: 12500000, eventIds: ['e-event-2'], createdAt: new Date().toISOString() },
  { id: 'c-client-2', name: 'Anjali Deshmukh', companyName: 'Deshmukh Residencies', phone: '+91 97777 66666', email: 'anjali@deshmukhhomes.com', address: 'Juhu Heights, Mumbai, MH, India', totalRevenue: 28000000, eventIds: ['e-event-1'], createdAt: new Date().toISOString() }
];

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
    completionReport: 'Report to be finalized after execution of the final banquet night.',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
];

const initialVendors = [
  { id: 'v-decor-1', name: 'Zuri Luxury Decorators', category: 'Decorator', phone: '+91 98765 43210', email: 'info@zuridecor.in', rate: '₹5,00,000 / event', pricingDetails: 'Premium floral hangings, royal stage canopy, and customized lighting coordination.', rating: 5, performanceHistory: [{ eventName: 'The Rajput Palace Wedding', date: '2026-03-12', rating: 5, review: 'Absolute precision with timing. Exquisite results.' }], createdAt: new Date().toISOString() },
  { id: 'v-sound-1', name: 'L-Acoustics Arena Sound', category: 'Sound Vendor', phone: '+91 98111 22233', email: 'rental@lacoustics.in', rate: '₹3,50,000 / night', pricingDetails: 'Line array sound system, stage monitors, and wireless gold microphone packages.', rating: 4.8, performanceHistory: [], createdAt: new Date().toISOString() },
  { id: 'v-light-1', name: 'Sway Laser & Light Design', category: 'Light Vendor', phone: '+91 98333 44455', email: 'stages@swaylights.in', rate: '₹2,50,000 / night', pricingDetails: 'Sharpy beams, LED wall backdrops, haze machines, and ambient wash lights.', rating: 5, performanceHistory: [], createdAt: new Date().toISOString() },
  { id: 'v-artist-1', name: 'Arijit Singh Ensemble', category: 'Artist', phone: '+91 99999 11111', email: 'management@arijit.com', rate: '₹1,50,00,000 / gig', pricingDetails: 'A-list exclusive musical performance for luxury weddings and private elite festivals.', rating: 5, performanceHistory: [], createdAt: new Date().toISOString() },
  { id: 'v-photo-1', name: 'Stories by Joseph Radhik', category: 'Photographer', phone: '+91 97777 88888', email: 'studios@josephradhik.com', rate: '₹6,00,000 / day', pricingDetails: 'Candid wedding capture, dynamic lighting shots, cinematic highlight teaser video.', rating: 5, performanceHistory: [], createdAt: new Date().toISOString() },
  { id: 'v-venue-1', name: 'The Taj Lake Palace, Udaipur', category: 'Venue', phone: '+91 294 242 8800', email: 'reservations.lake@tajhotels.com', rate: '₹45,00,000 / weekend', pricingDetails: 'Heritage luxury island palace venue with premium suites, royal courtyard and boats.', rating: 5, performanceHistory: [], createdAt: new Date().toISOString() }
];

const initialInvoices = [
  { id: 'inv-001', leadId: 'l-lead-2', clientId: 'c-client-2', clientName: 'Anjali Deshmukh', type: 'Proforma Invoice', date: '2026-06-12', dueDate: '2026-07-12', totalAmount: 25000000, amountPaid: 10000000, amountPending: 15000000, status: 'Partially Paid', items: [{ id: 'item-1', description: 'Palace Booking Booking Fee Advance', amount: 5000000 }, { id: 'item-2', description: 'Exclusive Global Artist Securing & Flight Advance', amount: 5000000 }, { id: 'item-3', description: 'Royal Palace Sound, Lights, and Truss Setup Design', amount: 15000000 }], createdAt: new Date().toISOString() }
];

const initialFollowups = [
  { id: 'f-1', leadId: 'l-lead-1', leadName: 'Aarav Mehta', title: 'Present Italian Lineup Stage Deck', date: '2026-06-18', time: '11:00 AM', type: 'Meeting', notes: 'Schedule direct conference call with Reliance executive committee to pitch custom stages and LED visual layouts.', status: 'Pending', createdAt: new Date().toISOString() },
  { id: 'f-2', leadId: 'l-lead-3', leadName: 'David Gandy', title: 'Check Hotel Suites Options Availability', date: '2026-06-16', time: '04:30 PM', type: 'Call', notes: 'Confirm Taj Mahal VIP suites block of 25 keys with director of palace reservations.', status: 'Pending', createdAt: new Date().toISOString() }
];

const initialComms = [
  { id: 'comm-1', type: 'WhatsApp', recipient: '+91 91111 22222', direction: 'Outbound', templateName: 'Lead Welcome & Brochure', content: 'Dear Aarav Mehta, Thank you for reaching out to AR Events. It is our absolute honor to discuss your upcoming Product Launch. I have attached our luxury portfolio. Kind Regards, AR Events Desk.', status: 'Sent', timestamp: new Date().toISOString() }
];

const initialLogs = [
  { id: 'log-1', action: 'ADMIN_LOGIN', details: 'Successful administrative login protocol passed securely.', userEmail: 'arevents@arevents.vip', timestamp: new Date().toISOString() }
];

export function seedLocalDatabase() {
  if (!localStorage.getItem('ar_local_leads')) {
    localStorage.setItem('ar_local_leads', JSON.stringify(initialLeads));
  }
  if (!localStorage.getItem('ar_local_clients')) {
    localStorage.setItem('ar_local_clients', JSON.stringify(initialClients));
  }
  if (!localStorage.getItem('ar_local_events')) {
    localStorage.setItem('ar_local_events', JSON.stringify(initialEvents));
  }
  if (!localStorage.getItem('ar_local_vendors')) {
    localStorage.setItem('ar_local_vendors', JSON.stringify(initialVendors));
  }
  if (!localStorage.getItem('ar_local_invoices')) {
    localStorage.setItem('ar_local_invoices', JSON.stringify(initialInvoices));
  }
  if (!localStorage.getItem('ar_local_followups')) {
    localStorage.setItem('ar_local_followups', JSON.stringify(initialFollowups));
  }
  if (!localStorage.getItem('ar_local_communications')) {
    localStorage.setItem('ar_local_communications', JSON.stringify(initialComms));
  }
  if (!localStorage.getItem('ar_local_activity_logs')) {
    localStorage.setItem('ar_local_activity_logs', JSON.stringify(initialLogs));
  }
}

function addActivityLogLocal(action: string, details: string) {
  const key = 'ar_local_activity_logs';
  const dataStr = localStorage.getItem(key) || '[]';
  const list = JSON.parse(dataStr);
  list.unshift({
    id: `log-${Date.now()}`,
    action,
    details,
    userEmail: 'arevents@arevents.vip',
    timestamp: new Date().toISOString()
  });
  localStorage.setItem(key, JSON.stringify(list.slice(0, 20)));
}

// ----------------------------------------------------
// WRAPPER AND PASS-THROUGH API FOR TRANSPARENT SYNCHRONIZATION
// ----------------------------------------------------
export function collection(referenceDb: any, path: string): any {
  if (isLocalMode()) {
    return { type: 'collection', path };
  }
  return fCollection(referenceDb, path);
}

export function doc(dbOrCol: any, firstPath: string, ...rest: string[]): any {
  if (isLocalMode()) {
    if (dbOrCol && dbOrCol.type === 'collection') {
      return { type: 'document', path: dbOrCol.path, id: firstPath };
    }
    return { type: 'document', path: firstPath, id: rest[0] };
  }
  return fDoc(dbOrCol, firstPath, ...rest);
}

export async function getDoc(docRef: any): Promise<any> {
  if (isLocalMode()) {
    const { path, id } = docRef;
    const key = `ar_local_${path}`;
    const dataStr = localStorage.getItem(key) || '[]';
    const list = JSON.parse(dataStr);
    const item = list.find((it: any) => it.id === id);
    return {
      exists: () => !!item,
      data: () => item
    };
  }
  return fGetDoc(docRef);
}

export async function getDocs(collectionRef: any): Promise<any> {
  if (isLocalMode()) {
    const path = collectionRef.path;
    const key = `ar_local_${path}`;
    const dataStr = localStorage.getItem(key) || '[]';
    const list = JSON.parse(dataStr);
    return {
      empty: list.length === 0,
      docs: list.map((item: any) => ({
        id: item.id || 'temp-id',
        data: () => item
      }))
    };
  }
  return fGetDocs(collectionRef);
}

export async function addDoc(collectionRef: any, data: any): Promise<any> {
  if (isLocalMode()) {
    const path = collectionRef.path;
    const key = `ar_local_${path}`;
    const dataStr = localStorage.getItem(key) || '[]';
    const list = JSON.parse(dataStr);
    const newId = `${path.substring(0, 1)}-${Date.now()}`;
    const newItem = { id: newId, ...data, createdAt: new Date().toISOString() };
    list.unshift(newItem);
    localStorage.setItem(key, JSON.stringify(list));
    
    addActivityLogLocal(`CREATED_${path.toUpperCase()}`, `A new record was added: ${data.name || data.title || newId}.`);
    return { id: newId };
  }
  return fAddDoc(collectionRef, data);
}

export async function setDoc(docRef: any, data: any, options?: any): Promise<any> {
  if (isLocalMode()) {
    const { path, id } = docRef;
    const key = `ar_local_${path}`;
    const dataStr = localStorage.getItem(key) || '[]';
    let list = JSON.parse(dataStr);
    const idx = list.findIndex((item: any) => item.id === id);
    
    let updatedItem = { ...data };
    if (!updatedItem.id) {
      updatedItem.id = id;
    }
    
    if (idx > -1) {
      if (options && options.merge) {
        list[idx] = { ...list[idx], ...updatedItem };
      } else {
        list[idx] = updatedItem;
      }
    } else {
      list.unshift(updatedItem);
    }
    
    localStorage.setItem(key, JSON.stringify(list));
    return;
  }
  return fSetDoc(docRef, data, options);
}

export async function updateDoc(docRef: any, data: any): Promise<any> {
  if (isLocalMode()) {
    const { path, id } = docRef;
    const key = `ar_local_${path}`;
    const dataStr = localStorage.getItem(key) || '[]';
    let list = JSON.parse(dataStr);
    const idx = list.findIndex((item: any) => item.id === id);
    if (idx > -1) {
      list[idx] = { ...list[idx], ...data };
      localStorage.setItem(key, JSON.stringify(list));
      
      addActivityLogLocal(`UPDATED_${path.toUpperCase()}`, `Record ${id} was updated.`);
    }
    return;
  }
  return fUpdateDoc(docRef, data);
}

export async function deleteDoc(docRef: any): Promise<any> {
  if (isLocalMode()) {
    const { path, id } = docRef;
    const key = `ar_local_${path}`;
    const dataStr = localStorage.getItem(key) || '[]';
    let list = JSON.parse(dataStr);
    const filtered = list.filter((item: any) => item.id !== id);
    localStorage.setItem(key, JSON.stringify(filtered));
    
    addActivityLogLocal(`DELETED_${path.toUpperCase()}`, `Record ${id} was permanently deleted.`);
    return;
  }
  return fDeleteDoc(docRef);
}

export function onSnapshot(refOrQuery: any, callback: any, errorCallback?: any): any {
  if (isLocalMode()) {
    const path = refOrQuery.path;
    const key = `ar_local_${path}`;
    
    const triggerCallback = () => {
      const dataStr = localStorage.getItem(key) || '[]';
      const list = JSON.parse(dataStr);
      const snap = {
        empty: list.length === 0,
        docs: list.map((item: any) => ({
          id: item.id || 'temp-id',
          data: () => item
        }))
      };
      callback(snap);
    };

    triggerCallback();

    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === key) {
        triggerCallback();
      }
    };
    
    const intervalId = setInterval(triggerCallback, 1500);

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
      clearInterval(intervalId);
    };
  }
  return fOnSnapshot(refOrQuery, callback, errorCallback);
}

export function query(queryRef: any, ...constraints: any[]): any {
  if (isLocalMode()) {
    return queryRef;
  }
  return fQuery(queryRef, ...constraints);
}

// Pass-through functions
export const orderBy = fOrderBy;
export const limit = fLimit;
export const serverTimestamp = fServerTimestamp;
