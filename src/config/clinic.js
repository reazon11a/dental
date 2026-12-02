const env = import.meta.env;

export const CLINIC_CONFIG = {
  name: env.VITE_CLINIC_NAME?.trim() || 'Laxmi Dental Clinic',
  tagline: 'Thoughtful care. Modern dentistry. Healthier smiles.',
  phone: env.VITE_CLINIC_PHONE?.trim() || '+1 (555) 019-2834',
  whatsapp: (env.VITE_CLINIC_WHATSAPP?.trim() || '15550192834').replace(/[^\d]/g, ''),
  email: env.VITE_CLINIC_EMAIL?.trim() || 'care@laxmidentalclinic.com',
  address:
    env.VITE_CLINIC_ADDRESS?.trim() ||
    '420 Alderbrook Avenue, Suite 204, Portland, OR 97205',
  mapsQuery:
    env.VITE_CLINIC_MAPS_QUERY?.trim() ||
    '420+Alderbrook+Avenue+Portland+OR+97205',
  formspreeAppointmentId: env.VITE_FORMSPREE_APPOINTMENT_ID?.trim() || '',
  formspreeCallbackId: env.VITE_FORMSPREE_CALLBACK_ID?.trim() || '',
};

export const WHATSAPP_MESSAGES = {
  general:
    'Hello! I am interested in your dental services. Could you please provide more information?',
  appointment:
    'Hello! I would like to inquire about booking a dental appointment.',
  callback: 'Hello! I would like someone from your clinic to call me back.',
};

export function getTelHref(phone = CLINIC_CONFIG.phone) {
  const normalized = phone.replace(/[^\d+]/g, '');
  return `tel:${normalized}`;
}

export function getWhatsAppHref(message = WHATSAPP_MESSAGES.general) {
  const number = CLINIC_CONFIG.whatsapp;
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${encoded}`;
}

export function getDirectionsHref(address = CLINIC_CONFIG.address) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export function getMapsEmbedUrl(query = CLINIC_CONFIG.mapsQuery) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}
