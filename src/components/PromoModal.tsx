import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Clock, Tag, Percent, Calendar, ChevronRight, Gift, BellRing, RefreshCw } from 'lucide-react';
import { Language } from '../translations';

const localImage = (file: string) => new URL(`../../assets/images/${file}`, import.meta.url).href;

interface PromoModalProps {
  language: Language;
  onNavigate: (page: string) => void;
}

interface Offer {
  id: string;
  tagEn: string;
  tagSw: string;
  categoryEn: string;
  categorySw: string;
  titleEn: string;
  titleSw: string;
  descriptionEn: string;
  descriptionSw: string;
  image: string;
  ctaEn: string;
  ctaSw: string;
  targetPage: string;
  durationHours: number; // For the dynamic time-sensitivity
}

const OFFERS: Offer[] = [
  {
    id: 'sunday-buffet',
    tagEn: 'Weekend Special',
    tagSw: 'Maalum ya Wikiendi',
    categoryEn: 'Feast Platters',
    categorySw: 'Karamu Kuu',
    titleEn: 'Sunday Grand African Feast',
    titleSw: 'Karamu Kuu ya Jumapili ya Kiafrika',
    descriptionEn: 'Indulge in our unlimited Nyama Choma platter, traditional accompaniments, and craft drinks. Book early to secure premium seating.',
    descriptionSw: 'Furahia sahani ya Nyama Choma isiyo na kikomo, vyakula vya asili vya kusindikiza, na vinywaji vya kienyeji. Weka nafasi mapema.',
    image: localImage('grilled beaf.jpg'),
    ctaEn: 'Reserve My Table',
    ctaSw: 'Hifadhi Meza Yangu',
    targetPage: 'reservations',
    durationHours: 4,
  },
  {
    id: 'sunset-dawa-mocktails',
    tagEn: 'Drink Special',
    tagSw: 'Maalum ya Vinywaji',
    categoryEn: 'Signature Mocktails',
    categorySw: 'Vinywaji vya Kipekee',
    titleEn: 'Buy 1 Get 1 Free Dawa Mocktails',
    titleSw: 'Nunua 1 Upate 1 Bure Dawa Mocktails',
    descriptionEn: 'Sip on our legendary Kenyan Dawa Mocktail made with fresh lime, crushed mint, organic honey, and sparkling ginger infusion. Available only during sunset hours.',
    descriptionSw: 'Kunywa Dawa Mocktail yetu ya kisasa iliyotengenezwa kwa ndimu mbichi, mnanaa uliosagwa, asali ya asili, na tangawizi ya kumeta-meta.',
    image: localImage('kings authenity taste.png'),
    ctaEn: 'Savor Drinks Menu',
    ctaSw: 'Angalia Vinywaji',
    targetPage: 'menu',
    durationHours: 3,
  },
  {
    id: 'happy-hour',
    tagEn: 'Limited Time Offer',
    tagSw: 'Toleo la Muda Mfupi',
    categoryEn: 'Nyama Choma',
    categorySw: 'Choma Tamu',
    titleEn: 'Sunset Choma Happy Hour',
    titleSw: 'Muda wa Furaha wa Choma',
    descriptionEn: 'Get a complimentary hand-stretched Chapati and fresh fruit juice with any 500g Nyama Choma order placed before sunset.',
    descriptionSw: 'Pata Chapati ya bure na juisi mbichi ya matunda kwa kila agizo la Nyama Choma ya gramu 500 kabla ya jua kuzama.',
    image: localImage('goat ribs.jpg'),
    ctaEn: 'Order Now & Claim',
    ctaSw: 'Agiza Sasa na Upate',
    targetPage: 'menu',
    durationHours: 2,
  },
  {
    id: 'traditional-chai-combo',
    tagEn: 'Breakfast Special',
    tagSw: 'Maalum ya Kiamsha Kinywa',
    categoryEn: 'Traditional Brews',
    categorySw: 'Vinywaji vya Asili',
    titleEn: 'Masala Chai & Fluffy Mandazi Combo',
    titleSw: 'Mchanganyiko wa Chai ya Viungo na Mandazi',
    descriptionEn: 'Start your morning with our authentic slow-brewed spiced ginger milk tea paired with two hot, golden fluffy mandazi. Perfect rich traditional wake-up.',
    descriptionSw: 'Anza asubuhi yako kwa chai yetu ya asili ya maziwa ya viungo na tangawizi ikiambatana na mandazi mawili ya moto na laini ya dhahabu.',
    image: localImage('classic mandazi.jpg'),
    ctaEn: 'Order Breakfast',
    ctaSw: 'Agiza Kiamsha Kinywa',
    targetPage: 'menu',
    durationHours: 5,
  },
  {
    id: 'tropical-sunrise-smoothies',
    tagEn: 'Fresh Refresher',
    tagSw: 'Kiburudisho Mbichi',
    categoryEn: 'Fresh Juices & Smoothies',
    categorySw: 'Juisi Mbichi za Matunda',
    titleEn: 'Tropical Sunrise Smoothie Fest',
    titleSw: 'Sikukuu ya Smoothie ya Jua',
    descriptionEn: 'Enjoy 20% off all freshly pressed passion, mango, and avocado sugarcane smoothies. Crafted cold, 100% organic, and fully energizing.',
    descriptionSw: 'Pata punguzo la 20% kwa smoothies zote mbichi za pasheni, embe, na parachichi zenye miwa. Imetayarishwa kwa ubaridi na asili.',
    image: localImage('fruit salad.jpg'),
    ctaEn: 'Explore Cold Drinks',
    ctaSw: 'Tazama Vinywaji Baridi',
    targetPage: 'menu',
    durationHours: 3,
  },
  {
    id: 'build-meal-discount',
    tagEn: 'Chef Recommendation',
    tagSw: 'Pendekezo la Mpishi',
    categoryEn: 'Bespoke Platters',
    categorySw: 'Sahani Maalum',
    titleEn: 'Build Your Own Platter',
    titleSw: 'Unda Sahani Yako',
    descriptionEn: 'Design a bespoke Kenyan meal exactly to your taste. First-time builders receive a free signature spiced tea.',
    descriptionSw: 'Unda chakula halisi cha Kenya kulingana na ladha yako. Waandaji wa kwanza wanapata chai ya viungo bure.',
    image: localImage('kings authenity taste.png'),
    ctaEn: 'Build My Plate',
    ctaSw: 'Unda Sahani Yangu',
    targetPage: 'build-meal',
    durationHours: 6,
  }
];

export default function PromoModal({ language, onNavigate }: PromoModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [currentOfferIndex, setCurrentOfferIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [dontShowAgain, setDontShowAgain] = useState(false);

  const currentOffer = OFFERS[currentOfferIndex];

  // Rotate through offers on each page load/refresh
  useEffect(() => {
    const lastIndexStr = localStorage.getItem('last_promo_index');
    let nextIndex = 0;
    if (lastIndexStr !== null) {
      nextIndex = (parseInt(lastIndexStr, 10) + 1) % OFFERS.length;
    }
    localStorage.setItem('last_promo_index', nextIndex.toString());
    setCurrentOfferIndex(nextIndex);

    const isDismissed = localStorage.getItem('promo_modal_dismissed_v1');
    const dismissTime = localStorage.getItem('promo_modal_dismiss_time');
    
    // If dismissed less than 24 hours ago, don't show automatically
    if (isDismissed && dismissTime) {
      const now = Date.now();
      const elapsed = now - parseInt(dismissTime, 10);
      const oneDay = 24 * 60 * 60 * 1000;
      if (elapsed < oneDay) {
        return;
      }
    }

    // Small delay for natural and professional feeling on load
    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  // Time-sensitive countdown mechanism (highly accurate, persistent across refreshes)
  useEffect(() => {
    const promoKey = `promo_target_time_${currentOffer.id}`;
    let targetTimeStr = localStorage.getItem(promoKey);
    let targetTime: number;

    if (targetTimeStr) {
      targetTime = parseInt(targetTimeStr, 10);
      // If the stored time is in the past, regenerate it
      if (targetTime < Date.now()) {
        targetTime = Date.now() + currentOffer.durationHours * 60 * 60 * 1000;
        localStorage.setItem(promoKey, targetTime.toString());
      }
    } else {
      targetTime = Date.now() + currentOffer.durationHours * 60 * 60 * 1000;
      localStorage.setItem(promoKey, targetTime.toString());
    }

    const updateTimer = () => {
      const difference = targetTime - Date.now();

      if (difference <= 0) {
        setTimeLeft({ hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((difference / 1000 / 60) % 60);
      const seconds = Math.floor((difference / 1000) % 60);

      setTimeLeft({ hours, minutes, seconds });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);

    return () => clearInterval(interval);
  }, [currentOfferIndex, currentOffer.id, currentOffer.durationHours]);

  const handleClose = () => {
    if (dontShowAgain) {
      localStorage.setItem('promo_modal_dismissed_v1', 'true');
      localStorage.setItem('promo_modal_dismiss_time', Date.now().toString());
    }
    setIsOpen(false);
  };

  const handleAction = (page: string) => {
    onNavigate(page);
    handleClose();
  };

  // Allow manual reset of the state in case users want to test it easily!
  const handleResetStorage = () => {
    localStorage.removeItem('promo_modal_dismissed_v1');
    localStorage.removeItem('promo_modal_dismiss_time');
    setIsOpen(true);
  };

  const nextOffer = () => {
    setCurrentOfferIndex((prev) => (prev + 1) % OFFERS.length);
  };

  return (
    <>
      {/* Hidden button in page flow to re-open for testing or manually view offers */}
      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col gap-2">
        <button
          onClick={() => setIsOpen(true)}
          className="bg-charcoal-900/90 backdrop-blur-md hover:bg-gold-500 text-white hover:text-charcoal-900 border border-gold-500/20 hover:border-gold-500 p-3 rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center cursor-pointer group active:scale-95"
          title={language === 'en' ? 'View Special Offers' : 'Tazama Matoleo'}
        >
          <Gift className="h-5 w-5 group-hover:scale-110 transition-transform" />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleClose}
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-[92%] xs:max-w-[88%] sm:max-w-md md:max-w-lg bg-charcoal-900 border border-gold-500/30 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl z-10 text-white"
            >
              {/* Cover Image */}
              <div className="relative h-32 xs:h-36 sm:h-48 md:h-56 w-full">
                <img
                  src={currentOffer.image}
                  alt={language === 'en' ? currentOffer.titleEn : currentOffer.titleSw}
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="600"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/50 to-transparent" />
                
                {/* Badge Tag */}
                <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 flex gap-1 sm:gap-1.5 items-center flex-wrap max-w-[85%]">
                  <div className="bg-gold-500 text-charcoal-900 text-[8px] sm:text-[10px] font-extrabold tracking-widest uppercase px-2 py-0.5 sm:px-2.5 sm:py-1 rounded shadow-lg flex items-center gap-1">
                    <Tag className="h-3 w-3 shrink-0" />
                    {language === 'en' ? currentOffer.tagEn : currentOffer.tagSw}
                  </div>
                  <div className="bg-charcoal-900/95 backdrop-blur-sm text-gold-500 text-[7px] sm:text-[9px] font-bold tracking-wider uppercase px-2 py-0.5 sm:px-2.5 sm:py-1 rounded shadow-lg border border-gold-500/20">
                    {language === 'en' ? currentOffer.categoryEn : currentOffer.categorySw}
                  </div>
                </div>

                {/* Close Button */}
                <button
                  onClick={handleClose}
                  className="absolute top-2.5 right-2.5 sm:top-4 sm:right-4 bg-black/60 hover:bg-gold-500 hover:text-charcoal-900 text-white p-1 sm:p-1.5 rounded-full backdrop-blur-md transition-all duration-200 cursor-pointer border border-white/10 hover:border-gold-500"
                  aria-label={language === 'en' ? 'Close Modal' : 'Funga Dirisha'}
                >
                  <X className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </button>
              </div>

              {/* Modal Contents */}
              <div className="p-4 sm:p-6 space-y-3.5 sm:space-y-4">
                <div className="space-y-1 sm:space-y-1.5">
                  <h3 className="font-sans text-lg sm:text-2xl font-black text-white leading-tight">
                    {language === 'en' ? currentOffer.titleEn : currentOffer.titleSw}
                  </h3>
                  <p className="text-gray-300 text-[11px] sm:text-sm font-light leading-relaxed">
                    {language === 'en' ? currentOffer.descriptionEn : currentOffer.descriptionSw}
                  </p>
                </div>

                {/* Countdown Timer Grid (Urgency Generator) */}
                <div className="bg-charcoal-800/80 border border-gold-500/10 rounded-xl p-2.5 sm:p-4 flex items-center justify-between gap-2 sm:gap-4">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <Clock className="h-4 w-4 sm:h-5 sm:w-5 text-gold-500 shrink-0" />
                    <div>
                      <p className="text-[8px] sm:text-[10px] uppercase tracking-wider text-gray-400 font-bold">
                        {language === 'en' ? 'Limited Offer' : 'Toleo Maalum'}
                      </p>
                      <p className="text-[10px] sm:text-xs font-semibold text-gold-500">
                        {language === 'en' ? 'Ends In:' : 'Inaisha:'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 sm:gap-2 text-center">
                    <div className="bg-charcoal-900 border border-gold-500/15 rounded px-1.5 py-1 sm:px-2 sm:py-1.5 min-w-[28px] sm:min-w-[36px]">
                      <span className="block text-xs sm:text-sm font-black text-white tracking-tight">
                        {String(timeLeft.hours).padStart(2, '0')}
                      </span>
                      <span className="block text-[7px] sm:text-[8px] uppercase tracking-wider text-gray-500 font-bold">
                        {language === 'en' ? 'Hrs' : 'Saa'}
                      </span>
                    </div>
                    <span className="text-gold-500 font-bold text-sm sm:text-lg">:</span>
                    <div className="bg-charcoal-900 border border-gold-500/15 rounded px-1.5 py-1 sm:px-2 sm:py-1.5 min-w-[28px] sm:min-w-[36px]">
                      <span className="block text-xs sm:text-sm font-black text-white tracking-tight">
                        {String(timeLeft.minutes).padStart(2, '0')}
                      </span>
                      <span className="block text-[7px] sm:text-[8px] uppercase tracking-wider text-gray-500 font-bold">
                        {language === 'en' ? 'Min' : 'Dak'}
                      </span>
                    </div>
                    <span className="text-gold-500 font-bold text-sm sm:text-lg">:</span>
                    <div className="bg-charcoal-900 border border-gold-500/15 rounded px-1.5 py-1 sm:px-2 sm:py-1.5 min-w-[28px] sm:min-w-[36px]">
                      <span className="block text-xs sm:text-sm font-black text-gold-500 tracking-tight">
                        {String(timeLeft.seconds).padStart(2, '0')}
                      </span>
                      <span className="block text-[7px] sm:text-[8px] uppercase tracking-wider text-gray-500 font-bold">
                        {language === 'en' ? 'Sec' : 'Sek'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Next Offer and Storage Toggles */}
                <div className="flex flex-row items-center justify-between gap-2 text-[10px] sm:text-xs pt-0.5">
                  <button
                    onClick={nextOffer}
                    className="flex items-center gap-1 text-gold-500 hover:text-white transition-colors cursor-pointer font-bold shrink-0"
                  >
                    <RefreshCw className="h-3 w-3 shrink-0" />
                    {language === 'en' ? 'Another Offer' : 'Toleo Jingine'}
                  </button>

                  <label className="flex items-center gap-1 sm:gap-1.5 text-gray-400 hover:text-white cursor-pointer select-none text-[9px] sm:text-xs">
                    <input
                      type="checkbox"
                      checked={dontShowAgain}
                      onChange={(e) => setDontShowAgain(e.target.checked)}
                      className="rounded border-gray-600 bg-charcoal-800 text-gold-500 focus:ring-gold-500/50 h-3 w-3 sm:h-3.5 sm:w-3.5"
                    />
                    <span>{language === 'en' ? "Skip today" : "Usionyeshe leo"}</span>
                  </label>
                </div>

                {/* Primary Call To Action */}
                <div className="pt-1 sm:pt-2">
                  <button
                    onClick={() => handleAction(currentOffer.targetPage)}
                    className="w-full py-2.5 sm:py-3 bg-gold-500 hover:bg-gold-600 text-charcoal-900 font-bold rounded-lg sm:rounded-xl text-[11px] sm:text-sm tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-1.5 sm:gap-2 group shadow-xl active:scale-95 cursor-pointer"
                  >
                    {language === 'en' ? currentOffer.ctaEn : currentOffer.ctaSw}
                    <ChevronRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 group-hover:translate-x-1 transition-transform shrink-0" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
