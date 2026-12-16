const env = import.meta.env;
const configuredWhatsApp =
  (env.VITE_CLINIC_WHATSAPP?.trim() || '9779804921218').replace(/[^\d]/g, '');
const whatsappNumber = configuredWhatsApp.startsWith('977')
  ? configuredWhatsApp
  : `977${configuredWhatsApp.replace(/^0/, '')}`;
const configuredAddress = env.VITE_CLINIC_ADDRESS?.trim();

export const CLINIC_CONFIG = {
  name: env.VITE_CLINIC_NAME?.trim() || 'Laxmi Dental Clinic',
  tagline: 'Thoughtful care. Modern dentistry. Healthier smiles.',
  phone: env.VITE_CLINIC_PHONE?.trim() || '+977 9804921218',
  whatsapp: whatsappNumber,
  email: env.VITE_CLINIC_EMAIL?.trim() || 'reazon@gmail.com',
  address:
    configuredAddress && configuredAddress.toLowerCase() !== 'laxmi dental clinic'
      ? configuredAddress
      : 'Near Gauley Hotel, Birtamod, Nepal',
  mapsQuery:
    env.VITE_CLINIC_MAPS_QUERY?.trim() ||
    '26.643765,87.9966791',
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

export function getDirectionsHref(query = CLINIC_CONFIG.mapsQuery) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export function getMapsEmbedUrl(query = CLINIC_CONFIG.mapsQuery) {
  return `https://maps.google.com/maps?q=${encodeURIComponent(query)}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
}
