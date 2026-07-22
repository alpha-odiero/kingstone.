import React from 'react';
import { Award, Flame, Heart, ChefHat } from 'lucide-react';
import { motion } from 'motion/react';
import { CHEFS } from '../data';
import { Language, TRANSLATIONS } from '../translations';

interface ChefsSectionProps {
  language: Language;
}

export default function ChefsSection({ language }: ChefsSectionProps) {
  const t = TRANSLATIONS[language];

  const chefTranslations: Record<string, { position: string; specialty: string; bio: string }> = {
    'Chef Brian Mwangi': {
      position: language === 'en' ? 'Executive Head Chef' : 'Mpishi Mkuu Kiongozi',
      specialty: language === 'en' ? 'Contemporary Kenyan Cuisine & Meat Grills' : 'Vyakula vya Kisasa vya Kenya na Nyama Choma',
      bio: language === 'en' 
        ? 'Chef Brian has spearheaded top-tier kitchens in Nairobi and Mombasa. He specializes in blending age-old African open-fire smoking techniques with modern culinary plating.'
        : 'Chef Brian ameongoza jiko la hadhi ya juu Nairobi na Mombasa. Alibobea katika kuchanganya mbinu za kitamaduni za moshi na uwasilishaji wa kisasa wa vyakula.'
    },
    'Chef Grace Atieno': {
      position: language === 'en' ? 'Senior Sous Chef' : 'Mpishi Msaidizi Mkuu',
      specialty: language === 'en' ? 'Coastal Seafood & Traditional African Greens' : 'Vyakula vya Baharini vya Pwani na Mboga za Kienyeji',
      bio: language === 'en'
        ? 'Growing up on the coast of Mombasa, Grace brings authentic maritime secrets and traditional knowledge of medicinal indigenous greens (Managu, Mrenda) to Kingstone.'
        : 'Grace alikulia Pwani ya Mombasa na analeta siri za vyakula vya baharini na mboga za kiasili za kienyeji (Managu, Mrenda) hapa Kingstone.'
    },
    'Chef Ali Hassan': {
      position: language === 'en' ? 'Master of Swahili Spices' : 'Mtaalamu wa Viungo vya Kiswahili',
      specialty: language === 'en' ? 'Authentic Pilau, Biryani, and samaki wa kupaka' : 'Pilau ya Kiasili, Biryani ya Kuku na Samaki wa Kupaka',
      bio: language === 'en'
        ? 'Ali is an expert on the intricate Swahili coast spice trade route history. He hand-grinds and ages all the dynamic pilau masalas used in our kitchen daily.'
        : 'Ali ni mtaalamu wa historia ya viungo vya Pwani ya Waswahili. Yeye husaga na kutayarisha pilau masala yetu safi ya kila siku.'
    },
    'Chef Mary Wanjiru': {
      position: language === 'en' ? 'Pastry & Dessert Artisanal Lead' : 'Kiongozi wa Vitafunio na Vitoweo',
      specialty: language === 'en' ? 'Tropical Fruit-Infused Confectioneries' : 'Keki na Vitafunio vya Matunda ya Kitropiki',
      bio: language === 'en'
        ? 'Mary combines rich Belgian chocolate structures with fresh local tropical outputs, crafting desserts that are uniquely sweet, fresh, and deeply Kenyan.'
        : 'Mary huchanganya chokoleti za hali ya juu na matunda safi ya kitropiki kutengeneza keki tamu za kienyeji zilizobuniwa kitaalamu.'
    }
  };

  const getTranslatedChef = (chef: typeof CHEFS[0]) => {
    const found = chefTranslations[chef.name];
    if (found) {
      return {
        ...chef,
        position: found.position,
        specialty: found.specialty,
        bio: found.bio
      };
    }
    return chef;
  };

  return (
    <section id="chefs" className="py-24 bg-cream-50 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-gold-600 font-semibold tracking-widest uppercase">
            {language === 'en' ? 'The Culinary Masters' : 'Mabingwa wa Mapishi'}
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-sans font-bold text-charcoal-900 tracking-tight">
            {t.chefsTitle}
          </p>
          <div className="mt-4 w-12 h-1 bg-gold-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-500 font-light text-sm sm:text-base">
            {t.chefsPara}
          </p>
        </div>

        {/* Chefs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {CHEFS.map((chef, index) => {
            const translated = getTranslatedChef(chef);
            return (
              <motion.div
                key={chef.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-gold-500/5 hover:border-gold-500/20 transition-all flex flex-col h-full group"
              >
                {/* Chef Photo */}
                <div className="relative h-72 overflow-hidden bg-gray-100">
                  <img
                    src={chef.image}
                    alt={chef.name}
                    loading="lazy"
                    decoding="async"
                    width="600"
                    height="800"
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/80 via-transparent to-transparent"></div>
                  
                  {/* Experience Badge */}
                  <div className="absolute top-4 right-4 bg-gold-500 text-charcoal-900 text-[10px] font-extrabold uppercase tracking-widest px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1">
                    <Award className="h-3.5 w-3.5" />
                    {chef.experience} {language === 'en' ? 'Years Exp' : 'Miaka Kazi'}
                  </div>
                </div>

                {/* Chef Info */}
                <div className="p-6 flex flex-col flex-grow text-center">
                  <h3 className="text-lg font-sans font-bold text-charcoal-900 group-hover:text-gold-600 transition-colors">
                    {chef.name}
                  </h3>
                  <span className="text-xs uppercase tracking-widest font-semibold text-gold-600 block mt-1">
                    {translated.position}
                  </span>

                  <div className="my-4 border-t border-gray-100 pt-4 flex flex-col gap-2 text-xs text-gray-600 font-light">
                    <p className="flex items-center justify-center gap-1.5 font-semibold text-charcoal-900 text-xs">
                      <ChefHat className="h-3.5 w-3.5 text-gold-500 shrink-0" />
                      {language === 'en' ? 'Specialty:' : 'Utaalamu:'} {translated.specialty}
                    </p>
                    <p className="leading-relaxed mt-2 italic text-gray-500 line-clamp-4">
                      "{translated.bio}"
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
