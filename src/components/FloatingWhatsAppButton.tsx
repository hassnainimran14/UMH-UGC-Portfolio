import { WhatsAppIcon } from './WhatsAppIcon';
import { WHATSAPP_URL } from '@/config';

export function FloatingWhatsAppButton() {
  return <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="floating-whatsapp"><WhatsAppIcon size={25} /></a>;
}
