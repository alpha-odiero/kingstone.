import React, { useState } from 'react';
import { ShoppingBag, Loader2, CheckCircle2, ArrowRight, Utensils } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import toast from 'react-hot-toast';
import { Language, TRANSLATIONS } from '../translations';
import { useWeb3Form } from '../hooks/useWeb3Form';
import { OrderRecord } from '../types';
import { saveOrder } from '../utils/adminData';
import { buildWhatsAppMessage, openWhatsApp, ORDER_WEB3FORMS_ACCESS_KEY } from '../utils/web3forms';

interface OrderPageProps {
  language: Language;
}

interface OrderItemEntry {
  name: string;
  quantity: number;
  price: number;
}

export default function OrderPage({ language }: OrderPageProps) {
  const t = TRANSLATIONS[language];

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryType, setDeliveryType] = useState<'delivery' | 'pickup'>('pickup');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [items, setItems] = useState<OrderItemEntry[]>([{ name: '', quantity: 1, price: 0 }]);
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [showWhatsApp, setShowWhatsApp] = useState(false);

  const { isSubmitting, submit } = useWeb3Form({
    subject: language === 'en' ? 'New Order - Kingstone Restaurant' : 'Agizo Jipya - Kingstone Restaurant',
    fromName: customerName || 'Customer',
    successMessage: t.orderSuccess,
    errorMessage: 'Something went wrong. Please try again.',
    accessKey: ORDER_WEB3FORMS_ACCESS_KEY,
  });

  const handleItemChange = (index: number, field: keyof OrderItemEntry, value: string | number) => {
    setItems((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  const addItem = () => {
    setItems((prev) => [...prev, { name: '', quantity: 1, price: 0 }]);
  };

  const removeItem = (index: number) => {
    if (items.length > 1) {
      setItems((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const validate = (): boolean => {
    if (!customerName.trim()) {
      toast.error(language === 'en' ? 'Please enter your name.' : 'Tafadhali ingiza jina lako.');
      return false;
    }
    if (!email.trim()) {
      toast.error(language === 'en' ? 'Please enter your email.' : 'Tafadhali ingiza barua pepe yako.');
      return false;
    }
    if (!phone.trim()) {
      toast.error(language === 'en' ? 'Please enter your phone number.' : 'Tafadhali ingiza nambari yako ya simu.');
      return false;
    }
    if (deliveryType === 'delivery' && !deliveryAddress.trim()) {
      toast.error(language === 'en' ? 'Please enter your delivery address.' : 'Tafadhali ingiza anwani yako ya usafirishaji.');
      return false;
    }
    const validItems = items.filter((i) => i.name.trim());
    if (validItems.length === 0) {
      toast.error(language === 'en' ? 'Please add at least one item.' : 'Tafadhali ongeza angalau kitu kimoja.');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const validItems = items.filter((i) => i.name.trim());

    const record: OrderRecord = {
      id: `order_${Date.now()}`,
      customerName: customerName.trim(),
      email: email.trim(),
      phone: phone.trim(),
      deliveryType,
      deliveryAddress: deliveryAddress.trim(),
      items: validItems,
      specialInstructions: specialInstructions.trim(),
      status: 'new',
      createdAt: new Date().toISOString(),
    };

    const ok = await submit({
      'Customer Name': customerName,
      Email: email,
      Phone: phone,
      'Delivery/Pickup': deliveryType === 'delivery' ? 'Delivery' : 'Pickup',
      'Delivery Address': deliveryAddress,
      'Ordered Items': validItems.map((i) => `${i.name} x${i.quantity}`).join(', '),
      'Special Instructions': specialInstructions,
      _honeypot: '',
      _autoresponse: language === 'en'
        ? `Hi ${customerName},\n\nThank you for your order at Kingstone Restaurant!\n\nItems: ${validItems.map((i) => `${i.name} x${i.quantity}`).join(', ')}\nType: ${deliveryType === 'delivery' ? 'Delivery' : 'Pickup'}\n\nWe will contact you shortly at ${phone} to confirm.`
        : `Habari ${customerName},\n\nAsante kwa agizo lako katika Kingstone Restaurant!\n\nVitu: ${validItems.map((i) => `${i.name} x${i.quantity}`).join(', ')}\nAina: ${deliveryType === 'delivery' ? 'Usafirishaji' : 'Kuchukua'}\n\nTutawasiliana nawe hivi punde kwa ${phone}.`,
    });

    if (ok) {
      saveOrder(record);
      setIsSuccess(true);
      setShowWhatsApp(true);
    }
  };

  const handleWhatsApp = () => {
    const msg = buildWhatsAppMessage({
      customerName,
      phone,
      deliveryType,
      deliveryAddress,
      items: items.filter((i) => i.name.trim()),
      specialInstructions,
    });
    openWhatsApp(msg);
  };

  const handleReset = () => {
    setCustomerName('');
    setEmail('');
    setPhone('');
    setDeliveryType('pickup');
    setDeliveryAddress('');
    setItems([{ name: '', quantity: 1, price: 0 }]);
    setSpecialInstructions('');
    setIsSuccess(false);
    setShowWhatsApp(false);
  };

  return (
    <section id="order" className="py-24 bg-cream-50 scroll-mt-16 relative overflow-hidden min-h-screen">
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold-500/5 rounded-full filter blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-forest-700/5 rounded-full filter blur-3xl" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-base text-gold-600 font-semibold tracking-widest uppercase">
            <Utensils className="h-4 w-4 inline mr-2" />
            {language === 'en' ? 'Order Online' : 'Agiza Mtandaoni'}
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-sans font-bold text-charcoal-900 tracking-tight">
            {t.orderTitle}
          </p>
          <div className="mt-4 w-12 h-1 bg-gold-500 mx-auto rounded-full" />
          <p className="mt-4 text-gray-500 font-light text-sm sm:text-base">
            {t.orderPara}
          </p>
        </div>

        <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-gold-500/10">
          <form onSubmit={handleSubmit} className="p-8 sm:p-10 space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label className="block text-xs font-semibold uppercase text-gray-500 tracking-wider mb-2">
                  {t.orderFormName} *
                </label>
                <input
                  type="text"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder={language === 'en' ? 'e.g. John Doe' : 'Mfano: John Doe'}
                  className="block w-full px-4 py-3 bg-cream-50 rounded-xl text-sm border border-gold-500/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-charcoal-900 placeholder-gray-400 font-sans"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-gray-500 tracking-wider mb-2">
                  {t.orderFormEmail} *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. john@example.com"
                  className="block w-full px-4 py-3 bg-cream-50 rounded-xl text-sm border border-gold-500/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-charcoal-900 placeholder-gray-400 font-sans"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-gray-500 tracking-wider mb-2">
                  {t.orderFormPhone} *
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. +254 712 345 678"
                  className="block w-full px-4 py-3 bg-cream-50 rounded-xl text-sm border border-gold-500/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-charcoal-900 placeholder-gray-400 font-sans"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase text-gray-500 tracking-wider mb-2">
                  {language === 'en' ? 'Delivery Type' : 'Aina ya Usafirishaji'} *
                </label>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setDeliveryType('pickup')}
                    className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                      deliveryType === 'pickup'
                        ? 'bg-gold-500 text-charcoal-900 shadow-md'
                        : 'bg-cream-50 text-gray-500 border border-gold-500/10 hover:border-gold-500/30'
                    }`}
                  >
                    {t.orderFormPickup}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryType('delivery')}
                    className={`flex-1 py-3 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                      deliveryType === 'delivery'
                        ? 'bg-gold-500 text-charcoal-900 shadow-md'
                        : 'bg-cream-50 text-gray-500 border border-gold-500/10 hover:border-gold-500/30'
                    }`}
                  >
                    {t.orderFormDelivery}
                  </button>
                </div>
              </div>
            </div>

            {deliveryType === 'delivery' && (
              <div>
                <label className="block text-xs font-semibold uppercase text-gray-500 tracking-wider mb-2">
                  {t.orderFormAddress} *
                </label>
                <input
                  type="text"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder={language === 'en' ? 'e.g. 123 Kenyatta Avenue, Nairobi' : 'Mfano: 123 Kenyatta Avenue, Nairobi'}
                  className="block w-full px-4 py-3 bg-cream-50 rounded-xl text-sm border border-gold-500/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-charcoal-900 placeholder-gray-400 font-sans"
                />
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase text-gray-500 tracking-wider mb-2">
                {t.orderFormItems} *
              </label>
              {items.map((item, index) => (
                <div key={index} className="flex gap-3 mb-3 items-start">
                  <div className="flex-1">
                    <input
                      type="text"
                      value={item.name}
                      onChange={(e) => handleItemChange(index, 'name', e.target.value)}
                      placeholder={language === 'en' ? `Item ${index + 1} name` : `Jina la kitu ${index + 1}`}
                      className="block w-full px-4 py-3 bg-cream-50 rounded-xl text-sm border border-gold-500/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-charcoal-900 placeholder-gray-400 font-sans"
                    />
                  </div>
                  <div className="w-24">
                    <input
                      type="number"
                      min="1"
                      value={item.quantity}
                      onChange={(e) => handleItemChange(index, 'quantity', parseInt(e.target.value) || 1)}
                      className="block w-full px-3 py-3 bg-cream-50 rounded-xl text-sm border border-gold-500/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-charcoal-900 font-sans text-center"
                    />
                  </div>
                  {items.length > 1 && (
                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      className="px-3 py-3 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors cursor-pointer text-sm font-bold"
                    >
                      X
                    </button>
                  )}
                </div>
              ))}
              <button
                type="button"
                onClick={addItem}
                className="mt-2 text-sm text-gold-600 hover:text-gold-700 font-semibold cursor-pointer bg-transparent border-none"
              >
                + {language === 'en' ? 'Add another item' : 'Ongeza kitu kingine'}
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-gray-500 tracking-wider mb-2">
                {t.orderFormInstructions}
              </label>
              <textarea
                rows={3}
                value={specialInstructions}
                onChange={(e) => setSpecialInstructions(e.target.value)}
                placeholder={language === 'en' ? 'e.g. Extra spicy, no onions...' : 'Mfano: Spicy zaidi, bila vitunguu...'}
                className="block w-full px-4 py-3 bg-cream-50 rounded-xl text-sm border border-gold-500/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-charcoal-900 placeholder-gray-400 font-sans"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-gold-500 hover:bg-gold-600 disabled:opacity-60 disabled:cursor-not-allowed text-charcoal-900 font-bold rounded-xl transition-all duration-200 shadow-lg text-sm uppercase tracking-wider cursor-pointer flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <><Loader2 className="h-4 w-4 animate-spin" /> {t.orderBtnSending}</>
              ) : (
                <><ShoppingBag className="h-4 w-4" /> {t.orderBtnSubmit}</>
              )}
            </button>
          </form>
        </div>

        <AnimatePresence>
          {isSuccess && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-charcoal-900/90 z-50 flex items-center justify-center p-4"
              onClick={handleReset}
            >
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl border border-gold-500/20 text-center relative overflow-hidden"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="h-10 w-10 animate-bounce" />
                </div>

                <h4 className="text-2xl font-sans font-bold text-charcoal-900">
                  {language === 'en' ? 'Order Placed Successfully!' : 'Agizo Limesajiliwa!'}
                </h4>
                <p className="text-gray-500 text-xs sm:text-sm font-light mt-2">
                  {language === 'en'
                    ? 'Your order has been received. We will contact you shortly to confirm.'
                    : 'Agizo lako limepokelewa. Tutawasiliana nawe hivi punde.'}
                </p>

                {showWhatsApp && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mt-6"
                  >
                    <button
                      onClick={handleWhatsApp}
                      className="w-full py-4 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold rounded-xl transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer text-sm uppercase tracking-wider shadow-lg"
                    >
                      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                      </svg>
                      <span>{t.orderWhatsappBtn}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </motion.div>
                )}

                <button
                  onClick={handleReset}
                  className="mt-4 w-full py-3 bg-charcoal-900 hover:bg-gold-500 hover:text-charcoal-900 text-white font-bold rounded-lg text-xs tracking-wider transition-colors cursor-pointer border-none"
                >
                  {language === 'en' ? 'Place Another Order' : 'Weka Agizo Jingine'}
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
