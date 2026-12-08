export const BRAND = {
  name: "Aangan Home",
  shortMark: "AH",
  tagline: "Household furniture & utensils, enquired over WhatsApp.",
  city: "Jaipur · Mumbai · Bengaluru",
  showroomAddress: "14 Johari Courtyard, C-Scheme, Jaipur 302001",
  hours: "Mon – Sat, 10:00 AM – 8:00 PM",
  email: "hello@aanganhome.in",
  whatsappDisplay: "+91 98204 11820",
  // Replace with the client's live WhatsApp Business number (country code + digits, no +)
  whatsappNumber: "919820411820",
  instagramHandle: "@aanganhome.in",
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildGeneralEnquiryUrl(topic?: string): string {
  const message = topic
    ? `Hi ${BRAND.name}! I'd like to enquire about ${topic}.`
    : `Hi ${BRAND.name}! I'm browsing your furniture and utensils catalog and have a quick question.`;
  return buildWhatsAppUrl(message);
}

export function buildBroadcastListUrl(): string {
  return buildWhatsAppUrl(
    `Hi ${BRAND.name}! Please add me to your WhatsApp new-arrivals broadcast list for furniture and kitchenware.`
  );
}

export function buildItemEnquiryUrl(params: {
  name: string;
  sku: string;
  priceDisplay: string;
  deliveryMode?: "pickup" | "delivery";
  note?: string;
}): string {
  const parts = [
    `Hi ${BRAND.name}! I'd like to enquire about "${params.name}" (${params.sku} · ${params.priceDisplay}).`,
  ];
  if (params.deliveryMode === "pickup") {
    parts.push("I prefer showroom inspection / pickup.");
  } else if (params.deliveryMode === "delivery") {
    parts.push("Please share local delivery availability and timeline.");
  }
  if (params.note && params.note.trim().length > 0) {
    parts.push(`Note: ${params.note.trim()}`);
  }
  return buildWhatsAppUrl(parts.join(" "));
}
