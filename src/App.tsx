import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HomeSubSections from './components/HomeSubSections';
import About from './components/About';
import MenuSection from './components/MenuSection';
import MealBuilder from './components/MealBuilder';
import GallerySection from './components/GallerySection';
import ChefsSection from './components/ChefsSection';
import TestimonialsSection from './components/TestimonialsSection';
import Reservations from './components/Reservations';
import BlogSection from './components/BlogSection';
import ContactSection from './components/ContactSection';
import OrderPage from './components/OrderPage';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import PromoModal from './components/PromoModal';
import FeedbackModal from './components/FeedbackModal';
import { CartItem, MenuItem } from './types';
import { Language } from './translations';

export default function App() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);
  const [language, setLanguage] = useState<Language>('en');
  const [activePage, setActivePage] = useState<string>('home');
  
  // Loyalty points checkout count
  const [checkoutCount, setCheckoutCount] = useState<number>(() => {
    const saved = localStorage.getItem('kingstone_checkout_count');
    return saved ? parseInt(saved, 10) : 0;
  });

  const handleCheckoutSuccess = () => {
    setCheckoutCount((prev) => {
      const next = prev + 1;
      localStorage.setItem('kingstone_checkout_count', next.toString());
      return next;
    });
  };

  // Standard menu item addition
  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => {
      const existing = prev.find((cartItem) => cartItem.menuItem?.id === item.id);
      if (existing) {
        return prev.map((cartItem) =>
          cartItem.menuItem?.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      }
      return [
        ...prev,
        {
          id: `item_${Date.now()}_${item.id}`,
          menuItem: item,
          quantity: 1,
        },
      ];
    });
    setIsCartOpen(true);
  };

  // Custom plate item addition
  const handleAddCustomMealToCart = (customMeal: {
    main: { name: string; price: number };
    protein: { name: string; price: number };
    vegetable: { name: string; price: number };
    extras: { name: string; price: number }[];
    drink: { name: string; price: number };
    totalPrice: number;
    quantity: number;
  }) => {
    setCart((prev) => [
      ...prev,
      {
        id: `custom_${Date.now()}`,
        customMeal,
        quantity: customMeal.quantity,
      },
    ]);
    setIsCartOpen(true);
  };

  // Quantity updates
  const handleUpdateQuantity = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove single item
  const handleRemoveItem = (id: string) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Empty cart
  const handleClearCart = () => {
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-cream-50 overflow-x-hidden selection:bg-gold-500 selection:text-charcoal-900 font-sans flex flex-col justify-between">
      <Toaster
        position="top-center"
        containerStyle={{
          top: '50%',
          transform: 'translateY(-50%)',
        }}
        toastOptions={{
          duration: 4000,
          style: {
            borderRadius: '14px',
            background: '#1F1F1F',
            color: '#fff',
            fontSize: '16px',
            padding: '14px 24px',
          },
          success: {
            iconTheme: { primary: '#D4AF37', secondary: '#fff' },
          },
          error: {
            iconTheme: { primary: '#ef4444', secondary: '#fff' },
          },
        }}
      />
      <div>
        {/* Sticky Header Navbar */}
        <Navbar
          cart={cart}
          onOpenCart={() => setIsCartOpen(true)}
          language={language}
          setLanguage={setLanguage}
          activePage={activePage}
          setActivePage={setActivePage}
        />

        {/* Dynamic Tab-based Page Rendering */}
        <div className="pt-20">
          <motion.div
            key={activePage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
              {activePage === 'home' && (
                <>
                  <Hero language={language} onNavigate={setActivePage} />
                  <HomeSubSections onAddToCart={handleAddToCart} language={language} onNavigate={setActivePage} />
                  <TestimonialsSection language={language} />
                </>
              )}

              {activePage === 'about' && (
                <>
                  <About language={language} />
                  <ChefsSection language={language} />
                </>
              )}

              {activePage === 'menu' && (
                <MenuSection onAddToCart={handleAddToCart} language={language} />
              )}

              {activePage === 'build-meal' && (
                <MealBuilder onAddCustomMealToCart={handleAddCustomMealToCart} language={language} />
              )}

              {activePage === 'gallery' && (
                <GallerySection language={language} />
              )}

              {activePage === 'reservations' && (
                <Reservations language={language} />
              )}

              {activePage === 'blog' && (
                <BlogSection language={language} />
              )}

              {activePage === 'contact' && (
                <ContactSection language={language} />
              )}

              {activePage === 'orders' && (
                <OrderPage language={language} />
              )}
          </motion.div>
        </div>
      </div>

      {/* Sunset Savannah Landscape Footer */}
      <Footer language={language} onNavigate={setActivePage} onOpenReview={() => setIsFeedbackOpen(true)} />

      {/* Dynamic Slide Drawer Checkout */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        language={language}
        onCheckout={handleCheckoutSuccess}
      />

      {/* Pulse Green WhatsApp Floating Button */}
      <FloatingWhatsApp 
        language={language} 
        activePage={activePage}
        onNavigate={setActivePage}
      />

      {/* Reusable, Time-Sensitive Promotional Modal */}
      <PromoModal language={language} onNavigate={setActivePage} />

      {/* Interactive Guest Feedback Modal */}
      <FeedbackModal isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} language={language} />
    </div>
  );
}
