import { CONTACT } from './contact';

export const WHATSAPP_NUMBER = CONTACT.whatsapp;

export interface WhatsAppLeadData {
  name: string;
  phone: string;
  email: string;
  eventType?: string;
  eventDate?: string;
  location?: string;
  guestCount?: string;
  budget?: string;
  services?: string[];
  celebrityRequirement?: string;
  notes?: string;
  source?: string;
}

export const generateWhatsAppUrl = (data: WhatsAppLeadData) => {
  const message = `*New Lead from Website (${data.source || 'General'})*

*Name:* ${data.name || 'N/A'}
*Phone:* ${data.phone || 'N/A'}
*Email:* ${data.email || 'N/A'}
*Event Type:* ${data.eventType || 'N/A'}
*Event Date:* ${data.eventDate || 'N/A'}
*Location:* ${data.location || 'N/A'}
*Guest Count:* ${data.guestCount || 'N/A'}
*Budget:* ${data.budget || 'N/A'}
*Services Required:* ${data.services?.join(', ') || 'N/A'}
*Celebrity Requirement:* ${data.celebrityRequirement || 'N/A'}
*Additional Notes:* ${data.notes || 'N/A'}`;

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export const redirectToWhatsApp = (data: WhatsAppLeadData) => {
  const url = generateWhatsAppUrl(data);
  window.open(url, '_blank');
};
