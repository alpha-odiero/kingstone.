import React, { useState, useEffect } from 'react';
import { MessageCircle, Sun, Moon, Calendar, Sparkles, Utensils, Compass, Plus, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Language, TRANSLATIONS } from '../translations';

interface FloatingWhatsAppProps {
  language: Language;
  activePage: string;
  onNavigate: (page: string) => void;
}

export default function FloatingWhatsApp({ language, activePage, onNavigate }: FloatingWhatsAppProps) {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('kingstone_theme');
      if (saved) return saved === 'dark';
      return document.documentElement.classList.contains('dark');
    }
    return false;
  });

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('kingstone_theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('kingstone_theme', 'light');
    }
  }, [isDark]);

  const toggleDarkMode = () => {
    setIsDark(!isDark);
  };

  const handleWhatsAppClick = () => {
    const phoneNumber = '254141930750';
    const message = language === 'en'
      ? encodeURIComponent('Hello Kingstone Restaurant, I am browsing your premium website and would like to make an inquiry!')
      : encodeURIComponent('Habari Kingstone Restaurant, ninavinjari tovuti yenu nzuri na ningependa kuuliza swali!');
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  const navActions = [
    {
      id: 'reservations',
      labelEn: 'Book Table',
      labelSw: 'Weka Nafasi',
      icon: Calendar,
      page: 'reservations',
      color: 'hover:border-gold-500 hover:text-gold-500',
    },
    {
      id: 'build-meal',
      labelEn: 'Build Plate',
      labelSw: 'Jenga Sahani',
      icon: Sparkles,
      page: 'build-meal',
      color: 'hover:border-amber-500 hover:text-amber-500',
    },
    {
      id: 'menu',
      labelEn: 'View Menu',
      labelSw: 'Ona Menyu',
      icon: Utensils,
      page: 'menu',
      color: 'hover:border-emerald-500 hover:text-emerald-500',
    },
  ];

  return (
    <div 
      className="fixed z-40 flex flex-col gap-2.5 items-center"
      style={{ 
        left: '1rem',
        bottom: 'calc(1.5rem + env(safe-area-inset-bottom))'
      }}
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      {/* Context-Aware Animated Vertical Shortcut Stack */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 15, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.9 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className="flex flex-col gap-2.5 items-center mb-1"
          >
            {navActions.map((action, idx) => {
              const Icon = action.icon;
              const isActive = activePage === action.page;
              const label = language === 'en' ? action.labelEn : action.labelSw;
              
              return (
                <motion.button
                  key={action.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  onClick={() => onNavigate(action.page)}
                  className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shadow-lg cursor-pointer border transition-all duration-300 relative group ${
                    isActive 
                      ? 'bg-gold-500 text-charcoal-900 border-gold-500' 
                      : 'bg-white dark:bg-charcoal-800 text-charcoal-900 dark:text-cream-100 border-gray-200 dark:border-white/10'
                  } ${action.color}`}
                  title={label}
                  aria-label={label}
                >
                  <Icon className="h-4.5 w-4.5 sm:h-5 sm:w-5" />
                  
                  {/* Floating tooltip label sliding out to the right */}
                  <span className="absolute left-full ml-3 px-3 py-1.5 bg-charcoal-900/90 text-white dark:bg-cream-100 dark:text-charcoal-900 text-[10px] sm:text-xs font-bold uppercase tracking-wider rounded-md shadow-xl pointer-events-none opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap z-50">
                    {label}
                  </span>

                  {/* Active Indicator dot */}
                  {isActive && (
                    <span className="absolute -top-0.5 -right-0.5 flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-charcoal-900 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-charcoal-900"></span>
                    </span>
                  )}
                </motion.button>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mini Sun/Moon Theme Toggle Button (Always Available) */}
      <button
        onClick={toggleDarkMode}
        className="bg-white dark:bg-charcoal-800 text-charcoal-900 dark:text-gold-500 border border-gray-200 dark:border-white/10 w-11 h-11 sm:w-12 sm:h-12 rounded-full shadow-lg cursor-pointer hover:scale-110 active:scale-95 transition-all duration-300 flex items-center justify-center group relative"
        title={language === 'en' ? 'Toggle Theme' : 'Badilisha Mandhari'}
        aria-label={language === 'en' ? 'Toggle Theme' : 'Badilisha Mandhari'}
      >
        {isDark ? (
          <Sun className="h-4.5 w-4.5 text-amber-500 group-hover:rotate-45 transition-transform duration-300" />
        ) : (
          <Moon className="h-4.5 w-4.5 text-charcoal-900 group-hover:-rotate-12 transition-transform duration-300" />
        )}
        <span className="absolute left-full ml-3 px-3 py-1.5 bg-charcoal-900/90 text-white dark:bg-cream-100 dark:text-charcoal-900 text-[10px] sm:text-xs font-bold uppercase tracking-wider rounded-md shadow-xl pointer-events-none opacity-0 group-hover:opacity-100 translate-x-[-10px] group-hover:translate-x-0 transition-all duration-300 whitespace-nowrap z-50">
          {language === 'en' ? 'Toggle Theme' : 'Badilisha Mandhari'}
        </span>
      </button>

      {/* Primary Floating Action Trigger (Hub Trigger / WhatsApp Contact) */}
      <div className="relative group">
        {/* Toggle Hub Indicator (plus icon that animates when hovered) */}
        <div className="absolute -top-1.5 -right-1.5 bg-gold-500 text-charcoal-900 w-5 h-5 rounded-full flex items-center justify-center border border-white dark:border-charcoal-900 shadow-sm transition-transform duration-300 group-hover:rotate-180 z-10 pointer-events-none">
          {isOpen ? <X className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
        </div>

        <button
          onClick={handleWhatsAppClick}
          className={`text-white p-2.5 sm:p-4 rounded-full shadow-2xl transition-all duration-300 flex items-center justify-center cursor-pointer active:scale-95 hover:-translate-y-1 border-none ${
            isDark 
              ? 'bg-forest-700 hover:bg-forest-800' 
              : 'bg-[#25D366] hover:bg-[#20ba5a]'
          }`}
          style={{ 
            boxShadow: isDark 
              ? '0 12px 24px rgba(27, 67, 35, 0.4)' 
              : '0 12px 24px rgba(37, 211, 102, 0.3)'
          }}
          aria-label={language === 'en' ? 'Contact on WhatsApp' : 'Wasiliana nasi kupitia WhatsApp'}
        >
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 font-sans font-semibold text-[10px] sm:text-xs tracking-wider uppercase whitespace-nowrap block mr-0 group-hover:mr-2">
            {language === 'en' ? 'Chat with Us' : 'Wasiliana Nasi'}
          </span>
          <MessageCircle className="h-5 w-5 sm:h-6 sm:w-6 text-white shrink-0 group-hover:rotate-6 transition-transform" />
        </button>
      </div>
    </div>
  );
}
