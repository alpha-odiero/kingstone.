import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, MessageSquare, Truck, Store, MapPin, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';
import { ABOUT_PAGE } from '../data';
import { Language } from '../translations';
import { useWeb3Form } from '../hooks/useWeb3Form';
import { ORDER_WEB3FORMS_ACCESS_KEY } from '../utils/web3forms';
import { saveOrder } from '../utils/adminData';
import { OrderRecord } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
  language: Language;
  onCheckout?: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  language,
  onCheckout,
}: CartDrawerProps) {
  // Checkout Details State
  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [deliveryType, setDeliveryType] = useState<'Delivery' | 'Pickup'>('Delivery');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [specialInstructions, setSpecialInstructions] = useState('');

  const { isSubmitting, submit } = useWeb3Form({
    subject: language === 'en' ? 'New Order - Kingstone Restaurant' : 'Agizo Jipya - Kingstone Restaurant',
    fromName: customerName || 'Customer',
    successMessage: language === 'en' ? 'Order placed successfully!' : 'Agizo limesajiliwa!',
    errorMessage: 'Something went wrong. Please try again.',
    accessKey: ORDER_WEB3FORMS_ACCESS_KEY,
  });

  // Calculate Overall Cart Total
  const calculateCartTotal = () => {
    return cart.reduce((sum, item) => {
      const itemPrice = item.menuItem ? item.menuItem.price : item.customMeal?.totalPrice || 0;
      return sum + itemPrice * item.quantity;
    }, 0);
  };

  const overallTotal = calculateCartTotal();

  const handleOrderNow = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerName || !phoneNumber || !email) {
      alert(language === 'en'
        ? 'Please fill out your Name, Email, and Phone Number before ordering.'
        : 'Tafadhali jaza Jina lako, Barua Pepe, na Nambari ya Simu kabla ya kuagiza.');
      return;
    }

    if (deliveryType === 'Delivery' && !deliveryAddress) {
      alert(language === 'en'
        ? 'Please fill out your Delivery Address for delivery orders.'
        : 'Tafadhali jaza Anwani yako ya Usafirishaji kwa maagizo ya usafirishaji.');
      return;
    }

    const validItems = cart.map((item) => {
      const name = item.menuItem ? item.menuItem.name : (language === 'en' ? 'Custom Meal Plate' : 'Sahani Maalum ya Mlo');
      const price = item.menuItem ? item.menuItem.price : item.customMeal?.totalPrice || 0;
      return { name, quantity: item.quantity, price };
    });

    const record: OrderRecord = {
      id: `order_${Date.now()}`,
      customerName: customerName.trim(),
      email: email.trim(),
      phone: phoneNumber.trim(),
      deliveryType: deliveryType.toLowerCase() as 'delivery' | 'pickup',
      deliveryAddress: deliveryAddress.trim(),
      items: validItems,
      specialInstructions: specialInstructions.trim(),
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    const ok = await submit({
      'Customer Name': customerName,
      Email: email,
      Phone: phoneNumber,
      'Delivery/Pickup': deliveryType,
      'Delivery Address': deliveryAddress,
      'Ordered Items': validItems.map((i) => `${i.name} x${i.quantity}`).join(', '),
      'Special Instructions': specialInstructions,
      _honeypot: '',
      _autoresponse: language === 'en'
        ? `Hi ${customerName},\n\nThank you for your order at Kingstone Restaurant!\n\nItems: ${validItems.map((i) => `${i.name} x${i.quantity}`).join(', ')}\nType: ${deliveryType}\n\nWe will contact you shortly at ${phoneNumber} to confirm.`
        : `Habari ${customerName},\n\nAsante kwa agizo lako katika Kingstone Restaurant!\n\nVitu: ${validItems.map((i) => `${i.name} x${i.quantity}`).join(', ')}\nAina: ${deliveryType === 'Delivery' ? 'Kusafirishiwa' : 'Kuchukua'}\n\nTutawasiliana nawe hivi punde kwa ${phoneNumber}.`,
    });

    if (ok) {
      saveOrder(record);
      onClearCart();
      onClose();
      if (onCheckout) {
        onCheckout();
      }
    }
  };

  const handleWhatsAppCheckout = (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerName || !phoneNumber) {
      alert(language === 'en'
        ? 'Please fill out your Name and Phone Number before checkout.'
        : 'Tafadhali jaza Jina lako na Nambari ya Simu kabla ya kuagiza.');
      return;
    }

    if (deliveryType === 'Delivery' && !deliveryAddress) {
      alert(language === 'en'
        ? 'Please fill out your Delivery Address for delivery orders.'
        : 'Tafadhali jaza Anwani yako ya Usafirishaji kwa maagizo ya usafirishaji.');
      return;
    }

    // Build the formatted order list text
    let orderDetailsText = '';
    cart.forEach((item) => {
      if (item.menuItem) {
        orderDetailsText += `• *${item.menuItem.name}* ×${item.quantity} (KSh ${(item.menuItem.price * item.quantity).toLocaleString()})\n`;
      } else if (item.customMeal) {
        const cm = item.customMeal;
        const extrasNames = cm.extras.length > 0 ? cm.extras.map((ex) => ex.name).join(', ') : (language === 'en' ? 'None' : 'Hakuna');
        orderDetailsText += language === 'en'
          ? `• *[Custom Plate]* ×${item.quantity} (KSh ${(cm.totalPrice * item.quantity).toLocaleString()})\n  └─ *Main:* ${cm.main.name}\n  └─ *Protein:* ${cm.protein.name}\n  └─ *Greens:* ${cm.vegetable.name}\n  └─ *Extras:* ${extrasNames}\n  └─ *Drink:* ${cm.drink.name}\n`
          : `• *[Sahani Maalum]* ×${item.quantity} (KSh ${(cm.totalPrice * item.quantity).toLocaleString()})\n  └─ *Kuu:* ${cm.main.name}\n  └─ *Protini:* ${cm.protein.name}\n  └─ *Mboga:* ${cm.vegetable.name}\n  └─ *Ziada:* ${extrasNames}\n  └─ *Kinywaji:* ${cm.drink.name}\n`;
      }
    });

    // Build WhatsApp Message exactly based on Language
    const whatsappMessage = language === 'en'
      ? `*🍽️ KINGSTONE RESTAURANT - NEW ORDER*
━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 *CUSTOMER DETAILS*
• *Name:* ${customerName}
• *Phone:* ${phoneNumber}
• *Type:* ${deliveryType}
• *Address:* ${deliveryType === 'Delivery' ? deliveryAddress : 'N/A (In-Store Pickup)'}

📦 *ORDER SUMMARY*
${orderDetailsText}
💰 *BILL DETAILS*
• *Total Amount:* *KSh ${overallTotal.toLocaleString()}*

📝 *SPECIAL INSTRUCTIONS*
${specialInstructions || 'None'}
━━━━━━━━━━━━━━━━━━━━━━━━━━
_Thank you for ordering with Kingstone! We are preparing your fresh Kenyan taste._`
      : `*🍽️ REKODI YA AGIZO - KINGSTONE RESTAURANT*
━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 *MAELEZO YA MTEJA*
• *Jina:* ${customerName}
• *Simu:* ${phoneNumber}
• *Aina ya Agizo:* ${deliveryType === 'Delivery' ? 'Kusafirishiwa (Delivery)' : 'Kuchukua Mwenyewe (Pickup)'}
• *Anwani:* ${deliveryType === 'Delivery' ? deliveryAddress : 'N/A (Kuchukua dukani)'}

📦 *MUHTASARI WA AGIZO*
${orderDetailsText}
💰 *MAELEZO YA MALIPO*
• *Jumla Kuu:* *KSh ${overallTotal.toLocaleString()}*

📝 *MAELEKEZO MAALUM*
${specialInstructions || 'Hakuna'}
━━━━━━━━━━━━━━━━━━━━━━━━━━
_Asante kwa kuagiza kutoka Kingstone! Tunatayarisha ladha yako halisi ya Kenya._`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const targetPhoneNumber = '254141930750';
    const whatsappUrl = `https://wa.me/${targetPhoneNumber}?text=${encodedMessage}`;

    // Open WhatsApp URL in a new tab
    window.open(whatsappUrl, '_blank');
    onClearCart();
    onClose();
    if (onCheckout) {
      onCheckout();
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Gray Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 cursor-pointer"
          />

          {/* Sliding Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-[460px] bg-white z-50 shadow-2xl flex flex-col justify-between"
          >
            {/* Header section */}
            <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-charcoal-900 text-white shrink-0">
              <div className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-gold-500" />
                <h3 className="font-sans font-bold text-base tracking-tight text-white uppercase">
                  {language === 'en' ? `Your Order Basket (${cart.length})` : `Kikapu cha Agizo (${cart.length})`}
                </h3>
              </div>
              <div className="flex items-center gap-2">
                {cart.length > 0 && (
                  <button
                    onClick={onClearCart}
                    className="p-1.5 rounded-md hover:bg-white/10 text-gold-500 hover:text-gold-600 transition-colors cursor-pointer text-xs flex items-center gap-1 bg-transparent border-none"
                    title={language === 'en' ? 'Clear All Items' : 'Futa Vyakula Vyote'}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    {language === 'en' ? 'Clear' : 'Futa'}
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer bg-transparent border-none"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Items Container & Checkout Form */}
            <div className="flex-grow overflow-y-auto p-5 space-y-8">
              {cart.length === 0 ? (
                <div className="text-center py-20">
                  <ShoppingBag className="h-16 w-16 text-gold-500 mx-auto mb-4 opacity-40" />
                  <p className="text-charcoal-900 font-bold text-lg">
                    {language === 'en' ? 'Your basket is empty' : 'Kikapu chako kiko tupu'}
                  </p>
                  <p className="text-gray-400 text-xs mt-1 font-light max-w-xs mx-auto">
                    {language === 'en'
                      ? 'Return to our Savor Menu or try our step-by-step custom meal builder to add delicious dishes.'
                      : 'Rudi kwenye Orodha ya Vyakula au jaribu jenereta yetu ya sahani kulingana na ladha yako.'}
                  </p>
                  <button
                    onClick={onClose}
                    className="mt-6 px-6 py-2 bg-gold-500 hover:bg-gold-600 text-charcoal-900 font-semibold rounded-lg text-xs transition-colors cursor-pointer border-none"
                  >
                    {language === 'en' ? 'Continue Browsing' : 'Endelea Kuvinjari'}
                  </button>
                </div>
              ) : (
                <>
                  {/* Cart Items List */}
                  <div className="space-y-4">
                    <h4 className="text-xs uppercase font-bold text-gray-400 tracking-wider">
                      {language === 'en' ? 'Selected Dishes' : 'Vyakula Vilivyochaguliwa'}
                    </h4>
                    <div className="space-y-3">
                      {cart.map((item) => {
                        const title = item.menuItem ? item.menuItem.name : (language === 'en' ? 'Custom Meal Plate' : 'Sahani Maalum ya Mlo');
                        const subtitle = item.menuItem
                          ? item.menuItem.category
                          : (language === 'en'
                              ? `Main: ${item.customMeal?.main.name}, Protein: ${item.customMeal?.protein.name}`
                              : `Kuu: ${item.customMeal?.main.name}, Protini: ${item.customMeal?.protein.name}`);
                        const unitPrice = item.menuItem ? item.menuItem.price : item.customMeal?.totalPrice || 0;
                        const image = item.menuItem
                          ? item.menuItem.image
                          : ABOUT_PAGE.images.tertiary;

                        return (
                          <div
                            key={item.id}
                            className="bg-cream-50 p-3 rounded-2xl border border-gold-500/5 flex gap-3.5 items-center relative group"
                          >
                            {/* Thumbnail */}
                            <div className="w-16 h-16 rounded-xl overflow-hidden bg-gray-200 shrink-0">
                              <img src={image} alt={title} loading="lazy" decoding="async" width="200" height="200" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                            </div>

                            {/* Item Information */}
                            <div className="flex-grow min-w-0">
                              <div className="flex justify-between items-start">
                                <h5 className="font-bold text-xs sm:text-sm text-charcoal-900 leading-tight truncate pr-4">
                                  {title}
                                </h5>
                                <button
                                  onClick={() => onRemoveItem(item.id)}
                                  className="text-gray-400 hover:text-red-500 transition-colors cursor-pointer shrink-0 bg-transparent border-none"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                              <p className="text-[10px] text-gray-400 truncate mt-0.5">{subtitle}</p>
                              
                              <div className="flex justify-between items-center mt-2">
                                <span className="text-xs font-bold text-gold-600">
                                  KSh {(unitPrice * item.quantity).toLocaleString()}
                                </span>
                                
                                {/* Quantity selector */}
                                <div className="flex items-center gap-2 bg-white px-2 py-1 rounded-md border border-gold-500/10">
                                  <button
                                    onClick={() => onUpdateQuantity(item.id, -1)}
                                    className="p-0.5 rounded hover:bg-cream-100 text-gray-500 transition-colors cursor-pointer bg-transparent border-none"
                                  >
                                    <Minus className="h-2.5 w-2.5" />
                                  </button>
                                  <span className="text-xs font-bold text-charcoal-900 w-3 text-center">{item.quantity}</span>
                                  <button
                                    onClick={() => onUpdateQuantity(item.id, 1)}
                                    className="p-0.5 rounded hover:bg-cream-100 text-gray-500 transition-colors cursor-pointer bg-transparent border-none"
                                  >
                                    <Plus className="h-2.5 w-2.5" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Checkout Details Form */}
                  <div className="space-y-4 pt-6 border-t border-gray-100">
                    <h4 className="text-xs uppercase font-bold text-gray-400 tracking-wider">
                      {language === 'en' ? 'Delivery details' : 'Maelezo ya Usafirishaji'}
                    </h4>

                    {/* Customer Name */}
                    <div>
                      <label className="block text-[10px] font-semibold uppercase text-gray-400 tracking-wider mb-1.5">
                        {language === 'en' ? 'Your Name *' : 'Jina Lako *'}
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder={language === 'en' ? 'e.g. David Kiprop' : 'Mfano: David Kiprop'}
                        className="block w-full px-3.5 py-2.5 bg-cream-50 rounded-xl text-xs border border-gold-500/10 focus:outline-none focus:ring-1 focus:ring-gold-500 text-charcoal-900 font-sans"
                      />
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label className="block text-[10px] font-semibold uppercase text-gray-400 tracking-wider mb-1.5">
                        {language === 'en' ? 'Phone Number *' : 'Nambari ya Simu *'}
                      </label>
                      <input
                        type="tel"
                        required
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        placeholder={language === 'en' ? 'e.g. +254 712 345 678' : 'Mfano: +254 712 345 678'}
                        className="block w-full px-3.5 py-2.5 bg-cream-50 rounded-xl text-xs border border-gold-500/10 focus:outline-none focus:ring-1 focus:ring-gold-500 text-charcoal-900 font-sans"
                      />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-[10px] font-semibold uppercase text-gray-400 tracking-wider mb-1.5">
                        {language === 'en' ? 'Email *' : 'Barua Pepe *'}
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="e.g. john@example.com"
                        className="block w-full px-3.5 py-2.5 bg-cream-50 rounded-xl text-xs border border-gold-500/10 focus:outline-none focus:ring-1 focus:ring-gold-500 text-charcoal-900 font-sans"
                      />
                    </div>

                    {/* Order Type Toggle (Delivery vs Pickup) */}
                    <div>
                      <label className="block text-[10px] font-semibold uppercase text-gray-400 tracking-wider mb-1.5">
                        {language === 'en' ? 'Order Fulfilment Type *' : 'Aina ya Uwasilishaji *'}
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        <button
                          type="button"
                          onClick={() => setDeliveryType('Delivery')}
                          className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                            deliveryType === 'Delivery'
                              ? 'bg-gold-500 text-charcoal-900 border-gold-500'
                              : 'bg-white text-gray-500 hover:text-charcoal-900 border-gray-200'
                          }`}
                        >
                          <Truck className="h-3.5 w-3.5" />
                          {language === 'en' ? 'Delivery' : 'Kusafirishiwa'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeliveryType('Pickup')}
                          className={`py-2 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-1.5 border transition-all cursor-pointer ${
                            deliveryType === 'Pickup'
                              ? 'bg-gold-500 text-charcoal-900 border-gold-500'
                              : 'bg-white text-gray-500 hover:text-charcoal-900 border-gray-200'
                          }`}
                        >
                          <Store className="h-3.5 w-3.5" />
                          {language === 'en' ? 'Pickup' : 'Kuchukua'}
                        </button>
                      </div>
                    </div>

                    {/* Delivery Address (conditionally displayed) */}
                    <AnimatePresence initial={false}>
                      {deliveryType === 'Delivery' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <label className="block text-[10px] font-semibold uppercase text-gray-400 tracking-wider mb-1.5">
                            {language === 'en' ? 'Delivery Address *' : 'Anwani ya Kusafirisha *'}
                          </label>
                          <div className="relative">
                            <MapPin className="absolute left-3 top-3 h-3.5 w-3.5 text-gray-400" />
                            <input
                              type="text"
                              required={deliveryType === 'Delivery'}
                              value={deliveryAddress}
                              onChange={(e) => setDeliveryAddress(e.target.value)}
                              placeholder={language === 'en' ? 'e.g. Westlands, Nairobi, Apt 4B' : 'Mfano: Westlands, Nairobi'}
                              className="block w-full pl-9 pr-4 py-2.5 bg-cream-50 rounded-xl text-xs border border-gold-500/10 focus:outline-none focus:ring-1 focus:ring-gold-500 text-charcoal-900 font-sans"
                            />
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Special Instructions */}
                    <div>
                      <label className="block text-[10px] font-semibold uppercase text-gray-400 tracking-wider mb-1.5">
                        {language === 'en' ? 'Special Instructions (Optional)' : 'Maelekezo Maalum (Hiari)'}
                      </label>
                      <textarea
                        rows={2}
                        value={specialInstructions}
                        onChange={(e) => setSpecialInstructions(e.target.value)}
                        placeholder={language === 'en' ? 'e.g. Make it extra spicy, split the order, call upon arrival...' : 'Mfano: Weka viungo vingi zaidi, tafadhali piga simu ukifika...'}
                        className="block w-full px-3.5 py-2 bg-cream-50 rounded-xl text-xs border border-gold-500/10 focus:outline-none focus:ring-1 focus:ring-gold-500 text-charcoal-900 placeholder-gray-400 font-sans"
                      />
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Bottom Total & CTA Section */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-gray-100 bg-cream-50 shrink-0">
                <div className="flex justify-between items-baseline mb-4">
                  <span className="text-gray-500 text-xs uppercase font-bold">
                    {language === 'en' ? 'Estimated Order Total:' : 'Jumla ya Agizo ya Makadirio:'}
                  </span>
                  <span className="text-xl sm:text-2xl font-sans font-bold text-gold-600">
                    KSh {overallTotal.toLocaleString()}
                  </span>
                </div>

                <div className="flex flex-col gap-2">
                  <button
                    onClick={handleOrderNow}
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-gold-500 hover:bg-gold-600 disabled:opacity-60 disabled:cursor-not-allowed text-charcoal-900 font-bold rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer text-xs sm:text-sm uppercase tracking-wider border-none"
                  >
                    {isSubmitting ? (
                      <><Loader2 className="h-4 w-4 animate-spin" /> {language === 'en' ? 'Sending...' : 'Inatuma...'}</>
                    ) : (
                      <><ShoppingBag className="h-4.5 w-4.5" /> {language === 'en' ? 'Order Now' : 'Agiza Sasa'}</>
                    )}
                  </button>

                  <button
                    onClick={handleWhatsAppCheckout}
                    disabled={!customerName || !phoneNumber || (deliveryType === 'Delivery' && !deliveryAddress)}
                    className="w-full py-3.5 bg-[#25D366] hover:bg-[#20ba5a] disabled:opacity-40 text-white font-bold rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer text-xs sm:text-sm uppercase tracking-wider border-none"
                  >
                    <MessageSquare className="h-4.5 w-4.5" />
                    {language === 'en' ? 'Order via WhatsApp' : 'Agiza kupitia WhatsApp'}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
