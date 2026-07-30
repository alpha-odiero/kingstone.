import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, MessageSquare, CheckCircle, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import toast from 'react-hot-toast';
import { ABOUT_PAGE } from '../data';
import { Language, TRANSLATIONS } from '../translations';
import { useWeb3Form } from '../hooks/useWeb3Form';
import { CONTACT_WEB3FORMS_ACCESS_KEY } from '../utils/web3forms';

interface ContactSectionProps {
  language: Language;
}

export default function ContactSection({ language }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [isSuccess, setIsSuccess] = useState(false);

  const t = TRANSLATIONS[language];

  const { isSubmitting, submit } = useWeb3Form({
    subject: language === 'en' ? 'Contact Inquiry - Kingstone Restaurant' : 'Maswali - Kingstone Restaurant',
    fromName: formData.name || 'Guest',
    successMessage: language === 'en' ? 'Message sent successfully.' : 'Ujumbe umetumwa kwa mafanikio.',
    errorMessage: 'Something went wrong. Please try again.',
    accessKey: CONTACT_WEB3FORMS_ACCESS_KEY,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error(language === 'en'
        ? 'Please fill out all mandatory fields before sending your message.'
        : 'Tafadhali jaza sehemu zote za lazima kabla ya kutuma ujumbe wako.');
      return;
    }

    const ok = await submit({
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
      _honeypot: '',
    });

    if (ok) {
      setIsSuccess(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }
  };

  return (
    <section id="contact" className="py-24 bg-cream-50 scroll-mt-16 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-gold-600 font-semibold tracking-widest uppercase">
            {language === 'en' ? 'The Sanctuary Gates' : 'Milango ya Kingstone'}
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-sans font-bold text-charcoal-900 tracking-tight">
            {t.contactTitle}
          </p>
          <div className="mt-4 w-12 h-1 bg-gold-500 mx-auto rounded-full"></div>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: Details & Map (Spans 5 Columns) */}
          <div className="lg:col-span-5 space-y-8">
            {/* Quick Cards */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gold-500/10 space-y-6">
              <h3 className="text-lg font-sans font-bold text-charcoal-900 border-b border-gray-100 pb-3">
                {language === 'en' ? 'Corporate Headquarters' : 'Makao Makuu ya Kampuni'}
              </h3>

              <div className="space-y-4">
                <a 
                  href="https://maps.app.goo.gl/yhsFEPxkUPGELPEC9"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex gap-4 items-start group/addr"
                >
                  <div className="w-10 h-10 bg-gold-500/10 text-gold-600 rounded-lg flex items-center justify-center shrink-0 group-hover/addr:bg-gold-500 group-hover/addr:text-charcoal-900 transition-all duration-300">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase text-gray-400 tracking-wider">
                      {language === 'en' ? 'Our Address' : 'Anwani Yetu'}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-charcoal-900 group-hover/addr:text-gold-600 transition-colors duration-200 underline decoration-gold-500/30 group-hover/addr:decoration-gold-500">
                      Kingstone Tower, 3rd Floor, Kimathi Street, Nairobi Central, Kenya
                    </p>
                  </div>
                </a>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-gold-500/10 text-gold-600 rounded-lg flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase text-gray-400 tracking-wider">
                      {language === 'en' ? 'Hotlines' : 'Simu za Dharura'}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-charcoal-900">
                      +254 141 930 750 ({language === 'en' ? 'WhatsApp / Call' : 'WhatsApp / Piga'})
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 bg-gold-500/10 text-gold-600 rounded-lg flex items-center justify-center shrink-0">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold uppercase text-gray-400 tracking-wider">
                      {language === 'en' ? 'E-mail Support' : 'Barua Pepe'}
                    </h4>
                    <p className="mt-1 text-sm font-medium text-charcoal-900">
                      reservations@kingstone.co.ke
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="bg-charcoal-900 text-white rounded-3xl p-6 sm:p-8 shadow-md border border-gold-500/20">
              <h3 className="text-lg font-sans font-bold text-gold-500 border-b border-white/10 pb-3 flex items-center gap-2">
                <Clock className="h-5 w-5 text-gold-500" />
                {language === 'en' ? 'Operating Hours' : 'Saa za Kazi'}
              </h3>
              <div className="mt-4 space-y-3 text-xs sm:text-sm font-light">
                <div className="flex justify-between">
                  <span className="text-gray-400">{language === 'en' ? 'Monday — Thursday:' : 'Jumatatu — Alhamisi:'}</span>
                  <span className="font-semibold text-white">
                    {language === 'en' ? '10:00 AM — 10:00 PM' : 'Saa 4:00 Asubuhi — Saa 4:00 Usiku'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">{language === 'en' ? 'Friday — Saturday:' : 'Ijumaa — Jumamosi:'}</span>
                  <span className="font-semibold text-gold-500">
                    {language === 'en' ? '10:00 AM — 12:00 Midnight' : 'Saa 4:00 Asubuhi — Saa 6:00 Usiku'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">{language === 'en' ? 'Sunday & Public Holidays:' : 'Jumapili & Likizo Kuu:'}</span>
                  <span className="font-semibold text-white">
                    {language === 'en' ? '11:00 AM — 9:00 PM' : 'Saa 5:00 Asubuhi — Saa 3:00 Usiku'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT: Contact Form & Map placeholder (Spans 7 Columns) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Email Contact Form */}
            <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gold-500/10">
              <h3 className="text-lg font-sans font-bold text-charcoal-900 mb-6 border-b border-gray-100 pb-3">
                {language === 'en' ? 'Send Direct Inquiry' : 'Tuma Ujumbe wa Moja kwa Moja'}
              </h3>

              <AnimatePresence mode="wait">
                {isSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="p-8 text-center bg-emerald-50 rounded-2xl border border-emerald-500/10"
                  >
                    <CheckCircle className="h-12 w-12 text-emerald-600 mx-auto mb-4 animate-bounce" />
                    <h4 className="text-lg font-bold text-charcoal-900">
                      {language === 'en' ? 'Message Delivered Successfully!' : 'Ujumbe Umewasilishwa Kikamilifu!'}
                    </h4>
                    <p className="text-xs text-gray-500 mt-2 max-w-sm mx-auto font-light leading-relaxed">
                      {language === 'en'
                        ? 'Thank you for contacting Kingstone Restaurant. Our hospitality relations team will respond to your email at reservations@kingstone.co.ke within 1 hour.'
                        : 'Asante kwa kuwasiliana na Kingstone Restaurant. Timu yetu itakujibu kupitia reservations@kingstone.co.ke ndani ya saa 1.'}
                    </p>
                    <button
                      onClick={() => setIsSuccess(false)}
                      className="mt-6 px-6 py-2 bg-charcoal-900 hover:bg-gold-500 hover:text-charcoal-900 text-white font-semibold rounded-lg text-xs tracking-wider transition-colors cursor-pointer border-none"
                    >
                      {language === 'en' ? 'Send Another Message' : 'Tuma Ujumbe Mwingine'}
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold uppercase text-gray-500 tracking-wider mb-2">
                          {language === 'en' ? 'Your Name *' : 'Jina Lako *'}
                        </label>
                        <input
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder={language === 'en' ? 'e.g. Ali Hassan' : 'Mfano: Ali Hassan'}
                          className="block w-full px-4 py-3 bg-cream-50 rounded-xl text-xs border border-gold-500/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-charcoal-900 placeholder-gray-400 font-sans"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase text-gray-500 tracking-wider mb-2">
                          {language === 'en' ? 'Email Address *' : 'Anwani ya Barua Pepe *'}
                        </label>
                        <input
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder={language === 'en' ? 'e.g. hassan@example.com' : 'Mfano: hassan@example.com'}
                          className="block w-full px-4 py-3 bg-cream-50 rounded-xl text-xs border border-gold-500/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-charcoal-900 placeholder-gray-400 font-sans"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase text-gray-500 tracking-wider mb-2">
                        {language === 'en' ? 'Subject' : 'Mada'}
                      </label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder={language === 'en' ? 'e.g. Wedding Catering Services' : 'Mfano: Huduma za Chakula cha Harusi'}
                        className="block w-full px-4 py-3 bg-cream-50 rounded-xl text-xs border border-gold-500/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-charcoal-900 placeholder-gray-400 font-sans"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase text-gray-500 tracking-wider mb-2">
                        {language === 'en' ? 'Message Content *' : 'Ujumbe Lako *'}
                      </label>
                      <textarea
                        name="message"
                        required
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder={language === 'en' ? 'Detail your inquiry here...' : 'Eleza kwa kina hitaji lako hapa...'}
                        className="block w-full px-4 py-3 bg-cream-50 rounded-xl text-xs border border-gold-500/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-charcoal-900 placeholder-gray-400 font-sans"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3 bg-gold-500 hover:bg-gold-600 disabled:opacity-60 disabled:cursor-not-allowed text-charcoal-900 font-bold rounded-xl shadow-md transition-all duration-200 text-xs tracking-wider uppercase flex items-center justify-center gap-1.5 cursor-pointer border-none"
                    >
                      {isSubmitting ? (
                        <><Loader2 className="h-4 w-4 animate-spin" /> {language === 'en' ? 'Sending...' : 'Inatuma...'}</>
                      ) : (
                        <><Send className="h-4 w-4" /> {language === 'en' ? 'Send Direct Inquiry' : 'Tuma Ombi la Moja kwa Moja'}</>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>

            {/* Google Map Stylized Placeholder */}
            <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gold-500/10 p-4">
              <div className="flex items-center justify-between mb-3 text-xs uppercase tracking-widest font-bold text-gray-400">
                <span>📍 {language === 'en' ? 'Live Google Maps Location' : 'Eneo la Moja kwa Moja la Google Maps'}</span>
                <span className="text-gold-500">1.2864° S, 36.8219° E</span>
              </div>
              
              <a 
                href="https://maps.app.goo.gl/yhsFEPxkUPGELPEC9" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="relative aspect-[21/9] rounded-2xl bg-charcoal-900 overflow-hidden flex items-center justify-center group block transition-all duration-300 hover:scale-[1.01] hover:shadow-lg"
              >
                {/* Simulated high-end dark map visual */}
                <div className="absolute inset-0 opacity-40 group-hover:opacity-50 transition-opacity duration-300">
                  <img
                    src={ABOUT_PAGE.images.tertiary}
                    alt="Map styling visual"
                    loading="lazy"
                    decoding="async"
                    width="1200"
                    height="800"
                    className="w-full h-full object-cover filter grayscale contrast-125 group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                {/* Coordinates Pin details */}
                <div className="relative z-10 text-center p-4">
                  <div className="w-10 h-10 bg-gold-500 rounded-full flex items-center justify-center mx-auto shadow-xl group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="h-5 w-5 text-charcoal-900" />
                  </div>
                  <h4 className="text-white font-bold text-xs mt-3 uppercase tracking-wider group-hover:text-gold-500 transition-colors duration-300">Kingstone Tower</h4>
                  <p className="text-[10px] text-gray-300 font-light mt-0.5">
                    Kimathi Street, Nairobi Central, Kenya
                  </p>
                </div>
                <div className="absolute bottom-3 left-3 bg-black/70 px-2.5 py-1 rounded text-[9px] font-mono text-gold-500 tracking-wider">
                  {language === 'en' ? 'Nairobi CBD • Tap to open Google Maps' : 'Nairobi CBD • Gusa kufungua Google Maps'}
                </div>
                <div className="absolute top-3 right-3 bg-gold-500 text-charcoal-900 px-2.5 py-1 rounded-lg text-[9px] font-bold uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-md">
                  {language === 'en' ? 'Open Map' : 'Fungua Ramani'}
                </div>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
