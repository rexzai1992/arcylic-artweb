import { ensureLeadingPlus } from "@/lib/utils";

export const buildWhatsAppLink = (phone: string, message: string) => {
  const normalized = ensureLeadingPlus(phone);
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${normalized}?text=${encodedMessage}`;
};

export const buildProductMessage = (productName: string, productPrice: string) =>
  `Hi, I’m interested in this product:

Product: ${productName}
Price: ${productPrice}
Size:
Name/Text:
Date:
Photo: I will send here
Quantity:
Special Request:

Can you help me place this order?`;

export const buildCustomOrderMessage = (fields: Record<string, string>) =>
  `Hi, I want to make a custom acrylic mirror art.

Name: ${fields.name ?? ""}
Phone: ${fields.phone ?? ""}
Product Type: ${fields.productType ?? ""}
Occasion: ${fields.occasion ?? ""}
Size: ${fields.size ?? ""}
Quantity: ${fields.quantity ?? ""}
Budget: ${fields.budget ?? ""}
Text/Quote/Name/Date: ${fields.text ?? ""}
Preferred Color: ${fields.preferredColor ?? ""}
Special Request: ${fields.specialRequest ?? ""}

I will send the photo here.

Please help me with the design preview.`;
