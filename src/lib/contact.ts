export const CONTACT = {
  email: 'bookings@areventz.in',
  phone: '+919071907570',
  phoneDisplay: '+91 90719 07570',
  address: 'EGL India, Bangalore 68',
  whatsapp: '919071907570',
} as const;

export const contactTelHref = `tel:${CONTACT.phone}`;
export const contactMailHref = `mailto:${CONTACT.email}`;
export const contactWhatsAppHref = `https://wa.me/${CONTACT.whatsapp}`;
