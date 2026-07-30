import React from 'react';
import { Sparkles, Play, Sprout, Truck, RefreshCw, ShieldCheck, ArrowRight, ShoppingBag } from 'lucide-react';
import { motion } from 'motion/react';
import { Language, TRANSLATIONS } from '../translations';
import { HERO_PAGE, HERO_RIGHT_IMAGE } from '../data';

interface HeroProps {
  language: Language;
  onNavigate: (page: string) => void;
}

const featuresData = [
  { key: 'heroFeatureFresh', icon: Sprout },
  { key: 'heroFeatureDelivery', icon: Truck },
  { key: 'heroFeatureReturns', icon: RefreshCw },
  { key: 'heroFeatureSecure', icon: ShieldCheck },
];

export default function Hero({ language, onNavigate }: HeroProps) {
  const t = TRANSLATIONS[language];

  return (
    <section
      id="home"
      className="relative min-h-[500px] lg:min-h-[70vh] w-full flex items-center overflow-hidden bg-cover bg-center bg-no-repeat pt-16"
      style={{ backgroundImage: `url(${HERO_PAGE.backgroundImage})` }}
    >
      {/* Gradient Overlay — left to right */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/95 via-black/80 via-60% to-black/20" />

      {/* Decorative Background Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-gold-500/10 blur-3xl" />
        <div className="absolute top-1/3 -left-32 w-[400px] h-[400px] rounded-full bg-amber-400/10 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-gold-500/5 blur-3xl" />
        <div className="absolute top-1/4 left-1/2 w-64 h-64 rounded-full bg-orange-300/10 blur-2xl" />

        {/* Floating decorative food icons */}
        <motion.div
          animate={{ y: [0, -12, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-32 left-[15%] text-gold-500/20"
        >
          <Sprout className="h-12 w-12" />
        </motion.div>
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-40 right-[10%] text-gold-500/15"
        >
          <ShoppingBag className="h-10 w-10" />
        </motion.div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-10">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Column — Content */}
          <div className="order-2 lg:order-1">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-1.5 rounded-full mb-6"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold-400 shrink-0" />
              <span className="font-sans text-[10px] sm:text-xs font-extrabold tracking-[0.15em] text-white uppercase">
                {t.heroSubtitle}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-sans font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1]"
            >
              {t.heroTitleLine1}<br />
              <span className="text-gold-500">{t.heroTitleLine2}</span>
            </motion.h1>

            {/* Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-4 text-sm sm:text-base text-white/80 leading-relaxed max-w-xl"
            >
              {t.heroTagline}
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-6 flex flex-wrap gap-3"
            >
              <button
                onClick={() => onNavigate('menu')}
                className="px-6 py-3 bg-gold-500 hover:bg-gold-600 active:scale-[0.97] text-charcoal-900 font-extrabold rounded-xl shadow-lg shadow-gold-500/25 transition-all duration-200 flex items-center justify-center gap-2.5 group cursor-pointer text-sm tracking-wider uppercase"
              >
                <MenuIcon className="h-4 w-4 group-hover:-translate-x-0.5 transition-transform shrink-0" />
                <span>{t.heroBtnMenu}</span>
                <ArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0" />
              </button>

              <button
                onClick={() => onNavigate('about')}
                className="px-6 py-3 bg-transparent hover:bg-white/10 active:scale-[0.97] text-white font-bold rounded-xl border-2 border-white/30 hover:border-gold-400/60 transition-all duration-200 flex items-center justify-center gap-3 group cursor-pointer text-sm tracking-wider"
              >
                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-gold-500/10 group-hover:bg-gold-500/20 transition-colors shrink-0">
                  <Play className="h-3.5 w-3.5 text-gold-500 fill-gold-500 ml-0.5" />
                </span>
                <span>{t.heroBtnPlay}</span>
              </button>
            </motion.div>

            {/* Feature Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-8 sm:mt-10 grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-3"
            >
              {featuresData.map(({ key, icon: Icon }) => (
                <div key={key} className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-9 h-9 rounded-full bg-white/10 shrink-0">
                    <Icon className="h-4 w-4 text-gold-400" />
                  </div>
                  <span className="text-xs font-semibold text-white/80 leading-tight">
                    {t[key as keyof typeof t] as string}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column — Image & Promotion Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
            className="relative order-1 lg:order-2 flex items-end justify-center lg:justify-end hidden lg:flex"
          >
            {/* Decorative blobs */}
            <div className="absolute -top-10 -right-10 w-72 h-72 rounded-full bg-gold-500/15 blur-2xl" />
            <div className="absolute -bottom-8 -left-8 w-56 h-56 rounded-full bg-amber-400/15 blur-2xl" />

            <div className="relative flex flex-col items-end gap-3">
              {/* Hero Image */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
              >
                <motion.img
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.4, ease: 'easeOut' }}
                  src={HERO_RIGHT_IMAGE}
                  alt="Kingstone Hero"
                  className="w-80 sm:w-96 lg:w-[28rem] h-auto object-contain rounded-2xl"
                />
              </motion.div>

              {/* Floating Promotion Card */}
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8, ease: 'easeOut' }}
                className="bg-white/90 dark:bg-charcoal-800/90 backdrop-blur-sm rounded-2xl shadow-xl shadow-black/10 p-3 sm:p-4 w-44 sm:w-48"
              >
                <span className="inline-block bg-gold-500/10 text-gold-600 text-[8px] sm:text-[9px] font-extrabold tracking-widest uppercase px-2 py-0.5 rounded-full mb-1.5">
                  {t.promoBadge}
                </span>
                <h4 className="text-xs sm:text-sm font-extrabold text-charcoal-900 leading-tight">
                  {t.promoTitle}
                </h4>
                <p className="text-[10px] sm:text-[11px] text-gray-400 mt-1">
                  {t.promoDesc}
                </p>
                <button
                  onClick={() => onNavigate('menu')}
                  className="mt-2 w-full py-1.5 bg-charcoal-900 hover:bg-charcoal-800 text-white text-[9px] sm:text-[10px] font-bold rounded-lg transition-colors cursor-pointer flex items-center justify-center gap-1"
                >
                  <span>{t.promoBtn}</span>
                  <ArrowRight className="h-2.5 w-2.5" />
                </button>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function MenuIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 12h2l4-8 4 8h2" />
      <path d="M5 12v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" />
      <path d="M9 16h6" />
    </svg>
  );
}
