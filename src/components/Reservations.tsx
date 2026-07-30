import React, { useState, useCallback } from 'react';
import { Calendar, Users, Clock, GlassWater, Crown, CheckCircle2, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import toast from 'react-hot-toast';
import { ReservationData, ReservationRecord } from '../types';
import { ABOUT_PAGE } from '../data';
import { Language, TRANSLATIONS } from '../translations';
import { useWeb3Form } from '../hooks/useWeb3Form';
import { saveReservation } from '../utils/adminData';
import Confetti from './Confetti';

interface ReservationsProps {
  language: Language;
}

export default function Reservations({ language }: ReservationsProps) {
  const [formData, setFormData] = useState<ReservationData>({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '18:00',
    guests: 2,
    occasion: 'None',
    specialRequests: '',
  });

  const [isSuccess, setIsSuccess] = useState(false);

  const t = TRANSLATIONS[language];

  const { isSubmitting, submit } = useWeb3Form({
    subject: language === 'en' ? 'New Reservation - Kingstone Restaurant' : 'Uhifadhi Mpya - Kingstone Restaurant',
    fromName: formData.name || 'Guest',
    successMessage: 'Reservation submitted successfully.',
    errorMessage: 'Something went wrong. Please try again.',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === 'guests' ? parseInt(value, 10) : value,
    });
  };

  const handleReset = useCallback(() => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      date: '',
      time: '18:00',
      guests: 2,
      occasion: 'None',
      specialRequests: '',
    });
    setIsSuccess(false);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.phone || !formData.email || !formData.date) {
      toast.error(language === 'en' 
        ? 'Please fill out all mandatory fields before booking.' 
        : 'Tafadhali jaza sehemu zote za lazima kabla ya kuhifadhi.');
      return;
    }

    const record: ReservationRecord = {
      id: `res_${Date.now()}`,
      ...formData,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    const ok = await submit({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      'Reservation Date': formData.date,
      'Reservation Time': formData.time,
      'Number of Guests': formData.guests,
      'Special Requests': formData.specialRequests,
      _honeypot: '',
      _autoresponse: language === 'en'
        ? `Thank you ${formData.name} for your reservation at Kingstone Restaurant!\n\nDate: ${formData.date}\nTime: ${formData.time}\nGuests: ${formData.guests}\n\nWe look forward to serving you.`
        : `Asante ${formData.name} kwa uhifadhi wako katika Kingstone Restaurant!\n\nTarehe: ${formData.date}\nSaa: ${formData.time}\nWageni: ${formData.guests}\n\nTunatarajia kukuhudumia.`,
    });

    if (ok) {
      saveReservation(record);
      setIsSuccess(true);
    }
  };

  return (
    <section id="reservations" className="py-24 bg-cream-50 scroll-mt-16 relative overflow-hidden">
      
      {/* Background Graphic Accents */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-500/5 rounded-full filter blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-forest-700/5 rounded-full filter blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-gold-600 font-semibold tracking-widest uppercase">
            {language === 'en' ? 'The Sovereign Table' : 'Meza ya Kifalme'}
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-sans font-bold text-charcoal-900 tracking-tight">
            {t.resTitle}
          </p>
          <div className="mt-4 w-12 h-1 bg-gold-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-500 font-light text-sm sm:text-base">
            {t.resPara}
          </p>
        </div>

        {/* Form Container */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl overflow-hidden shadow-xl border border-gold-500/10 grid grid-cols-1 md:grid-cols-5">
          {/* Information Column (Spans 2 on desktop) */}
          <div className="md:col-span-2 bg-charcoal-900 text-white p-8 sm:p-10 flex flex-col justify-between relative">
            {/* Background Texture Overlay */}
            <div className="absolute inset-0 opacity-10">
              <img
                src={ABOUT_PAGE.images.tertiary}
                alt="Dining Hall background"
                loading="lazy"
                decoding="async"
                width="1920"
                height="1080"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="relative z-10">
              <h3 className="text-xl font-sans font-bold text-gold-500 tracking-tight flex items-center gap-2">
                <Crown className="h-5 w-5 text-gold-500" />
                {language === 'en' ? 'Dine with Majesty' : 'Kula kwa Kifalme'}
              </h3>
              <p className="mt-4 text-xs sm:text-sm text-gray-300 font-light leading-relaxed">
                {language === 'en'
                  ? 'We accommodate up to 150 guests simultaneously. If you have extremely complex needs (large wedding banquets, exclusive corporate events), please reach out directly via our hotlines.'
                  : 'Tunaweza kubeba hadi wageni 150 kwa pamoja. Ikiwa una mahitaji makubwa au maalum kama harusi au mikutano ya kampuni, tafadhali wasiliana nasi moja kwa moja kwa simu zetu.'}
              </p>

              <div className="mt-8 space-y-4 text-xs sm:text-sm text-gray-400 font-light">
                <p className="flex items-center gap-3">
                  <Clock className="h-4.5 w-4.5 text-gold-500 shrink-0" />
                  {language === 'en' ? 'Lunch: 11:30 AM — 3:00 PM' : 'Mchana: Saa 5:30 Asubuhi — Saa 9:00 Alasiri'}
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="h-4.5 w-4.5 text-gold-500 shrink-0" />
                  {language === 'en' ? 'Dinner: 5:30 PM — 11:00 PM' : 'Jioni: Saa 11:30 Jioni — Saa 5:00 Usiku'}
                </p>
                <p className="flex items-center gap-3">
                  <Users className="h-4.5 w-4.5 text-gold-500 shrink-0" />
                  {language === 'en' ? 'Private Boardroom Available' : 'Chumba Binafsi cha Mikutano Kipo'}
                </p>
              </div>
            </div>

            <div className="relative z-10 mt-12 pt-6 border-t border-white/10 text-[10px] text-gold-500 uppercase tracking-widest font-bold">
              • {language === 'en' ? 'Call:' : 'Piga Simu:'} +254 141 930 750
            </div>
          </div>

          {/* Input Form Column (Spans 3 on desktop) */}
          <div className="md:col-span-3 p-8 sm:p-10 relative">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Name */}
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-500 tracking-wider mb-2">
                    {language === 'en' ? 'Full Name *' : 'Jina Kamili *'}
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={language === 'en' ? 'e.g. Grace Wanjiku' : 'Mfano: Grace Wanjiku'}
                    className="block w-full px-4 py-3 bg-cream-50 rounded-xl text-sm border border-gold-500/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-charcoal-900 placeholder-gray-400 font-sans"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-500 tracking-wider mb-2">
                    {language === 'en' ? 'Phone Number *' : 'Nambari ya Simu *'}
                  </label>
                  <input
                    type="text"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="e.g. +254 712 345 678"
                    className="block w-full px-4 py-3 bg-cream-50 rounded-xl text-sm border border-gold-500/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-charcoal-900 placeholder-gray-400 font-sans"
                  />
                </div>

                {/* Email */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase text-gray-500 tracking-wider mb-2">
                    {language === 'en' ? 'Email Address *' : 'Anwani ya Barua Pepe *'}
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="e.g. grace@gmail.com"
                    className="block w-full px-4 py-3 bg-cream-50 rounded-xl text-sm border border-gold-500/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-charcoal-900 placeholder-gray-400 font-sans"
                  />
                </div>

                {/* Date */}
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-500 tracking-wider mb-2">
                    {language === 'en' ? 'Date *' : 'Tarehe *'}
                  </label>
                  <input
                    type="date"
                    name="date"
                    required
                    value={formData.date}
                    onChange={handleChange}
                    className="block w-full px-4 py-3 bg-cream-50 rounded-xl text-sm border border-gold-500/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-charcoal-900 font-sans"
                  />
                </div>

                {/* Time */}
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-500 tracking-wider mb-2">
                    {language === 'en' ? 'Time *' : 'Saa *'}
                  </label>
                  <select
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="block w-full px-4 py-3 bg-cream-50 rounded-xl text-sm border border-gold-500/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-charcoal-900 font-sans"
                  >
                    <option value="12:00">12:00 PM ({language === 'en' ? 'Lunch' : 'Mchana'})</option>
                    <option value="13:00">1:00 PM ({language === 'en' ? 'Lunch' : 'Mchana'})</option>
                    <option value="14:00">2:00 PM ({language === 'en' ? 'Lunch' : 'Mchana'})</option>
                    <option value="18:00">6:00 PM ({language === 'en' ? 'Dinner' : 'Jioni'})</option>
                    <option value="19:00">7:00 PM ({language === 'en' ? 'Dinner' : 'Jioni'})</option>
                    <option value="20:00">8:00 PM ({language === 'en' ? 'Dinner' : 'Jioni'})</option>
                    <option value="21:00">9:00 PM ({language === 'en' ? 'Dinner' : 'Jioni'})</option>
                  </select>
                </div>

                {/* Guests */}
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-500 tracking-wider mb-2">
                    {language === 'en' ? 'Number of Guests *' : 'Idadi ya Wageni *'}
                  </label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    className="block w-full px-4 py-3 bg-cream-50 rounded-xl text-sm border border-gold-500/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-charcoal-900 font-sans"
                  >
                    <option value="1">1 {language === 'en' ? 'Person' : 'Mtu'}</option>
                    <option value="2">2 {language === 'en' ? 'People' : 'Watu'}</option>
                    <option value="3">3 {language === 'en' ? 'People' : 'Watu'}</option>
                    <option value="4">4 {language === 'en' ? 'People' : 'Watu'}</option>
                    <option value="5">5 {language === 'en' ? 'People' : 'Watu'}</option>
                    <option value="6">6+ {language === 'en' ? 'People' : 'Watu'}</option>
                    <option value="10">10+ ({language === 'en' ? 'Large Group' : 'Kikundi Kikubwa'})</option>
                  </select>
                </div>

                {/* Occasion */}
                <div>
                  <label className="block text-xs font-semibold uppercase text-gray-500 tracking-wider mb-2">
                    {language === 'en' ? 'Special Occasion' : 'Sherehe Maalum'}
                  </label>
                  <select
                    name="occasion"
                    value={formData.occasion}
                    onChange={handleChange}
                    className="block w-full px-4 py-3 bg-cream-50 rounded-xl text-sm border border-gold-500/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-charcoal-900 font-sans"
                  >
                    <option value="None">{language === 'en' ? 'No Occasion' : 'Hakuna Sherehe'}</option>
                    <option value="Birthday">{language === 'en' ? 'Birthday Celebration' : 'Sherehe ya Siku ya Kuzaliwa'}</option>
                    <option value="Anniversary">{language === 'en' ? 'Anniversary Dinner' : 'Chakula cha Kumbukumbu'}</option>
                    <option value="Date">{language === 'en' ? 'Romantic Date Night' : 'Usiku wa Wapendanao'}</option>
                    <option value="Business">{language === 'en' ? 'Business Discussion' : 'Mkutano wa Kibiashara'}</option>
                    <option value="Family">{language === 'en' ? 'Family Togetherness' : 'Mkusanyiko wa Familia'}</option>
                  </select>
                </div>

                {/* Special Requests */}
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold uppercase text-gray-500 tracking-wider mb-2">
                    {language === 'en' ? 'Special Requests (Optional)' : 'Mahitaji Maalum (Si Lazima)'}
                  </label>
                  <textarea
                    name="specialRequests"
                    rows={3}
                    value={formData.specialRequests}
                    onChange={handleChange}
                    placeholder={language === 'en' 
                      ? "e.g. Window seat if possible, vegetarian arrangements, wheel-chair accessibility requirement..."
                      : "Mfano: Meza karibu na dirisha, chakula cha mboga mboga pekee, ufikiaji wa kiti cha magurudumu..."}
                    className="block w-full px-4 py-3 bg-cream-50 rounded-xl text-sm border border-gold-500/10 focus:outline-none focus:ring-2 focus:ring-gold-500/30 text-charcoal-900 placeholder-gray-400 font-sans"
                  />
                </div>

              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-gold-500 hover:bg-gold-600 disabled:opacity-60 disabled:cursor-not-allowed text-charcoal-900 font-bold rounded-xl transition-all duration-200 shadow-lg text-sm uppercase tracking-wider cursor-pointer flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <><Loader2 className="h-4 w-4 animate-spin" /> {language === 'en' ? 'Sending Reservation...' : 'Inatuma Uhifadhi...'}</>
                ) : (language === 'en' ? 'Confirm Table Booking' : 'Thibitisha Uwekaji Akiba')}
              </button>
            </form>
          </div>
        </div>

        {/* BOOKING SUCCESS MODAL */}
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
                {/* Celebratory Premium Confetti Burst */}
                <Confetti />

                {/* Visual Check Banner */}
                <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 className="h-10 w-10 animate-bounce" />
                </div>

                <h4 className="text-2xl font-sans font-bold text-charcoal-900">
                  {language === 'en' ? 'Table Booked successfully!' : 'Meza Imewekewa Akiba!'}
                </h4>
                <p className="text-gray-500 text-xs sm:text-sm font-light mt-2">
                  {language === 'en' 
                    ? 'Habari! Your booking with **Kingstone Restaurant** has been successfully scheduled. Here is your receipt summary:'
                    : 'Habari! Ombi lako la uwekaji akiba katika **Kingstone Restaurant** limekamilika kikamilifu. Hapa kuna muhtasari wa risiti yako:'}
                </p>

                {/* Details Summary receipt */}
                <div className="my-6 bg-cream-50 p-4 rounded-2xl text-left text-xs space-y-2 border border-gold-500/10 font-sans">
                  <div className="flex justify-between border-b border-gray-100 pb-1.5">
                    <span className="text-gray-400">{language === 'en' ? 'Guest:' : 'Mgeni:'}</span>
                    <span className="font-semibold text-charcoal-900">{formData.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-1.5">
                    <span className="text-gray-400">{language === 'en' ? 'Date:' : 'Tarehe:'}</span>
                    <span className="font-semibold text-charcoal-900">{formData.date}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-1.5">
                    <span className="text-gray-400">{language === 'en' ? 'Time:' : 'Saa:'}</span>
                    <span className="font-semibold text-charcoal-900">{formData.time} {language === 'en' ? 'PM' : 'Jioni'}</span>
                  </div>
                  <div className="flex justify-between border-b border-gray-100 pb-1.5">
                    <span className="text-gray-400">{language === 'en' ? 'Guests count:' : 'Idadi ya Wageni:'}</span>
                    <span className="font-semibold text-charcoal-900">{formData.guests} {language === 'en' ? 'People' : 'Watu'}</span>
                  </div>
                  {formData.occasion !== 'None' && (
                    <div className="flex justify-between border-b border-gray-100 pb-1.5">
                      <span className="text-gray-400">{language === 'en' ? 'Occasion:' : 'Sherehe Maalum:'}</span>
                      <span className="font-semibold text-gold-600">{formData.occasion}</span>
                    </div>
                  )}
                </div>

                <p className="text-[10px] text-gray-400 font-light italic mb-6">
                  {language === 'en'
                    ? `A verification email was sent to ${formData.email}. If you need to cancel, please call at least 2 hours prior.`
                    : `Barua pepe ya uthibitisho imetumwa kwa ${formData.email}. Ikiwa unataka kughairi, tafadhali piga simu angalau saa 2 kabla.`}
                </p>

                <button
                  onClick={handleReset}
                  className="w-full py-3 bg-charcoal-900 hover:bg-gold-500 hover:text-charcoal-900 text-white font-bold rounded-lg text-xs tracking-wider transition-colors cursor-pointer border-none"
                >
                  {language === 'en' ? 'Dine Again / Close Window' : 'Hifadhi Tena / Funga Dirisha'}
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
