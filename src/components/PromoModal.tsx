import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Clock, Tag, Gift, ChevronRight, RefreshCw } from 'lucide-react';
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
    descriptionEn: 'Indulge in our unlimited Nyama Choma platter, traditional accompaniments, and craft drinks.',
    descriptionSw: 'Furahia sahani ya Nyama Choma isiyo na kikomo, vyakula vya asili, na vinywaji vya kienyeji.',
    image: localImage('grilled beaf.jpg'),
    ctaEn: 'Reserve My Table',
    ctaSw: 'Hifadhi Meza Yangu',
    targetPage: 'reservations',
  },
  {
    id: 'sunset-dawa-mocktails',
    tagEn: 'Drink Special',
    tagSw: 'Maalum ya Vinywaji',
    categoryEn: 'Signature Mocktails',
    categorySw: 'Vinywaji vya Kipekee',
    titleEn: 'Buy 1 Get 1 Free Dawa Mocktails',
    titleSw: 'Nunua 1 Upate 1 Bure Dawa Mocktails',
    descriptionEn: 'Sip on our legendary Kenyan Dawa Mocktail made with fresh lime, crushed mint, organic honey, and sparkling ginger infusion.',
    descriptionSw: 'Kunywa Dawa Mocktail yetu ya kisasa iliyotengenezwa kwa ndimu mbichi, mnanaa, asali, na tangawizi.',
    image: localImage('kings authenity taste.png'),
    ctaEn: 'Savor Drinks Menu',
    ctaSw: 'Angalia Vinywaji',
    targetPage: 'menu',
  },
  {
    id: 'happy-hour',
    tagEn: 'Limited Time Offer',
    tagSw: 'Toleo la Muda Mfupi',
    categoryEn: 'Nyama Choma',
    categorySw: 'Choma Tamu',
    titleEn: 'Sunset Choma Happy Hour',
    titleSw: 'Muda wa Furaha wa Choma',
    descriptionEn: 'Get a complimentary Chapati and fresh fruit juice with any 500g Nyama Choma order.',
    descriptionSw: 'Pata Chapati ya bure na juisi mbichi kwa kila agizo la Nyama Choma ya gramu 500.',
    image: localImage('goat ribs.jpg'),
    ctaEn: 'Order Now & Claim',
    ctaSw: 'Agiza Sasa na Upate',
    targetPage: 'menu',
  },
  {
    id: 'traditional-chai-combo',
    tagEn: 'Breakfast Special',
    tagSw: 'Maalum ya Kiamsha Kinywa',
    categoryEn: 'Traditional Brews',
    categorySw: 'Vinywaji vya Asili',
    titleEn: 'Masala Chai & Fluffy Mandazi Combo',
    titleSw: 'Mchanganyiko wa Chai ya Viungo na Mandazi',
    descriptionEn: 'Start your morning with our authentic slow-brewed spiced ginger milk tea paired with hot golden mandazi.',
    descriptionSw: 'Anza asubuhi yako kwa chai yetu ya asili ya maziwa ya viungo ikiambatana na mandazi ya moto.',
    image: localImage('classic mandazi.jpg'),
    ctaEn: 'Order Breakfast',
    ctaSw: 'Agiza Kiamsha Kinywa',
    targetPage: 'menu',
  },
  {
    id: 'tropical-sunrise-smoothies',
    tagEn: 'Fresh Refresher',
    tagSw: 'Kiburudisho Mbichi',
    categoryEn: 'Fresh Juices & Smoothies',
    categorySw: 'Juisi Mbichi za Matunda',
    titleEn: 'Tropical Sunrise Smoothie Fest',
    titleSw: 'Sikukuu ya Smoothie ya Jua',
    descriptionEn: 'Enjoy 20% off all freshly pressed passion, mango, and avocado sugarcane smoothies.',
    descriptionSw: 'Pata punguzo la 20% kwa smoothies zote mbichi za pasheni, embe, na parachichi.',
    image: localImage('fruit salad.jpg'),
    ctaEn: 'Explore Cold Drinks',
    ctaSw: 'Tazama Vinywaji Baridi',
    targetPage: 'menu',
  },
  {
    id: 'build-meal-discount',
    tagEn: 'Chef Recommendation',
    tagSw: 'Pendekezo la Mpishi',
    categoryEn: 'Bespoke Platters',
    categorySw: 'Sahani Maalum',
    titleEn: 'Build Your Own Platter',
    titleSw: 'Unda Sahani Yako',
    descriptionEn: 'Design a bespoke Kenyan meal exactly to your taste. First-time builders receive a free spiced tea.',
    descriptionSw: 'Unda chakula halisi cha Kenya kulingana na ladha yako. Waandaji wa kwanza wanapata chai bure.',
    image: localImage('kings authenity taste.png'),
    ctaEn: 'Build My Plate',
    ctaSw: 'Unda Sahani Yangu',
    targetPage: 'build-meal',
  },
];

function getKenyanDateSeed(): number {
  const now = new Date();
  const kenyan = new Date(now.toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }));
  return kenyan.getFullYear() * 10000 + (kenyan.getMonth() + 1) * 100 + kenyan.getDate();
}

function pickDailyOffer(): number {
  const seed = getKenyanDateSeed();
  return seed % OFFERS.length;
}

export default function PromoModal({ language, onNavigate }: PromoModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });

  const dailyIndex = useMemo(() => pickDailyOffer(), []);
  const currentOffer = OFFERS[dailyIndex];

  useEffect(() => {
    const isDismissed = localStorage.getItem('promo_modal_dismissed_v1');
    const dismissTime = localStorage.getItem('promo_modal_dismiss_time');

    if (isDismissed && dismissTime) {
      const now = Date.now();
      const elapsed = now - parseInt(dismissTime, 10);
      const oneDay = 24 * 60 * 60 * 1000;
      if (elapsed < oneDay) {
        return;
      }
    }

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const kenyan = new Date(now.toLocaleString('en-US', { timeZone: 'Africa/Nairobi' }));
      const nextMidnight = new Date(kenyan);
      nextMidnight.setDate(nextMidnight.getDate() + 1);
      nextMidnight.setHours(0, 0, 0, 0);
      const diff = nextMidnight.getTime() - kenyan.getTime();
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);
      setTimeLeft({ hours, minutes, seconds });
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleClose = () => {
    localStorage.setItem('promo_modal_dismissed_v1', 'true');
    localStorage.setItem('promo_modal_dismiss_time', Date.now().toString());
    setIsOpen(false);
  };

  const handleAction = (page: string) => {
    onNavigate(page);
    handleClose();
  };

  const nextOffer = () => {
    localStorage.removeItem('promo_modal_dismissed_v1');
    localStorage.removeItem('promo_modal_dismiss_time');
    setIsOpen(false);
    setTimeout(() => setIsOpen(true), 300);
  };

  return (
    <>
      <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-40 flex flex-col gap-2">
        <button
          onClick={() => setIsOpen(true)}
          className="bg-charcoal-900/90 backdrop-blur-md hover:bg-gold-500 text-white hover:text-charcoal-900 border border-gold-500/20 hover:border-gold-500 p-2.5 rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center cursor-pointer group active:scale-95"
          title={language === 'en' ? 'View Special Offers' : 'Tazama Matoleo'}
        >
          <Gift className="h-4 w-4 group-hover:scale-110 transition-transform" />
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-end justify-start p-3 sm:p-4 md:p-6 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, x: -20, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: -20, y: 20, scale: 0.9 }}
              transition={{ type: 'spring', damping: 25, stiffness: 350 }}
              className="relative w-full max-w-[260px] xs:max-w-[280px] sm:max-w-sm bg-charcoal-900 border border-gold-500/30 rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl pointer-events-auto z-10"
            >
              <div className="relative h-28 xs:h-32 sm:h-36 w-full">
                <img
                  src={currentOffer.image}
                  alt={language === 'en' ? currentOffer.titleEn : currentOffer.titleSw}
                  loading="lazy"
                  decoding="async"
                  width="600"
                  height="300"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/50 to-transparent" />

                <div className="absolute top-2 left-2 sm:top-2.5 sm:left-2.5 flex gap-1 items-center flex-wrap max-w-[75%]">
                  <div className="bg-gold-500 text-charcoal-900 text-[7px] sm:text-[9px] font-extrabold tracking-widest uppercase px-1.5 py-0.5 sm:px-2 sm:py-0.5 rounded shadow-lg flex items-center gap-1">
                    <Tag className="h-2.5 w-2.5 shrink-0" />
                    {language === 'en' ? currentOffer.tagEn : currentOffer.tagSw}
                  </div>
                  <div className="bg-charcoal-900/95 backdrop-blur-sm text-gold-500 text-[6px] sm:text-[8px] font-bold tracking-wider uppercase px-1.5 py-0.5 sm:px-2 sm:py-0.5 rounded shadow-lg border border-gold-500/20">
                    {language === 'en' ? currentOffer.categoryEn : currentOffer.categorySw}
                  </div>
                </div>

                <button
                  onClick={handleClose}
                  className="absolute top-2 right-2 sm:top-2.5 sm:right-2.5 bg-black/60 hover:bg-gold-500 hover:text-charcoal-900 text-white p-1 rounded-full backdrop-blur-md transition-all duration-200 cursor-pointer border border-white/10 hover:border-gold-500"
                  aria-label={language === 'en' ? 'Close' : 'Funga'}
                >
                  <X className="h-3 w-3" />
                </button>
              </div>

              <div className="p-3 sm:p-4 space-y-2 sm:space-y-3">
                <div className="space-y-0.5 sm:space-y-1">
                  <h3 className="font-sans text-sm sm:text-base font-black text-white leading-tight">
                    {language === 'en' ? currentOffer.titleEn : currentOffer.titleSw}
                  </h3>
                  <p className="text-gray-300 text-[10px] sm:text-xs font-light leading-relaxed">
                    {language === 'en' ? currentOffer.descriptionEn : currentOffer.descriptionSw}
                  </p>
                </div>

                <div className="bg-charcoal-800/80 border border-gold-500/10 rounded-lg p-2 sm:p-3">
                  <div className="flex items-center gap-1.5 sm:gap-2">
                    <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5 text-gold-500 shrink-0" />
                    <p className="text-[8px] sm:text-[9px] uppercase tracking-wider text-gray-400 font-bold">
                      {language === 'en' ? 'Today\'s Special Offer' : 'Toleo Maalum la Leo'}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 text-[9px] sm:text-[10px]">
                  <button
                    onClick={nextOffer}
                    className="flex items-center gap-1 text-gold-500 hover:text-white transition-colors cursor-pointer font-bold shrink-0"
                  >
                    <RefreshCw className="h-2.5 w-2.5 shrink-0" />
                    {language === 'en' ? 'Refresh' : 'Badilisha'}
                  </button>

                  <div className="flex items-center gap-1.5 text-gray-400">
                    <Clock className="h-2.5 w-2.5 shrink-0" />
                    <span className="text-[7px] sm:text-[8px]">{language === 'en' ? 'Offer ends in' : 'Toleo linaisha'}</span>
                    <span className="font-mono font-bold text-gold-500">{String(timeLeft.hours).padStart(2, '0')}:{String(timeLeft.minutes).padStart(2, '0')}:{String(timeLeft.seconds).padStart(2, '0')}</span>
                  </div>
                </div>

                <button
                  onClick={() => handleAction(currentOffer.targetPage)}
                  className="w-full py-2 sm:py-2.5 bg-gold-500 hover:bg-gold-600 text-charcoal-900 font-bold rounded-lg text-[10px] sm:text-xs tracking-wider uppercase transition-all duration-200 flex items-center justify-center gap-1 group shadow-lg active:scale-95 cursor-pointer"
                >
                  {language === 'en' ? currentOffer.ctaEn : currentOffer.ctaSw}
                  <ChevronRight className="h-3 w-3 group-hover:translate-x-1 transition-transform shrink-0" />
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
