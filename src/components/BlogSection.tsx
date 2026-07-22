import React from 'react';
import { Calendar, User, Clock, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BLOG_POSTS } from '../data';
import { Language, TRANSLATIONS } from '../translations';

interface BlogSectionProps {
  language: Language;
}

export default function BlogSection({ language }: BlogSectionProps) {
  const t = TRANSLATIONS[language];

  const blogTranslations: Record<string, { category: string; title: string; excerpt: string }> = {
    'The Science of Perfect Nyama Choma: Hardwood vs. Charcoal': {
      category: language === 'en' ? 'Culinary' : 'Sanaa ya Mapishi',
      title: language === 'en' ? 'The Science of Perfect Nyama Choma: Hardwood vs. Charcoal' : 'Sayansi ya Nyama Choma Kamilifu: Kuni vs. Mkaa',
      excerpt: language === 'en'
        ? 'Explore why Acacia wood smoke adds a completely unique, buttery aroma profile to roasted goat meat compared to standard industrial charcoals.'
        : 'Gundua jinsi moshi wa kuni za Acacia unavyoongeza harufu ya kipekee na ladha nzuri kwenye nyama ya mbuzi ikilinganishwa na mkaa wa kawaida wa viwandani.'
    },
    'Why Indigenous Greens like Managu & Terere are Nutritional Superfoods': {
      category: language === 'en' ? 'Nutrition' : 'Afya na Lishe',
      title: language === 'en' ? 'Why Indigenous Greens like Managu & Terere are Nutritional Superfoods' : 'Kwa Nini Mboga za Kienyeji kama Managu na Terere ni Vyakula Bora vya Afya',
      excerpt: language === 'en'
        ? 'A deep dive with our culinary team into the incredible iron, calcium, and antioxidant density hidden inside traditional African leafy green dishes.'
        : 'Uchambuzi wa kina na timu yetu ya mapishi kuhusu wingi wa madini ya chuma, kalsiamu, na vioksidishaji vilivyofichwa ndani ya mboga hizi za asili za Afrika.'
    },
    'The Secret Trade Routes Behind the Swahili Coast Spice Legacy': {
      category: language === 'en' ? 'History' : 'Historia',
      title: language === 'en' ? 'The Secret Trade Routes Behind the Swahili Coast Spice Legacy' : 'Njia za Siri za Biashara Nyuma ya Viungo vya Pwani ya Waswahili',
      excerpt: language === 'en'
        ? 'Uncovering centuries of maritime Indian Ocean trading that shaped modern pilau, biryani, and direct cardamom-clove pairings in Mombasa.'
        : 'Kufunua karne nyingi za biashara ya Bahari ya Hindi iliyounda pilau ya sasa, biryani, na mchanganyiko wa iliki na karafuu huko Mombasa.'
    }
  };

  const getTranslatedPost = (post: typeof BLOG_POSTS[0]) => {
    const found = blogTranslations[post.title];
    if (found) {
      return {
        ...post,
        category: found.category,
        title: found.title,
        excerpt: found.excerpt
      };
    }
    return post;
  };

  return (
    <section id="blog" className="py-24 bg-white scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-base text-gold-600 font-semibold tracking-widest uppercase">
            {language === 'en' ? 'The Sovereign Chronicle' : 'Jarida la Kingstone'}
          </h2>
          <p className="mt-2 text-3xl sm:text-4xl font-sans font-bold text-charcoal-900 tracking-tight">
            {t.blogTitle}
          </p>
          <div className="mt-4 w-12 h-1 bg-gold-500 mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-500 font-light text-sm sm:text-base">
            {t.blogPara}
          </p>
        </div>

        {/* Blog Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BLOG_POSTS.map((post, index) => {
            const translated = getTranslatedPost(post);
            return (
              <motion.article
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-cream-50 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl border border-gold-500/5 hover:border-gold-500/20 transition-all flex flex-col h-full group"
              >
                {/* Blog Photo with Category Badge */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={post.image}
                    alt={translated.title}
                    loading="lazy"
                    decoding="async"
                    width="1200"
                    height="600"
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-4 left-4 bg-gold-500 text-charcoal-900 text-[10px] font-bold px-3 py-1.5 rounded-full shadow-lg">
                    {translated.category}
                  </div>
                </div>

                {/* Blog Info Content */}
                <div className="p-6 flex flex-col flex-grow">
                  {/* Meta Details */}
                  <div className="flex items-center gap-4 text-gray-400 text-xs font-light mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 text-gold-500" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-gold-500" />
                      {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-sans font-bold text-charcoal-900 group-hover:text-gold-600 transition-colors tracking-tight leading-snug">
                    {translated.title}
                  </h3>
                  
                  <p className="mt-3 text-gray-500 text-xs sm:text-sm leading-relaxed font-light flex-grow">
                    {translated.excerpt}
                  </p>

                  {/* Author & Button */}
                  <div className="mt-6 border-t border-gray-100 pt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-gold-500/10 flex items-center justify-center font-bold text-xs text-gold-600">
                        {post.author[5] || 'A'}
                      </div>
                      <span className="text-xs font-semibold text-charcoal-900">
                        {language === 'en' ? `By ${post.author}` : `Na ${post.author}`}
                      </span>
                    </div>
                    <button
                      onClick={() => alert(language === 'en'
                        ? `This blog post ("${translated.title}") is part of our interactive frontend preview.`
                        : `Makala hii ya blogu ("${translated.title}") ni sehemu ya maonyesho yetu ya mbele.`)}
                      className="text-xs font-bold text-gold-600 hover:text-gold-700 flex items-center gap-1 transition-all group/btn cursor-pointer bg-transparent border-none"
                    >
                      {language === 'en' ? 'Read More' : 'Soma Zaidi'}
                      <ArrowRight className="h-3 w-3 group-hover/btn:translate-x-0.5 transition-transform" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
