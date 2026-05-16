type WhatsAppTrackPayload = {
  productId?: string | null;
  productName?: string | null;
  source: string;
  pagePath?: string | null;
};

export async function trackWhatsAppClick(payload: WhatsAppTrackPayload) {
  try {
    await fetch("/api/track/whatsapp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch {
    // intentionally ignore tracking errors so ordering flow is never blocked
  }
}
