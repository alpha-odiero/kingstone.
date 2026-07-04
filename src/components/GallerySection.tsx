import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, Maximize2, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data';
import { Language, TRANSLATIONS } from '../translations';

interface GallerySectionProps {
  language: Language;
}

export default function GallerySection({ language }: GallerySectionProps) {
  const [activeFilter, setActiveFilter] = useState<'All' | 'food' | 'drinks' | 'interior' | 'outdoor' | 'kitchen' | 'events' | 'customers'>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const t = TRANSLATIONS[language];

  const filters: { label: string; value: typeof activeFilter }[] = [
    { label: language === 'en' ? 'All Photos' : 'Picha Zote', value: 'All' },
    { label: language === 'en' ? 'Kenyan Foods' : 'Vyakula vya Kenya', value: 'food' },
    { label: language === 'en' ? 'Tropical Drinks' : 'Vinywaji vya Kitropiki', value: 'drinks' },
    { label: language === 'en' ? 'Luxe Interior' : 'Ndani ya Kifahari', value: 'interior' },
    { label: language === 'en' ? 'Outdoor Patio' : 'Ua wa Nje', value: 'outdoor' },
    { label: language === 'en' ? 'Hygiene Kitchen' : 'Jiko la Kisasa', value: 'kitchen' },
    { label: language === 'en' ? 'Private Events' : 'Sherehe Binafsi', value: 'events' },
    { label: language === 'en' ? 'Our Patrons' : 'Wateja Wetu', value: 'customers' },
  ];

  const categoryTranslations: Record<string, string> = {
    food: language === 'en' ? 'Food' : 'Chakula',
    drinks: language === 'en' ? 'Drinks' : 'Vinywaji',
    interior: language === 'en' ? 'Interior' : 'Ndani',
    outdoor: language === 'en' ? 'Outdoor' : 'Nje',
    kitchen: language === 'en' ? 'Kitchen' : 'Jiko',
    events: language === 'en' ? 'Events' : 'Sherehe',
    customers: language === 'en' ? 'Patrons' : 'Wateja',
  };

  const itemTranslations: Record<string, { title: string; subtitle?: string }> = {
    'Sizzling Nyama Choma Platters': {
      title: 'Sahani Maalum ya Nyama Choma',
      subtitle: 'Nyama laini na moto iliyochomwa kwa utaalamu.'
    },
    'Whole Fried Tilapia with Sautéed Greens': {
      title: 'Mbuta Mzima wa Kukaanga na Sukuma Wiki',
      subtitle: 'Samaki mtamu kutoka Ziwa Victoria akiwa na kachumbari.'
    },
    'Cold Pressed Tropical Mango & Passion Juices': {
      title: 'Juisi za Maembe na Passion Zilizokamuliwa Kiasili',
      subtitle: 'Vinywaji safi na vyenye afya vya kitropiki.'
    },
    'Luxurious Main Dining Hall with Elegant Gold Trim': {
      title: 'Ukumbi Mkuu wa Kula wa Kifahari',
      subtitle: 'Mazingira ya kifahari yenye nakshi za dhahabu na utulivu mwingi.'
    },
    'Vibrant Al Fresco Terrace Dining Area': {
      title: 'Eneo la Terasi la Nje la Kuvutia',
      subtitle: 'Kula chini ya anga safi ya Nairobi na upepo mwanana.'
    },
    'Pristine Kitchen with State-of-the-Art Charcoal Grills': {
      title: 'Jiko la Kisasa la Kusafiri kwa Usafi',
      subtitle: 'Mahali ambapo ladha halisi na usafi hukutana kutoa chakula salama.'
    },
    'Elegant Private Cultural Celebrations & Live Band Venue': {
      title: 'Eneo la Sherehe Binafsi za Kitamaduni na Muziki wa Live',
      subtitle: 'Ukumbi wetu maalum wa muziki, bendi, na karamu za kitamaduni.'
    },
    'Delighted Families Sharing Memories over Feast Plates': {
      title: 'Familia Zenye Furaha Zikishiriki Chakula Pamoja',
      subtitle: 'Wateja wetu wanaothaminiwa wakifurahia mlo wa mchana wa kifalme.'
    },
  };

  const getTranslatedItem = (item: { title: string }) => {
    if (language === 'en') return { title: item.title, subtitle: 'Serving genuine Kenyan flavor with hospitality. Daily in Nairobi.' };
    const found = itemTranslations[item.title];
    return found ? {
      title: found.title,
      subtitle: found.subtitle || 'Kuhudumia ladha halisi ya Kenya kwa ukarimu kila siku Nairobi.'
    } : {
      title: item.title,
      subtitle: 'Kuhudumia ladha halisi ya Kenya kwa ukarimu kila siku Nairobi.'
    };
  };

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    if (activeFilter === 'All') return true;
    return item.category === activeFilter;
  });

  const handleNext = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
  };

  const handlePrev = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
  };

  return (
    <section id="gallery" className="py-24 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-gold-600 font-semibold tracking-widest uppercase">
            {language === 'en' ? 'The Visual Journal' : 'Jarida la Picha'}
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-sans font-bold text-charcoal-900 tracking-tight">
            {t.galleryTitle}
          </p>
          <div className="mt-4 w-12 h-1 bg-gold-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-500 font-light text-sm sm:text-base">
            {t.galleryPara}
          </p>
        </div>

        {/* Gallery Filter Pills */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => {
                setActiveFilter(f.value);
                setLightboxIndex(null);
              }}
              className={`px-4.5 py-2 rounded-full text-xs sm:text-sm font-medium tracking-wide transition-all border cursor-pointer ${
                activeFilter === f.value
                  ? 'bg-gold-500 text-charcoal-900 border-gold-500 font-semibold shadow'
                  : 'bg-cream-50 text-gray-500 hover:text-charcoal-900 border-gold-500/5 hover:border-gold-500/20'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => {
            const translated = getTranslatedItem(item);
            return (
              <motion.div
                layout
                key={item.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4 }}
                onClick={() => setLightboxIndex(index)}
                className="relative group rounded-2xl overflow-hidden aspect-square shadow-sm hover:shadow-xl transition-all duration-300 border border-gold-500/5 hover:border-gold-500/20 cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={translated.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                {/* Dynamic Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 via-charcoal-900/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="w-full">
                    <span className="text-[10px] uppercase tracking-widest text-gold-500 font-bold block mb-1">
                      {categoryTranslations[item.category] || item.category}
                    </span>
                    <h4 className="text-white text-sm sm:text-base font-semibold leading-tight flex items-center justify-between">
                      {translated.title}
                      <Maximize2 className="h-4 w-4 text-gold-500 shrink-0 ml-2" />
                    </h4>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* LIGHTBOX MODAL */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-charcoal-900/98 z-50 flex flex-col items-center justify-center p-4"
              onClick={() => setLightboxIndex(null)}
            >
              {/* Header Details */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-white z-55">
                <div className="flex items-center gap-2">
                  <ImageIcon className="h-5 w-5 text-gold-500" />
                  <span className="text-xs uppercase tracking-widest font-semibold text-gray-300">
                    {categoryTranslations[filteredItems[lightboxIndex].category] || filteredItems[lightboxIndex].category} Photo • {lightboxIndex + 1} of {filteredItems.length}
                  </span>
                </div>
                <button
                  onClick={() => setLightboxIndex(null)}
                  className="p-2 rounded-full bg-white/10 hover:bg-white/25 transition-colors cursor-pointer bg-transparent border-none"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Middle Navigation Content */}
              <div className="relative w-full max-w-5xl aspect-video flex items-center justify-center">
                
                {/* Left Button */}
                <button
                  onClick={handlePrev}
                  className="absolute left-2 sm:left-4 z-55 p-3 rounded-full bg-black/50 hover:bg-gold-500 hover:text-charcoal-900 text-white transition-all cursor-pointer bg-transparent border-none"
                >
                  <ChevronLeft className="h-6 w-6" />
                </button>

                {/* Expanded Image */}
                <motion.img
                  key={lightboxIndex}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  src={filteredItems[lightboxIndex].image}
                  alt={getTranslatedItem(filteredItems[lightboxIndex]).title}
                  decoding="async"
                  className="max-w-full max-h-[75vh] sm:max-h-[80vh] object-contain rounded-xl shadow-2xl"
                  onClick={(e) => e.stopPropagation()}
                  referrerPolicy="no-referrer"
                />

                {/* Right Button */}
                <button
                  onClick={handleNext}
                  className="absolute right-2 sm:right-4 z-55 p-3 rounded-full bg-black/50 hover:bg-gold-500 hover:text-charcoal-900 text-white transition-all cursor-pointer bg-transparent border-none"
                >
                  <ChevronRight className="h-6 w-6" />
                </button>
              </div>

              {/* Footer Title */}
              <div className="text-center mt-6 text-white max-w-xl">
                <h4 className="text-base sm:text-lg font-bold text-gold-500">
                  {getTranslatedItem(filteredItems[lightboxIndex]).title}
                </h4>
                <p className="text-xs text-gray-400 mt-1 font-light">
                  {getTranslatedItem(filteredItems[lightboxIndex]).subtitle}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
