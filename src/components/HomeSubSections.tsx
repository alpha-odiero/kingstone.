import React from 'react';
import { Leaf, Flame, ShieldCheck, Star, Users, Award, ArrowRight, ShoppingBag, Wheat, Milk, Egg, Fish, Bean } from 'lucide-react';
import { motion } from 'motion/react';
import { MenuItem } from '../types';
import { ABOUT_PAGE, KINGSTONE_DIFFERENCE, MENU_ITEMS, VISUAL_INDULGENCE_GALLERY } from '../data';
import { Language, TRANSLATIONS, translateItem } from '../translations';

const localImage = (file: string) => new URL(`../../assets/images/${file}`, import.meta.url).href;

interface HomeSubSectionsProps {
  onAddToCart: (item: MenuItem) => void;
  language: Language;
  onNavigate: (page: string) => void;
}

export default function HomeSubSections({ onAddToCart, language, onNavigate }: HomeSubSectionsProps) {
  const t = TRANSLATIONS[language];

  // Grab specials
  const specials = MENU_ITEMS.filter((item) => item.isSpecial).slice(0, 3);

  const stats = [
    { value: '18k+', label: t.statsDinners, icon: Users },
    { value: '4.9', label: t.statsChefs, icon: Star },
    { value: '50+', label: t.statsIngredients, icon: Leaf },
    { value: '15+', label: t.statsYears, icon: Award },
  ];

  const features = [
    {
      title: t.featurePristineTitle,
      description: t.featurePristineDesc,
      icon: ShieldCheck,
      color: 'text-gold-600 bg-gold-50'
    },
    {
      title: t.featureAuthenticTitle,
      description: t.featureAuthenticDesc,
      icon: Flame,
      color: 'text-amber-600 bg-amber-50'
    },
    {
      title: t.featureDeliveryTitle,
      description: t.featureDeliveryDesc,
      icon: Leaf,
      color: 'text-emerald-600 bg-emerald-50'
    }
  ];

  const previewGallery = VISUAL_INDULGENCE_GALLERY.map((item) => ({
    image: item.image,
    title: language === 'en' ? item.titleEn : item.titleSw,
    alt: item.alt,
  }));

  return (
    <>
      {/* TODAY'S SPECIALS SECTION */}
      <section id="specials" className="py-24 bg-white scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-base text-gold-600 font-semibold tracking-widest uppercase">
              {language === 'en' ? 'Culinary Masterpieces' : 'Kazi Bora za Mapishi'}
            </h2>
            <p className="mt-2 text-3xl sm:text-4xl font-sans font-bold text-charcoal-900 tracking-tight">
              {t.specialsTitle}
            </p>
            <div className="mt-4 w-12 h-1 bg-gold-500 mx-auto rounded-full"></div>
            <p className="mt-4 text-gray-500 font-light text-sm sm:text-base">
              {t.specialsSubtitle}
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
            {specials.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-cream-50 rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 flex flex-col h-full border border-gold-500/10 hover:border-gold-500/30"
              >
                {/* Image Container with Badge */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={item.image}
                    alt={translateItem(language, item, 'name')}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-gold-500 text-charcoal-900 text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                    {language === 'en' ? "Chef's Choice" : 'Chaguo la Mpishi'}
                  </div>
                  <div className="absolute bottom-4 right-4 bg-charcoal-900/90 text-gold-500 text-sm font-bold px-4 py-1.5 rounded-full backdrop-blur-sm">
                    {t.menuPrice} {item.price.toLocaleString()}
                  </div>
                </div>

                {/* Card Info */}
                <div className="p-6 flex flex-col flex-grow">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-gold-600 tracking-wider uppercase bg-gold-500/10 px-2.5 py-1 rounded">
                      {translateItem(language, item, 'category')}
                    </span>
                  </div>
                  <h3 className="text-lg font-sans font-bold text-charcoal-900 group-hover:text-gold-600 transition-colors">
                    {translateItem(language, item, 'name')}
                  </h3>
                  <p className="mt-2 text-gray-500 text-xs sm:text-sm line-clamp-2 leading-relaxed flex-grow">
                    {translateItem(language, item, 'description')}
                  </p>

                  {/* Caloric Information & Allergen Icons */}
                  <div className="flex items-center justify-between flex-wrap gap-2 pt-2 border-t border-gold-500/10 mt-3 text-[10px] sm:text-xs">
                    {/* Calories */}
                    <div className="flex items-center gap-1 text-gray-500 font-medium shrink-0">
                      <Flame className="h-3.5 w-3.5 text-gold-600" />
                      <span>{item.calories} kcal</span>
                    </div>

                    {/* Allergen Badges */}
                    <div className="flex items-center gap-1 flex-wrap">
                      {item.allergens && item.allergens.length > 0 ? (
                        item.allergens.map((alg) => {
                          let badgeColor = 'bg-gray-100 text-gray-700';
                          let IconComponent = Bean;
                          if (alg === 'Gluten') {
                            badgeColor = 'bg-amber-100/80 text-amber-800 border border-amber-200/40';
                            IconComponent = Wheat;
                          }
                          if (alg === 'Dairy') {
                            badgeColor = 'bg-blue-100/80 text-blue-800 border border-blue-200/40';
                            IconComponent = Milk;
                          }
                          if (alg === 'Eggs') {
                            badgeColor = 'bg-yellow-100/80 text-yellow-800 border border-yellow-200/40';
                            IconComponent = Egg;
                          }
                          if (alg === 'Nuts') {
                            badgeColor = 'bg-amber-900/10 text-amber-900 border border-amber-950/10';
                            IconComponent = Bean;
                          }
                          if (alg === 'Fish') {
                            badgeColor = 'bg-cyan-100/80 text-cyan-800 border border-cyan-200/40';
                            IconComponent = Fish;
                          }

                          return (
                            <span
                              key={alg}
                              className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider ${badgeColor}`}
                              title={language === 'en' ? `Contains ${alg}` : `Ina ${alg}`}
                            >
                              <IconComponent className="h-2.5 w-2.5 shrink-0" />
                              {alg}
                            </span>
                          );
                        })
                      ) : (
                        <span className="inline-flex items-center gap-1 text-[9px] text-emerald-600 font-semibold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100/50 uppercase tracking-wider">
                          <ShieldCheck className="h-2.5 w-2.5 shrink-0" />
                          {language === 'en' ? 'Safe' : 'Salama'}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-4">
                    <button
                      onClick={() => onAddToCart(item)}
                      className="w-full py-3 bg-charcoal-900 hover:bg-gold-500 hover:text-charcoal-900 text-white font-medium rounded-lg transition-all duration-200 flex items-center justify-center gap-2 shadow hover:shadow-lg cursor-pointer"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      {t.specialsBtnAdd}
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => onNavigate('menu')}
              className="inline-flex items-center gap-2 text-gold-600 hover:text-gold-700 font-semibold text-sm transition-all group cursor-pointer bg-transparent border-none focus:outline-none"
            >
              {language === 'en' ? 'Explore Full Savor Menu' : 'Chunguza Savor Menyu Kamili'}
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section className="py-24 bg-cream-50 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Text details */}
            <div>
              <h2 className="text-base text-gold-600 font-semibold tracking-widest uppercase">
                {language === 'en' ? 'The Kingstone Difference' : 'Tofauti ya Kingstone'}
              </h2>
              <p className="mt-2 text-3xl sm:text-4xl font-sans font-bold text-charcoal-900 tracking-tight">
                {language === 'en' ? 'Authentic Taste, Hand-Crafted Luxury' : 'Ladha Halisi, Anasa Iliyoundwa kwa Mkono'}
              </p>
              <p className="mt-4 text-gray-500 font-light text-sm sm:text-base leading-relaxed">
                {language === 'en'
                  ? 'We believe that premium dining is built on architectural honesty and cultural preservation. We do not compromise on ingredients, time, or fire.'
                  : 'Tunaamini kuwa mlo mzuri unajengwa juu ya uaminifu wa kusanifu na kuhifadhi utamaduni. Hatubadiliki katika viungo, wakati, au moto.'}
              </p>

              <div className="mt-10 space-y-6">
                {features.map((feat) => {
                  const IconComponent = feat.icon;
                  return (
                    <div key={feat.title} className="flex gap-4">
                      <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${feat.color} shadow-sm`}>
                        <IconComponent className="h-6 w-6" />
                      </div>
                      <div>
                        <h4 className="text-base font-bold text-charcoal-900">{feat.title}</h4>
                        <p className="mt-1 text-gray-500 text-xs sm:text-sm leading-relaxed max-w-md">
                          {feat.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Collage/Image */}
            <div className="relative">
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-white">
                <img
                  src={KINGSTONE_DIFFERENCE.image}
                  alt={KINGSTONE_DIFFERENCE.alt}
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="900"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-xl max-w-xs border border-gold-100 hidden sm:block">
                <div className="flex gap-1.5 text-amber-500 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>
                <p className="text-xs text-charcoal-900 italic font-medium leading-relaxed">
                  {language === 'en'
                    ? '"Every plate is a tribute to Kenya. The warmth and premium plating are beyond compare!"'
                    : '"Kila sahani ni heshima kwa Kenya. Joto na uandishi wa kwanza ni bora zaidi!"'}
                </p>
                <span className="block text-[10px] uppercase tracking-widest text-gold-600 font-semibold mt-3">
                  {language === 'en' ? '— Ndegwa Maina, Critic' : '— Ndegwa Maina, Mkosoaji'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CUSTOMER STATISTICS */}
      <section className="py-16 bg-charcoal-900 text-white relative overflow-hidden">
        {/* Subtle background overlay */}
        <div className="absolute inset-0 opacity-10">
          <img
            src={localImage('about page.jpg')}
            alt="Chef plating premium cuisine"
            loading="lazy"
            decoding="async"
            width="1920"
            height="1080"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <div key={idx} className="p-4 flex flex-col items-center">
                  <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center border border-gold-500/20 mb-4">
                    <Icon className="h-5 w-5 text-gold-500" />
                  </div>
                  <span className="text-3xl sm:text-4xl font-sans font-bold text-gold-500 block">
                    {stat.value}
                  </span>
                  <span className="text-xs sm:text-sm text-gray-400 tracking-wider font-light mt-1 uppercase block">
                    {stat.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FEATURED GALLERY PREVIEW */}
      <section className="py-24 bg-white scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-base text-gold-600 font-semibold tracking-widest uppercase">
              {language === 'en' ? 'Visual Indulgence' : 'Furaha ya Visual'}
            </h2>
            <p className="mt-2 text-3xl sm:text-4xl font-sans font-bold text-charcoal-900 tracking-tight">
              {language === 'en' ? 'Captured Moments' : 'Nyakati Zilizorekodiwa'}
            </p>
            <div className="mt-4 w-12 h-1 bg-gold-500 mx-auto rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {previewGallery.map((pG, i) => (
              <div key={i} className="relative group rounded-2xl overflow-hidden aspect-[4/3] shadow-lg">
                <img
                  src={pG.image}
                  alt={pG.title}
                  loading="lazy"
                  decoding="async"
                  width="1200"
                  height="900"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/90 via-charcoal-900/30 to-transparent opacity-90"></div>
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-gold-500 text-[10px] font-bold tracking-widest uppercase block mb-1">
                    {language === 'en' ? 'Signature View' : 'Mtazamo Maalum'}
                  </span>
                  <h4 className="text-white text-base sm:text-lg font-bold tracking-tight">
                    {pG.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <button
              onClick={() => onNavigate('gallery')}
              className="px-6 py-3 bg-cream-100 hover:bg-gold-500 hover:text-charcoal-900 text-charcoal-900 font-semibold rounded-lg text-sm transition-all flex items-center justify-center gap-2 mx-auto cursor-pointer border border-gold-500/20"
            >
              {language === 'en' ? 'Browse Full Live Gallery' : 'Vinjari Matunzio Kamili'}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
