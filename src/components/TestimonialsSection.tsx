import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { TESTIMONIALS } from '../data';
import { Language, TRANSLATIONS } from '../translations';

interface TestimonialsSectionProps {
  language: Language;
}

export default function TestimonialsSection({ language }: TestimonialsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const t = TRANSLATIONS[language];

  const handleNext = () => {
    setActiveIndex((activeIndex + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIndex((activeIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[activeIndex];

  const testimonialTranslations: Record<string, { role: string; review: string }> = {
    'David Kiprop': {
      role: language === 'en' ? 'Nairobi Food Blogger' : 'Mwanablogu wa Vyakula Nairobi',
      review: language === 'en'
        ? 'The Nyama Choma here is outstanding. The meat is extremely tender, well-salted, and the kachumbari is as fresh as it gets. Kingstone captures the true essence of Kenyan grilling. Absolute luxury!'
        : 'Nyama Choma yao hapa ni ya kipekee. Nyama ni laini sana, imekolea chumvi vizuri, na kachumbari ni safi kabisa. Kingstone inaleta uhondo halisi wa choma ya Kenya. Kifahari kabisa!'
    },
    'Amina Omondi': {
      role: language === 'en' ? 'Local Patron' : 'Mteja Wetu wa Kila Siku',
      review: language === 'en'
        ? 'Their Swahili Pilau transported me straight to Old Town Mombasa! The rich aroma of cloves and cardamom in the rice is masterful. Excellent hospitality and exceptionally clean atmosphere.'
        : 'Pilau yao ya Waswahili ilinipeleka moja kwa moja hadi Mji Mkongwe wa Mombasa! Harufu nzuri ya karafuu na iliki kwenye wali imetengenezwa kwa ustadi mkuu. Ukarimu mzuri na mazingira safi ya kipekee.'
    },
    'Sarah Jenkins': {
      role: language === 'en' ? 'Traveler from UK' : 'Mtalii kutoka Uingereza',
      review: language === 'en'
        ? 'As a tourist visiting Kenya, finding a restaurant that serves clean, authentic traditional food with high-end safety and premium taste was amazing. The Managu and soft chapatis are heavenly!'
        : 'Kama mtalii anayetembelea Kenya, kupata mgahawa unaohudumia chakula safi na halisi cha kitamaduni chenye usalama wa kiwango cha juu na ladha bora ilikuwa jambo la kushangaza. Managu na chapati laini ni tamu kama peponi!'
    },
    'Joseph Ndwiga': {
      role: language === 'en' ? 'Tech Operations Director' : 'Mkurugenzi wa Teknolojia',
      review: language === 'en'
        ? 'We used their "Build Your Own Meal" feature for a corporate delivery. Extremely intuitive, the prices are very fair for such giant portions, and ordering via WhatsApp is seamless. Highly recommend!'
        : 'Tulitumia kipengele chao cha "Unda Sahani Yako" kwa uwasilishaji wa chakula ofisini. Ni rahisi sana kutumia, bei ni nzuri kwa sehemu kubwa za chakula, na kuagiza kupitia WhatsApp ni rahisi sana. Napendekeza sana!'
    }
  };

  const getTranslatedTestimonial = (testi: typeof TESTIMONIALS[0]) => {
    const found = testimonialTranslations[testi.name];
    if (found) {
      return {
        ...testi,
        role: found.role,
        review: found.review
      };
    }
    return testi;
  };

  const translatedCurrent = getTranslatedTestimonial(current);

  return (
    <section id="testimonials" className="py-24 bg-white scroll-mt-16 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-gold-600 font-semibold tracking-widest uppercase">
            {language === 'en' ? 'The Voice of Diners' : 'Sauti za Wateja Wetu'}
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-sans font-bold text-charcoal-900 tracking-tight">
            {t.testiTitle}
          </p>
          <div className="mt-4 w-12 h-1 bg-gold-500 mx-auto rounded-full"></div>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto px-4">
          {/* Gigantic Quote Watermark */}
          <div className="absolute -top-12 -left-6 text-gold-500/10 pointer-events-none select-none z-0">
            <Quote className="h-44 w-44" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="relative z-10 bg-cream-50 rounded-3xl p-8 sm:p-12 shadow-sm border border-gold-500/10 grid grid-cols-1 md:grid-cols-3 gap-8 items-center"
            >
              {/* Photo & Role */}
              <div className="flex flex-col items-center text-center shrink-0">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-white shadow-md relative">
                  <img
                    src={translatedCurrent.image}
                    alt={translatedCurrent.name}
                    loading="lazy"
                    decoding="async"
                    width="200"
                    height="200"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h4 className="mt-4 font-sans font-bold text-charcoal-900 text-base">
                  {translatedCurrent.name}
                </h4>
                <span className="text-xs text-gold-600 font-semibold uppercase tracking-wider mt-1 block">
                  {translatedCurrent.role || 'Patron'}
                </span>
              </div>

              {/* Stars & Text Review */}
              <div className="md:col-span-2 flex flex-col justify-center text-center md:text-left">
                {/* Stars */}
                <div className="flex justify-center md:justify-start gap-1 mb-4 text-amber-500">
                  {[...Array(translatedCurrent.rating)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-amber-500" />
                  ))}
                </div>

                <p className="text-gray-600 text-sm sm:text-base leading-relaxed italic font-light">
                  "{translatedCurrent.review}"
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex justify-center items-center gap-6 mt-10">
            <button
              onClick={handlePrev}
              className="p-3.5 rounded-full bg-cream-50 hover:bg-gold-500 hover:text-charcoal-900 border border-gold-500/15 text-charcoal-900 shadow hover:shadow-lg transition-all cursor-pointer bg-transparent"
              aria-label="Previous Review"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Slider Dots */}
            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveIndex(i)}
                  className={`h-2 rounded-full transition-all cursor-pointer border-none ${
                    activeIndex === i ? 'w-6 bg-gold-500' : 'w-2 bg-gray-300 hover:bg-gray-400'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3.5 rounded-full bg-cream-50 hover:bg-gold-500 hover:text-charcoal-900 border border-gold-500/15 text-charcoal-900 shadow hover:shadow-lg transition-all cursor-pointer bg-transparent"
              aria-label="Next Review"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
