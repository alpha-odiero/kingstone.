import React, { useState } from 'react';
import { Utensils, Mail, Send, Phone, MapPin, Facebook, Instagram, Twitter, Heart } from 'lucide-react';
import { ABOUT_PAGE } from '../data';
import { Language, TRANSLATIONS } from '../translations';

interface FooterProps {
  language: Language;
  onNavigate: (page: string) => void;
  onOpenReview: () => void;
}

export default function Footer({ language, onNavigate, onOpenReview }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const handleLinkClick = (page: string) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-charcoal-900 text-white overflow-hidden border-t border-gold-500/10">
      
      {/* Background Food Image with Dark 40-50% Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src={ABOUT_PAGE.images.primary}
          alt="Premium Charcoal Grilled Cuisine"
          className="w-full h-full object-cover object-center filter opacity-30 mix-blend-overlay"
          referrerPolicy="no-referrer"
        />
        {/* Deep linear gradient to guarantee absolute legibility */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900 via-charcoal-900/90 to-charcoal-900/70"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Main Footer Layout */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-b border-white/5 pb-12">
          
          {/* Logo & Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-gold-500 rounded-full flex items-center justify-center shadow-md">
                <Utensils className="h-4.5 w-4.5 text-charcoal-900" />
              </div>
              <div>
                <span className="font-sans font-extrabold text-lg tracking-tight text-white block">
                  KINGSTONE
                </span>
                <span className="block text-[8px] tracking-widest text-gold-500 uppercase -mt-1 font-semibold">
                  {language === 'en' ? 'RESTAURANT' : 'MGAHAWA'}
                </span>
              </div>
            </div>
            
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              {language === 'en'
                ? 'Kingstone is dedicated to preserving the deep, genuine soul of traditional Kenyan recipes, serving them in an elegant, modern, high-end fine dining ambiance in Nairobi.'
                : 'Kingstone imejitolea kuhifadhi ladha asili ya mapishi ya kitamaduni ya Kenya, na kuyahudumia katika mazingira ya kifahari na ya kisasa ya mlo Nairobi.'}
            </p>

            {/* Social Icons */}
            <div className="flex gap-3 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 hover:bg-gold-500 hover:text-charcoal-900 transition-all flex items-center justify-center text-gray-400">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 hover:bg-gold-500 hover:text-charcoal-900 transition-all flex items-center justify-center text-gray-400">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white/5 hover:bg-gold-500 hover:text-charcoal-900 transition-all flex items-center justify-center text-gray-400">
                <Twitter className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-sans font-bold text-gold-500 uppercase tracking-widest mb-4">
              {language === 'en' ? 'Quick Links' : 'Viungo vya Haraka'}
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm font-light text-gray-400">
              <li>
                <button
                  onClick={() => handleLinkClick('home')}
                  className="hover:text-gold-500 transition-colors cursor-pointer text-left bg-transparent border-none p-0 focus:outline-none"
                >
                  {language === 'en' ? 'Home Base' : 'Mwanzo'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('about')}
                  className="hover:text-gold-500 transition-colors cursor-pointer text-left bg-transparent border-none p-0 focus:outline-none"
                >
                  {language === 'en' ? 'Our Legacy Story' : 'Kuhusu Sisi'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('menu')}
                  className="hover:text-gold-500 transition-colors cursor-pointer text-left bg-transparent border-none p-0 focus:outline-none"
                >
                  {language === 'en' ? 'Savor Food Menu' : 'Orodha ya Vyakula'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('build-meal')}
                  className="hover:text-gold-500 transition-colors cursor-pointer text-left bg-transparent border-none p-0 focus:outline-none"
                >
                  {language === 'en' ? 'Custom Plate Customizer' : 'Unda Sahani Yako'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('gallery')}
                  className="hover:text-gold-500 transition-colors cursor-pointer text-left bg-transparent border-none p-0 focus:outline-none"
                >
                  {language === 'en' ? 'Photo Journals' : 'Picha Zetu'}
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('about')}
                  className="hover:text-gold-500 transition-colors cursor-pointer text-left bg-transparent border-none p-0 focus:outline-none"
                >
                  {language === 'en' ? 'Master Chefs' : 'Mabingwa wa Mapishi'}
                </button>
              </li>
              <li>
                <button
                  onClick={onOpenReview}
                  className="hover:text-gold-500 font-medium transition-colors cursor-pointer text-left bg-transparent border-none p-0 focus:outline-none flex items-center gap-1"
                >
                  ★ {language === 'en' ? 'Leave a Review' : 'Toa Mapitio'}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info details */}
          <div>
            <h4 className="text-sm font-sans font-bold text-gold-500 uppercase tracking-widest mb-4">
              {language === 'en' ? 'Get in Touch' : 'Wasiliana Nasi'}
            </h4>
            <ul className="space-y-3.5 text-xs text-gray-400 font-light">
              <li className="flex items-start gap-3">
                <MapPin className="h-4.5 w-4.5 text-gold-500 shrink-0" />
                <a 
                  href="https://maps.app.goo.gl/yhsFEPxkUPGELPEC9" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-gold-500 transition-colors duration-200 underline decoration-gold-500/20 hover:decoration-gold-500/80"
                >
                  Kimathi Street, Central Nairobi, Kenya
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4.5 w-4.5 text-gold-500 shrink-0" />
                <span>+254 141 930 750</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4.5 w-4.5 text-gold-500 shrink-0" />
                <span>reservations@kingstone.co.ke</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Subscription */}
          <div>
            <h4 className="text-sm font-sans font-bold text-gold-500 uppercase tracking-widest mb-4">
              {language === 'en' ? 'The Royal Gazette' : 'Jarida la Kifalme'}
            </h4>
            <p className="text-xs text-gray-400 leading-relaxed font-light mb-4">
              {language === 'en'
                ? 'Subscribe to receive updates on weekend live jazz bands, newly curated seasonal menus, and exclusive chef tables.'
                : 'Jiandikishe kupokea habari kuhusu bendi za muziki wa jazz wikendi, vyakula vipya vya msimu, na matukio maalum ya mpishi.'}
            </p>

            {subscribed ? (
              <span className="block text-xs font-semibold text-emerald-500 bg-emerald-500/10 border border-emerald-500/20 px-3 py-2 rounded-lg text-center">
                {language === 'en' ? '✓ Enrolled Successfully!' : '✓ Umesajiliwa Kikamilifu!'}
              </span>
            ) : (
              <form onSubmit={handleSubscribe} className="relative mt-2">
                <input
                  type="email"
                  required
                  placeholder={language === 'en' ? 'Your Email Address' : 'Anwani yako ya Barua Pepe'}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-gold-500 text-white placeholder-gray-500"
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bottom-1 px-3 bg-gold-500 hover:bg-gold-600 text-charcoal-900 rounded-md flex items-center justify-center transition-colors cursor-pointer border-none"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Copyright Footer */}
        <div className="flex flex-col sm:flex-row justify-between items-center text-xs text-gray-500 font-light mt-10">
          <p>
            {language === 'en'
              ? '© 2026 Kingstone Restaurant. All Rights Reserved. Kenya.'
              : '© 2026 Kingstone Restaurant. Haki Zote Zimehifadhiwa. Kenya.'}
          </p>
          <p className="flex items-center gap-1 mt-2 sm:mt-0">
            {language === 'en'
              ? 'Crafted with'
              : 'Imetengenezwa kwa'}{' '}
            <Heart className="h-3.5 w-3.5 text-gold-500 fill-gold-500" />{' '}
            {language === 'en'
              ? 'for Authentic Flavours.'
              : 'kwa ajili ya Ladha Halisi.'}
          </p>
        </div>

      </div>
    </footer>
  );
}
