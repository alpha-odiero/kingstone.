import React from 'react';
import { Menu, Calendar, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { Language, TRANSLATIONS } from '../translations';
import { HERO_PAGE } from '../data';

interface HeroProps {
  language: Language;
  onNavigate: (page: string) => void;
}

export default function Hero({ language, onNavigate }: HeroProps) {
  const t = TRANSLATIONS[language];

  return (
    <section
      id="home"
      className="relative min-h-[85vh] lg:min-h-screen w-full flex items-center justify-center overflow-hidden bg-charcoal-900 pt-16"
    >
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_PAGE.backgroundImage}
          alt={HERO_PAGE.backgroundAlt}
          fetchPriority="high"
          decoding="async"
          width="1920"
          height="1080"
          className="w-full h-full object-cover object-center"
          style={{ transform: 'translateZ(0)' }}
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-950 via-charcoal-900/80 to-charcoal-950/60" />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal-950/90 via-charcoal-900/60 to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16 md:py-24">
        <div className="max-w-3xl text-left">
          {/* Subtitle Pill */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block bg-gold-500/10 border border-gold-500/30 px-3 py-1 rounded-full mb-6"
          >
            <span className="font-sans text-[10px] md:text-xs font-black tracking-widest text-gold-500 uppercase">
              {t.heroSubtitle}
            </span>
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="font-sans font-black text-3xl sm:text-5xl md:text-6xl text-white tracking-tight leading-[1.15]"
          >
            {t.heroTitle}
          </motion.h1>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed font-light max-w-2xl"
          >
            {t.heroTagline}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-8 flex flex-col sm:flex-row gap-4"
          >
            <button
              onClick={() => onNavigate('menu')}
              className="px-8 py-4 bg-gold-500 hover:bg-gold-600 active:scale-95 text-charcoal-900 font-extrabold rounded-xl shadow-2xl transition-all duration-200 flex items-center justify-center gap-2.5 group transform hover:-translate-y-0.5 cursor-pointer relative overflow-hidden uppercase text-xs sm:text-sm tracking-wider"
            >
              <Menu className="h-4.5 w-4.5 group-hover:rotate-12 transition-transform text-charcoal-900 shrink-0" />
              <span>{t.heroBtnMenu}</span>
              <ArrowRight className="h-4 w-4 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0" />
            </button>

            <button
              onClick={() => onNavigate('reservations')}
              className="px-8 py-4 bg-transparent hover:bg-white/5 active:scale-95 text-white font-bold rounded-xl border-2 border-white/20 hover:border-gold-500/50 transition-all duration-200 flex items-center justify-center gap-2.5 transform hover:-translate-y-0.5 cursor-pointer uppercase text-xs sm:text-sm tracking-wider"
            >
              <Calendar className="h-4.5 w-4.5 text-gold-500 shrink-0" />
              <span>{t.heroBtnReserve}</span>
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
