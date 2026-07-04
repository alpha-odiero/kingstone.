import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Star, MessageSquareHeart, CheckCircle2 } from 'lucide-react';
import { Language } from '../translations';
import Confetti from './Confetti';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export default function FeedbackModal({ isOpen, onClose, language }: FeedbackModalProps) {
  const [rating, setRating] = useState<number>(0);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [name, setName] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleRatingSelect = (val: number) => {
    setRating(val);
    if (error) setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0) {
      setError(
        language === 'en'
          ? 'Please select a rating of 1 to 5 stars.'
          : 'Tafadhali chagua alama ya nyota 1 hadi 5.'
      );
      return;
    }
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setRating(0);
    setHoveredRating(null);
    setComment('');
    setName('');
    setIsSubmitted(false);
    setError('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleReset}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', duration: 0.5, bounce: 0.3 }}
            className="relative bg-white rounded-3xl shadow-2xl border border-gold-500/20 p-6 sm:p-8 max-w-md w-full overflow-hidden"
          >
            {/* Confetti Explosion on Success */}
            {isSubmitted && <Confetti />}

            {/* Close Button */}
            <button
              onClick={handleReset}
              className="absolute top-4 right-4 text-gray-400 hover:text-charcoal-900 hover:bg-gray-100 rounded-full p-2 transition-colors duration-200 cursor-pointer focus:outline-none z-10"
              aria-label="Close"
            >
              <X className="h-5 w-5" />
            </button>

            <AnimatePresence mode="wait">
              {!isSubmitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10 }}
                  transition={{ duration: 0.25 }}
                >
                  <div className="text-center mb-6">
                    <div className="w-12 h-12 bg-gold-500/10 text-gold-600 rounded-full flex items-center justify-center mx-auto mb-3">
                      <MessageSquareHeart className="h-6 w-6" />
                    </div>
                    <h3 className="font-sans font-extrabold text-xl text-charcoal-900 tracking-tight">
                      {language === 'en' ? 'Share Your Experience' : 'Shiriki Uzoefu Wako'}
                    </h3>
                    <p className="text-xs text-gray-500 font-light mt-1.5 leading-relaxed">
                      {language === 'en'
                        ? 'Your feedback helps us perfect the authentic taste of Kenya. Tell us how we did!'
                        : 'Maoni yako yanatusaidia kuboresha ladha halisi ya Kenya. Tuambie jinsi tulivyofanya!'}
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Star Rating Selection */}
                    <div className="text-center bg-cream-50/50 py-4 px-2 rounded-2xl border border-gold-500/5">
                      <span className="block text-xs font-semibold text-charcoal-900 uppercase tracking-wider mb-2.5">
                        {language === 'en' ? 'Your Rating' : 'Alama Yako'}
                      </span>
                      <div className="flex items-center justify-center gap-1.5">
                        {[1, 2, 3, 4, 5].map((star) => {
                          const isFilled =
                            hoveredRating !== null ? star <= hoveredRating : star <= rating;
                          return (
                            <button
                              key={star}
                              type="button"
                              onClick={() => handleRatingSelect(star)}
                              onMouseEnter={() => setHoveredRating(star)}
                              onMouseLeave={() => setHoveredRating(null)}
                              className="p-1 cursor-pointer hover:scale-110 transition-transform duration-150 focus:outline-none"
                            >
                              <Star
                                className={`h-8 w-8 transition-colors duration-150 ${
                                  isFilled
                                    ? 'fill-gold-500 text-gold-500'
                                    : 'text-gray-300'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>
                      {error && (
                        <p className="text-[11px] font-semibold text-red-600 mt-2">
                          ⚠️ {error}
                        </p>
                      )}
                    </div>

                    {/* Name input */}
                    <div>
                      <label className="block text-xs font-bold text-charcoal-900 uppercase tracking-wider mb-1.5">
                        {language === 'en' ? 'Your Name (Optional)' : 'Jina Lako (Sio Lazima)'}
                      </label>
                      <input
                        type="text"
                        placeholder={language === 'en' ? 'e.g. Collins Odiera' : 'Mf. Collins Odiera'}
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-2.5 text-xs focus:outline-none focus:ring-1 focus:ring-gold-500 text-charcoal-900 placeholder-gray-400"
                      />
                    </div>

                    {/* Short Comment */}
                    <div>
                      <label className="block text-xs font-bold text-charcoal-900 uppercase tracking-wider mb-1.5">
                        {language === 'en' ? 'Review & Comments' : 'Maoni na Mapitio'}
                      </label>
                      <textarea
                        rows={3}
                        required
                        placeholder={
                          language === 'en'
                            ? 'What did you love? Any suggestions for improvement?'
                            : 'Ulipenda nini zaidi? Kuna mapendekezo yoyote ya kuboresha?'
                        }
                        value={comment}
                        onChange={(e) => setComment(e.target.value)}
                        className="w-full bg-white border border-gray-200 rounded-xl px-4 py-3 text-xs focus:outline-none focus:ring-1 focus:ring-gold-500 text-charcoal-900 placeholder-gray-400 resize-none"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full py-3 bg-charcoal-900 hover:bg-gold-500 text-gold-500 hover:text-charcoal-900 font-bold rounded-xl text-xs tracking-wider transition-all duration-300 uppercase cursor-pointer flex items-center justify-center gap-1.5 shadow-md"
                    >
                      {language === 'en' ? 'Submit Review' : 'Tuma Mapitio'}
                    </button>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.25 }}
                  className="text-center py-6"
                >
                  <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-inner">
                    <CheckCircle2 className="h-10 w-10 animate-bounce" />
                  </div>
                  <h3 className="font-sans font-extrabold text-xl text-charcoal-900 tracking-tight">
                    {language === 'en' ? 'Asante Sana!' : 'Asante Sana!'}
                  </h3>
                  <p className="text-gold-600 font-semibold text-xs tracking-wider uppercase mt-1">
                    {language === 'en' ? 'Review Received' : 'Mapitio Yamepokelewa'}
                  </p>
                  <p className="text-xs text-gray-500 font-light mt-3 leading-relaxed max-w-sm mx-auto">
                    {language === 'en'
                      ? `Thank you ${name || 'valued guest'} for your heartwarming support. Your input is highly cherished by our culinary and service teams!`
                      : `Asante sana ${name || 'mgeni wetu'} kwa msaada wako wa dhati. Maoni yako yanathaminiwa sana na timu yetu ya mapishi na huduma!`}
                  </p>

                  <button
                    onClick={handleReset}
                    className="mt-6 px-6 py-2.5 bg-cream-50 hover:bg-gold-500 text-charcoal-900 font-bold rounded-xl text-xs tracking-wider transition-all duration-300 uppercase cursor-pointer border border-gold-500/10 focus:outline-none"
                  >
                    {language === 'en' ? 'Done' : 'Imekamilika'}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
