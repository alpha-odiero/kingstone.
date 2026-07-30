export const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_RESERVATION_ACCESS_KEY || 'e912d4ed-6a39-4e25-8c1d-623d1bd037a9';
export const ORDER_WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_ORDER_ACCESS_KEY || '082a9188-3e77-466f-97b7-8851cbe4950b';
export const CONTACT_WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_CONTACT_ACCESS_KEY || '2d88ea15-a661-4aaa-8fc2-0ba35d16ca93';
export const WEB3FORMS_URL = 'https://api.web3forms.com/submit';
export const WHATSAPP_NUMBER = '254141930750';

export function buildWhatsAppMessage(data: {
  customerName: string;
  phone: string;
  deliveryType: string;
  deliveryAddress: string;
  items: { name: string; quantity: number; price: number }[];
  specialInstructions: string;
}): string {
  const itemsList = data.items
    .map((i) => `• ${i.name} x${i.quantity} @ KSh ${i.price}`)
    .join('\n');

  const total = data.items.reduce((sum, i) => sum + i.price * i.quantity, 0);

  return (
    `🛵 *New Order from Kingstone Restaurant*\n\n` +
    `*Name:* ${data.customerName}\n` +
    `*Phone:* ${data.phone}\n` +
    `*Type:* ${data.deliveryType === 'delivery' ? '🚚 Delivery' : '🏪 Pickup'}\n` +
    (data.deliveryType === 'delivery' ? `*Address:* ${data.deliveryAddress}\n` : '') +
    `\n*Items Ordered:*\n${itemsList}\n\n` +
    `*Total:* KSh ${total}\n` +
    (data.specialInstructions ? `*Notes:* ${data.specialInstructions}\n` : '') +
    `\n_Thank you for choosing Kingstone Restaurant!_`
  );
}

export function openWhatsApp(message: string) {
  const encoded = encodeURIComponent(message);
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, '_blank');
}
