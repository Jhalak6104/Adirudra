import { site } from '@/content/site';
import type { Product } from './products';

/**
 * A wa.me link with the message pre-filled. This catalogue does not sell:
 * every "buy" path is an enquiry that opens WhatsApp with the product named.
 */
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${site.contact.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

export function enquiryLink(p: Product) {
  return whatsappLink(
    `Hello Adirudra, I would like to know more about ${p.name} (${p.id}).`
  );
}
