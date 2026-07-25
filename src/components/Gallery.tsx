import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_ITEMS } from '../data/cafeData';
import { GalleryItem } from '../types';
import { Sparkles, Heart, ZoomIn, X, ChevronLeft, ChevronRight } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);

  const categories = ['All', 'Desserts', 'Cafe Interior', 'Milkshakes', 'Pizza', 'Ice Cream', 'Customers'];

  const filteredItems = selectedCategory === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const currentLightboxItem = activeLightboxIndex !== null ? filteredItems[activeLightboxIndex] : null;

  const prevLightbox = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex(
        activeLightboxIndex === 0 ? filteredItems.length - 1 : activeLightboxIndex - 1
      );
    }
  };

  const nextLightbox = () => {
    if (activeLightboxIndex !== null) {
      setActiveLightboxIndex(
        activeLightboxIndex === filteredItems.length - 1 ? 0 : activeLightboxIndex + 1
      );
    }
  };

  return (
    <section id="gallery" className="py-20 lg:py-28 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF5FA2]/15 border border-[#FF5FA2]/30 text-xs font-poppins font-bold text-[#FF5FA2]">
            <Sparkles className="w-3.5 h-3.5 text-[#FFC93C]" />
            <span>Visual Treat Wall</span>
          </div>
          <h2 className="font-fredoka text-3xl sm:text-4xl md:text-5xl font-bold text-[#1E1E1E]">
            Instagram <span className="text-gradient-pink">Gallery</span>
          </h2>
          <p className="font-poppins text-gray-600 text-sm sm:text-base">
            Snap, tag @creamstopcafe.hyd, and get featured on our wall of sweetness!
          </p>
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2.5 rounded-full font-poppins text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#FF5FA2] to-[#FF2E7E] text-white shadow-md shadow-[#FF5FA2]/30 scale-105'
                  : 'bg-[#FFF8EE] hover:bg-white text-gray-700 border border-orange-100 hover:border-[#FF5FA2]/40'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Pinterest Masonry Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
              onClick={() => setActiveLightboxIndex(index)}
              className="break-inside-avoid relative rounded-[28px] overflow-hidden glass-card p-2 border border-white/80 shadow-md hover:shadow-2xl transition-all duration-500 group cursor-pointer"
            >
              <div className="relative rounded-[22px] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  referrerPolicy="no-referrer"
                  className="w-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                />

                {/* Hover Glass Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-5 flex flex-col justify-between">
                  <div className="flex justify-end">
                    <div className="p-2.5 rounded-full bg-white/30 backdrop-blur-md text-white">
                      <ZoomIn className="w-5 h-5" />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-poppins font-bold uppercase tracking-wider text-[#FFC93C]">
                      {item.category}
                    </span>
                    <h3 className="font-fredoka text-lg font-bold text-white leading-tight">
                      {item.title}
                    </h3>
                    <div className="flex items-center gap-1 text-xs font-poppins text-pink-200">
                      <Heart className="w-3.5 h-3.5 fill-pink-400 text-pink-400" />
                      <span>{item.likes} loves</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {currentLightboxItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity"
              onClick={() => setActiveLightboxIndex(null)}
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative z-10 max-w-4xl w-full glass-card rounded-[32px] p-4 sm:p-6 border border-white/40 shadow-2xl overflow-hidden bg-white/95"
            >
              {/* Close button */}
              <button
                onClick={() => setActiveLightboxIndex(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 hover:bg-black text-white cursor-pointer z-30 transition-all"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full h-[60vh] sm:h-[70vh] rounded-[24px] overflow-hidden mb-4">
                <img
                  src={currentLightboxItem.image}
                  alt={currentLightboxItem.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain bg-black/90"
                />

                {/* Left/Right Prev/Next */}
                <button
                  onClick={prevLightbox}
                  className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/80 hover:bg-white text-gray-800 shadow-lg cursor-pointer"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>

                <button
                  onClick={nextLightbox}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/80 hover:bg-white text-gray-800 shadow-lg cursor-pointer"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              <div className="flex items-center justify-between px-2">
                <div>
                  <span className="text-xs font-poppins font-bold uppercase text-[#FF5FA2]">
                    {currentLightboxItem.category}
                  </span>
                  <h3 className="font-fredoka text-xl font-bold text-[#1E1E1E]">
                    {currentLightboxItem.title}
                  </h3>
                </div>
                <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-pink-100 text-[#FF5FA2] font-outfit text-sm font-bold">
                  <Heart className="w-4 h-4 fill-[#FF5FA2]" />
                  <span>{currentLightboxItem.likes}</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
