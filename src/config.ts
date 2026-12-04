export const WHATSAPP_URL = 'https://wa.me/923274761488';
export const CONTACT_EMAIL = 'info@unitedmediahub.com';
export const MAIN_WEBSITE_URL = 'https://unitedmediahub.com';

export function buildWhatsAppLink(message: string): string {
  return `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
}
