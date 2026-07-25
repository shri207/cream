import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { REVIEWS } from '../data/cafeData';
import { Star, Quote, ChevronLeft, ChevronRight, Heart } from 'lucide-react';

export const Reviews: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  const current = REVIEWS[currentIndex];

  return (
    <section id="reviews" className="py-20 lg:py-28 relative overflow-hidden bg-gradient-cream">
      {/* Background Blobs */}
      <div className="absolute top-1/4 left-10 w-72 h-72 bg-[#FF5FA2]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-[#7DE2B7]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-[#FF5FA2]/30 text-xs font-poppins font-bold text-[#FF5FA2] shadow-xs">
            <Heart className="w-3.5 h-3.5 fill-[#FF5FA2]" />
            <span>Real Customer Love</span>
          </div>
          <h2 className="font-fredoka text-3xl sm:text-4xl md:text-5xl font-bold text-[#1E1E1E]">
            Customer <span className="text-gradient-pink">Reviews</span>
          </h2>
          <p className="font-poppins text-gray-600 text-sm sm:text-base">
            See what dessert lovers, food bloggers, and families in Hyderabad say about us!
          </p>
        </div>

        {/* Main Review Glass Showcase */}
        <div className="max-w-4xl mx-auto">
          <div className="relative glass-card rounded-[32px] p-8 sm:p-12 border border-white/90 shadow-2xl overflow-hidden">
            <Quote className="absolute top-6 right-8 w-24 h-24 text-[#FF5FA2]/10 pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                {/* Star Rating */}
                <div className="flex items-center gap-1.5">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-6 h-6 fill-[#FFC93C] text-[#FFC93C]" />
                  ))}
                </div>

                {/* Comment Text */}
                <p className="font-fredoka text-xl sm:text-2xl md:text-3xl text-[#1E1E1E] leading-relaxed italic">
                  "{current.comment}"
                </p>

                {/* Author Info */}
                <div className="pt-4 border-t border-pink-100 flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-4">
                    <img
                      src={current.avatar}
                      alt={current.author}
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-full object-cover border-2 border-[#FF5FA2] shadow-md"
                    />
                    <div>
                      <h4 className="font-fredoka text-lg font-bold text-[#1E1E1E]">
                        {current.author}
                      </h4>
                      <p className="text-xs font-poppins text-gray-500">
                        {current.role} • {current.date}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 py-2 rounded-2xl bg-[#FFF8EE] border border-orange-200 text-xs font-poppins font-semibold text-[#FF5FA2] flex items-center gap-1.5">
                    <span>Favorite:</span>
                    <span className="font-bold text-gray-800">{current.favoriteItem}</span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Slide Navigation Controls */}
            <div className="flex items-center justify-between mt-8 pt-4 border-t border-gray-100">
              <div className="flex gap-2">
                {REVIEWS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentIndex(idx)}
                    className={`h-2.5 rounded-full transition-all cursor-pointer ${
                      idx === currentIndex
                        ? 'w-8 bg-[#FF5FA2]'
                        : 'w-2.5 bg-pink-200 hover:bg-pink-300'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={prevReview}
                  className="p-3 rounded-full bg-white hover:bg-[#FF5FA2] hover:text-white border border-gray-200 text-gray-700 transition-all shadow-xs active:scale-90 cursor-pointer"
                  aria-label="Previous Review"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={nextReview}
                  className="p-3 rounded-full bg-white hover:bg-[#FF5FA2] hover:text-white border border-gray-200 text-gray-700 transition-all shadow-xs active:scale-90 cursor-pointer"
                  aria-label="Next Review"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
