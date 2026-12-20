import { siteConfig } from "@/config/site";

const onlyDigits = (value: string) => value.replace(/\D/g, "");

export const hasWhatsApp = () => onlyDigits(siteConfig.contacts.whatsapp).length >= 10;
export const hasInstagram = () => siteConfig.contacts.instagram.trim().length > 0;

/** Link do WhatsApp com mensagem pronta. Sem número configurado, leva à página de Contato. */
export function whatsappHref(message?: string): string {
  if (!hasWhatsApp()) return "/contato";
  const number = onlyDigits(siteConfig.contacts.whatsapp);
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number}${text}`;
}

export function instagramHref(): string {
  if (!hasInstagram()) return "/contato";
  return `https://instagram.com/${siteConfig.contacts.instagram.replace(/^@/, "")}`;
}

export const hasLocation = () =>
  siteConfig.location.address.trim().length > 0 || siteConfig.location.mapsUrl.trim().length > 0;

/** Link do mapa da loja. Sem localização configurada, leva à página de Contato. */
export function locationHref(): string {
  const { address, mapsUrl } = siteConfig.location;
  if (mapsUrl.trim()) return mapsUrl.trim();
  if (address.trim()) return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address.trim())}`;
  return "/contato";
}

export const instagramHandle = () =>
  hasInstagram() ? `@${siteConfig.contacts.instagram.replace(/^@/, "")}` : "";

/** Endereço público da página do produto (mostra a foto na prévia do WhatsApp). */
export const productUrl = (productId: string) => `${siteConfig.url}/produto/${productId}`;

/** Mensagem pronta com nome do produto, tamanho e link com a foto. */
export function productMessage(productName: string, size?: string, productId?: string) {
  const lines = ["Olá, FORBAC! Quero consultar este produto:", `*Produto:* ${productName}`];
  if (size) lines.push(`*Tamanho:* ${size}`);
  if (productId) lines.push(`*Foto:* ${productUrl(productId)}`);
  return lines.join("\n");
}

export const isExternal = (href: string) => href.startsWith("http");
