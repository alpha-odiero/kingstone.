import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Globe, Search, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';
import { Language, TRANSLATIONS } from '../translations';

const logoImage = new URL('../../assets/images/k logo.png', import.meta.url).href;

interface NavbarProps {
  cart: CartItem[];
  onOpenCart: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  activePage: string;
  setActivePage: (page: string) => void;
}

export default function Navbar({
  cart,
  onOpenCart,
  language,
  setLanguage,
  activePage,
  setActivePage,
}: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const t = TRANSLATIONS[language];

  const navLinks = [
    { id: 'home', name: t.home },
    { id: 'about', name: t.about },
    { id: 'menu', name: t.menu },
    { id: 'build-meal', name: t.buildMeal },
    { id: 'gallery', name: t.gallery },
    { id: 'reservations', name: t.reservations },
    { id: 'orders', name: t.orderNav },
    { id: 'blog', name: t.blog },
    { id: 'contact', name: t.contact },
  ];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalCartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const handleLinkClick = (id: string) => {
    setIsOpen(false);
    setActivePage(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav
        id="navbar"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled || activePage !== 'home'
            ? 'bg-charcoal-900 shadow-xl border-b border-gold-500/25 py-2.5 sm:py-3'
            : 'bg-charcoal-900/90 backdrop-blur-md shadow-lg border-b border-white/10 py-3.5 sm:py-4'
        }`}
      >
        <div className="w-full px-4 sm:px-6 lg:px-12">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <button
                onClick={() => handleLinkClick('home')}
                className="flex items-center group cursor-pointer text-left bg-transparent border-none p-0 focus:outline-none"
              >
                <img
                  src={logoImage}
                  alt="Kingstone Restaurant"
                  width="160"
                  height="48"
                  decoding="async"
                  className="h-10 sm:h-12 w-auto group-hover:opacity-80 transition-opacity shrink-0"
                />
              </button>
            </div>

            {/* Desktop Navigation Links — Centered */}
            <div className="hidden lg:flex items-center absolute left-1/2 -translate-x-1/2 gap-0.5 xl:gap-1">
              {navLinks.map((link) => {
                const isActive = activePage === link.id;
                return (
                  <button
                    key={link.id}
                    onClick={() => handleLinkClick(link.id)}
                    className={`relative px-2 xl:px-3 py-2 text-xs xl:text-sm font-medium tracking-wide transition-all duration-200 cursor-pointer whitespace-nowrap flex items-center gap-1 ${
                      isActive
                        ? 'text-gold-500'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    <span>{link.name}</span>
                    {link.id === 'menu' && (
                      <span className="relative flex h-2 w-2 ml-0.5 shrink-0">
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-500"></span>
                      </span>
                    )}
                    {/* Active underline indicator */}
                    {isActive && (
                      <motion.span
                        layoutId="nav-underline"
                        className="absolute bottom-0 left-2 right-2 h-0.5 bg-gold-500 rounded-full"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Right-side Icons: Search, User, Cart, Language, Hamburger */}
            <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
              {/* Search */}
              <button
                className="hidden sm:flex p-2 rounded-full text-gray-400 hover:text-gold-500 hover:bg-white/5 transition-colors cursor-pointer"
                aria-label="Search"
              >
                <Search className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>

              {/* User Account */}
              <button
                className="hidden sm:flex p-2 rounded-full text-gray-400 hover:text-gold-500 hover:bg-white/5 transition-colors cursor-pointer"
                aria-label="Account"
              >
                <User className="h-4 w-4 sm:h-5 sm:w-5" />
              </button>

              {/* Language Switcher */}
              <div className="flex items-center gap-0.5 sm:gap-1 bg-white/10 px-1.5 py-0.5 sm:px-2.5 sm:py-1 rounded-full border border-white/10 shrink-0">
                <Globe className="hidden xs:inline-block h-3.5 w-3.5 text-gold-500 shrink-0" />
                <button
                  onClick={() => setLanguage('en')}
                  className={`px-1.5 py-0.5 sm:px-2 rounded-full text-[8px] sm:text-[10px] font-extrabold transition-all cursor-pointer ${
                    language === 'en' ? 'bg-gold-500 text-charcoal-900 shadow-sm' : 'text-gray-400 hover:text-white'
                  }`}
                  aria-label="Switch to English"
                >
                  EN
                </button>
                <button
                  onClick={() => setLanguage('sw')}
                  className={`px-1.5 py-0.5 sm:px-2 rounded-full text-[8px] sm:text-[10px] font-extrabold transition-all cursor-pointer ${
                    language === 'sw' ? 'bg-gold-500 text-charcoal-900 shadow-sm' : 'text-gray-400 hover:text-white'
                  }`}
                  aria-label="Badili hadi Kiswahili"
                >
                  SW
                </button>
              </div>

              {/* Cart */}
              <button
                id="cart-toggle-btn"
                onClick={onOpenCart}
                className="relative p-2 sm:p-2.5 rounded-full bg-gold-500 hover:bg-gold-600 text-charcoal-900 transition-colors duration-200 focus:outline-none shadow-md cursor-pointer shrink-0"
                aria-label="Shopping Cart"
              >
                <ShoppingBag className="h-4 w-4 sm:h-5 sm:w-5" />
                {totalCartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-600 text-white font-bold text-[9px] sm:text-xs w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center border border-charcoal-900">
                    {totalCartCount}
                  </span>
                )}
              </button>

              {/* Mobile Hamburger */}
              <button
                id="mobile-nav-toggle"
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-1.5 sm:p-2 rounded-md text-gray-300 hover:text-white hover:bg-white/10 transition-colors cursor-pointer shrink-0"
                aria-label="Toggle Menu"
              >
                {isOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6 text-gold-500" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Panel */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="lg:hidden bg-charcoal-900/98 border-t border-gold-500/20 backdrop-blur-md"
            >
              <div className="px-2 pt-2 pb-6 space-y-1 sm:px-3 text-center">
                {navLinks.map((link) => {
                  const isActive = activePage === link.id;
                  return (
                    <button
                      key={link.id}
                      onClick={() => handleLinkClick(link.id)}
                      className={`w-full px-4 py-3 text-base font-medium tracking-wider border-b border-white/5 transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                        isActive
                          ? 'text-gold-500 bg-white/5 font-semibold'
                          : 'text-gray-300 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <span>{link.name}</span>
                      {link.id === 'menu' && (
                        <span className="relative flex h-2.5 w-2.5 ml-0.5 shrink-0">
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gold-500"></span>
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </>
  );
}
