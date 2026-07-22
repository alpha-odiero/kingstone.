import React from 'react';
import { Eye, Target, Flame, Sprout, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';
import { Language, TRANSLATIONS } from '../translations';
import { ABOUT_PAGE } from '../data';

interface AboutProps {
  language: Language;
}

export default function About({ language }: AboutProps) {
  const t = TRANSLATIONS[language];

  const values = ABOUT_PAGE.values.map((item) => ({
    title: language === 'en' ? item.title : item.title === 'Our Mission' ? 'Lengo Letu' : 'Maono Yetu',
    desc: language === 'en'
      ? item.desc
      : item.title === 'Our Mission'
        ? 'Kushiriki utajiri mkubwa wa urithi wa chakula wa Kenya na ulimwengu, tukihudumia vyakula vya asili vya kikaboni vilivyowekwa kwa ubora wa kitaaluma.'
        : 'Kusifiwa kama marudio makuu ya Afrika kwa gastronomy halisi ya kisasa, tukiunganisha mapishi ya asili ya mababu na viwango vya juu vya mlo.',
    icon: item.title === 'Our Mission' ? Target : Eye,
    bg: item.bg
  }));

  const pillars = ABOUT_PAGE.pillars.map((pillar) => {
    const translatedTitle = language === 'en'
      ? pillar.title
      : pillar.title === 'Locally Sourced Produce'
        ? 'Mazao ya Ndani'
        : pillar.title === 'Ancestral Culinary Heritage'
          ? 'Urithi wa Kiasili wa Mababu'
          : 'Usalama na Ukarimu Bila Maelezo';

    const translatedDesc = language === 'en'
      ? pillar.description
      : pillar.title === 'Locally Sourced Produce'
        ? 'Tunaamini katika usimamizi kamili wa mazingira na msaada wa kikanda. 100% ya mboga na nafaka zetu zinunuliwa kwa bei ya usawa kutoka kwa wakulima wadogo huko Limuru, Nakuru, na Machakos.'
        : pillar.title === 'Ancestral Culinary Heritage'
          ? 'Mapishi yetu hayajavumbuliwa katika maabara ya kisasa; yamerithiwa kutoka kwa kina mama na nyanya kote kote nchini Kenya, yakirekebishwa kwa ladha ya kisasa bila kupoteza asili yao halisi ya moshi.'
          : 'Tunafuata viwango vya usafi vya kiwango cha kliniki huku tukihifadhi ukarimu wa ukarimu, uliorejeshwa, na mlango wazi (Karibu) unaofafanua mikutano ya kitamaduni ya familia ya Kenya.';

    return {
      title: translatedTitle,
      description: translatedDesc,
      icon: pillar.title === 'Locally Sourced Produce' ? Sprout : pillar.title === 'Ancestral Culinary Heritage' ? Flame : ShieldCheck,
    };
  });

  return (
    <section id="about" className="py-24 bg-cream-50 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Story Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Collage */}
          <div className="grid grid-cols-2 gap-4 relative">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="rounded-2xl overflow-hidden shadow-md aspect-[4/5]"
              >
                <img
                  src={ABOUT_PAGE.images.primary}
                  alt="Kenyan Dining Sharing"
                  loading="lazy"
                  decoding="async"
                  width="800"
                  height="1000"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="rounded-2xl overflow-hidden shadow-md aspect-square bg-gold-500/10 flex items-center justify-center p-6 text-center border border-gold-500/20"
              >
                <div>
                  <span className="text-4xl font-extrabold text-gold-600 block">15+</span>
                  <span className="text-xs uppercase tracking-widest text-charcoal-900 font-bold mt-2 block">
                    {language === 'en' ? 'Years of Culinary Pride' : 'Miaka ya Kiburi cha Mapishi'}
                  </span>
                </div>
              </motion.div>
            </div>

            <div className="space-y-4 pt-12">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="rounded-2xl overflow-hidden shadow-md aspect-square"
              >
                <img
                  src={ABOUT_PAGE.images.secondary}
                  alt="Limuru Organic Farmland"
                  loading="lazy"
                  decoding="async"
                  width="800"
                  height="800"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="rounded-2xl overflow-hidden shadow-md aspect-[4/5]"
              >
                <img
                  src={ABOUT_PAGE.images.tertiary}
                  alt="Chef cooking with charcoal"
                  loading="lazy"
                  decoding="async"
                  width="800"
                  height="1000"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
          </div>

          {/* Text Story details */}
          <div>
            <h2 className="text-base text-gold-600 font-semibold tracking-widest uppercase">{t.aboutHeading}</h2>
            <h3 className="mt-2 text-3xl sm:text-4xl font-sans font-bold text-charcoal-900 tracking-tight">
              {t.aboutTitle}
            </h3>
            <div className="mt-4 w-12 h-1 bg-gold-500 rounded-full"></div>

            <p className="mt-6 text-gray-500 text-sm sm:text-base leading-relaxed font-light">
              {t.aboutPara1}
            </p>
            <p className="mt-4 text-gray-500 text-sm sm:text-base leading-relaxed font-light">
              {t.aboutPara2}
            </p>
            <p className="mt-4 text-gray-500 text-sm sm:text-base leading-relaxed font-light">
              {t.aboutPara3}
            </p>

            {/* Mission Vision Side-By-Side */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {values.map((v) => {
                const Icon = v.icon;
                return (
                  <div key={v.title} className="p-5 bg-white rounded-xl shadow-sm border border-gold-500/5">
                    <div className={`w-10 h-10 rounded-lg flex items-center justify-center mb-4 ${v.bg}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <h4 className="text-sm font-bold text-charcoal-900 uppercase tracking-wider">{v.title}</h4>
                    <p className="mt-2 text-xs text-gray-500 leading-relaxed font-light">
                      {v.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Pillars / Features Grid */}
        <div className="mt-24">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h3 className="text-2xl sm:text-3xl font-sans font-bold text-charcoal-900 tracking-tight">
              {language === 'en' ? 'The Sacred Pillars of Kingstone' : 'Nguzo Takatifu za Kingstone'}
            </h3>
            <p className="mt-3 text-gray-500 text-xs sm:text-sm font-light">
              {language === 'en'
                ? 'How we preserve traditional values, respect regional ecology, and deliver high-contrast premium results.'
                : 'Jinsi tunavyohifadhi maadili ya kitamaduni, kuheshimu ikolojia ya kikanda, na kutoa matokeo bora ya kwanza.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg border border-gold-500/5 hover:border-gold-500/20 transition-all group"
                >
                  <div className="w-12 h-12 bg-gold-500/10 text-gold-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-gold-500 group-hover:text-charcoal-900 transition-colors duration-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h4 className="text-base font-bold text-charcoal-900 mb-3">{pillar.title}</h4>
                  <p className="text-gray-500 text-xs sm:text-sm leading-relaxed font-light">
                    {pillar.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
