export type AdminRole = 'Super Admin' | 'Event Manager' | 'Sales Team' | 'Accounts Team' | 'Read-Only User';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: AdminRole;
  status: 'active' | 'inactive';
  lastLogin?: string;
  createdAt: string;
}

export type LeadSource = 'Website' | 'WhatsApp' | 'Instagram' | 'Facebook' | 'Referral' | 'Google' | 'Walk-In' | 'Other';
export type EventType = 'Wedding' | 'Corporate Event' | 'Celebrity Event' | 'Private Party' | 'Concert' | 'Product Launch' | 'DJ Night' | 'Other';
export type LeadPriority = 'Hot' | 'Warm' | 'Cold';
export type LeadStatus = 'New' | 'Contacted' | 'Proposal Sent' | 'Negotiation' | 'Follow-Up' | 'Converted' | 'Lost';

export interface Lead {
  id: string;
  name: string;
  companyName: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  source: LeadSource;
  eventType: EventType;
  eventDate: string;
  location: string;
  guestCount: number;
  budget: string;
  priority: LeadPriority;
  status: LeadStatus;
  assignedExecutive: string;
  notes: string;
  documents?: string[];
  quotations?: string[];
  proposals?: string[];
  createdAt: any;
  updatedAt: any;
}

export interface Client {
  id: string;
  name: string;
  companyName: string;
  phone: string;
  email: string;
  address: string;
  totalRevenue: number;
  eventIds: string[];
  documents?: string[];
  quotations?: string[];
  contracts?: string[];
  createdAt: any;
}

export type EventStatus = 'Planning' | 'Vendor Assigned' | 'Production Live' | 'Executing' | 'Completed' | 'Cancelled';

export interface EventChecklistItem {
  id: string;
  task: string;
  done: boolean;
}

export interface EventTimelineItem {
  id: string;
  time: string;
  activity: string;
}

export interface EventRecord {
  id: string;
  name: string;
  clientName: string;
  clientId: string;
  eventType: EventType;
  eventDate: string;
  venue: string;
  budget: string;
  eventManager: string;
  vendorAssigned?: {
    decorator?: string;
    sound?: string;
    light?: string;
    artist?: string;
    photographer?: string;
  };
  status: EventStatus;
  checklist: EventChecklistItem[];
  timeline: EventTimelineItem[];
  productionRequirements?: string;
  artistRequirements?: string;
  stageRequirements?: string;
  logisticsTracking?: string;
  hospitalityTracking?: string;
  completionReport?: string;
  createdAt: any;
  updatedAt: any;
}

export type FollowUpType = 'Call' | 'Meeting' | 'Site Visit' | 'Other';
export type FollowUpStatus = 'Pending' | 'Completed' | 'Overdue';

export interface FollowUp {
  id: string;
  leadId: string;
  leadName: string;
  title: string;
  date: string;
  time: string;
  type: FollowUpType;
  notes: string;
  status: FollowUpStatus;
  createdAt: any;
}

export type VendorCategory = 'Decorator' | 'Sound Vendor' | 'Light Vendor' | 'Artist' | 'Celebrity' | 'Photographer' | 'Venue' | 'Security Agency';

export interface VendorPerformance {
  eventName: string;
  date: string;
  rating: number;
  review: string;
}

export interface Vendor {
  id: string;
  name: string;
  category: VendorCategory;
  phone: string;
  email: string;
  rate: string;
  pricingDetails: string;
  agreements?: string[];
  rating: number;
  performanceHistory?: VendorPerformance[];
  createdAt: any;
}

export type InvoiceType = 'Proforma Invoice' | 'Tax Invoice' | 'Payment Receipt';
export type InvoiceStatus = 'Paid' | 'Partially Paid' | 'Unpaid';

export interface InvoiceItem {
  id: string;
  description: string;
  amount: number;
}

export interface Invoice {
  id: string;
  leadId: string;
  clientId: string;
  clientName: string;
  type: InvoiceType;
  date: string;
  dueDate: string;
  totalAmount: number;
  amountPaid: number;
  amountPending: number;
  items: InvoiceItem[];
  status: InvoiceStatus;
  createdAt: any;
}

export interface CommunicationLog {
  id: string;
  type: 'WhatsApp' | 'Email';
  recipient: string;
  direction: 'Outbound' | 'Inbound';
  subject?: string;
  templateName?: string;
  content: string;
  status: 'Sent' | 'Failed' | 'Pending';
  timestamp: any;
}

export interface ActivityLog {
  id: string;
  user: string;
  userEmail: string;
  action: string;
  details: string;
  timestamp: any;
}
