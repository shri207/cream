import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { SPECIALS } from '../data/cafeData';
import { MenuItem } from '../types';
import { Star, ShoppingBag, Sparkles, ChevronLeft, ChevronRight, Check } from 'lucide-react';

interface SpecialsProps {
  onAddToCart: (item: MenuItem) => void;
  addedItemIds: string[];
}

export const Specials: React.FC<SpecialsProps> = ({ onAddToCart, addedItemIds }) => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section id="specials" className="py-20 lg:py-28 relative overflow-hidden bg-white">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FFC93C]/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#FF5FA2]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header with Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF5FA2]/15 border border-[#FF5FA2]/30 text-xs font-poppins font-bold text-[#FF5FA2]">
              <Sparkles className="w-3.5 h-3.5 text-[#FFC93C]" />
              <span>Chef Handcrafted Creation</span>
            </div>
            <h2 className="font-fredoka text-3xl sm:text-4xl md:text-5xl font-bold text-[#1E1E1E]">
              Signature <span className="text-gradient-pink">Specials</span>
            </h2>
            <p className="font-poppins text-gray-600 text-sm sm:text-base max-w-xl">
              Our most celebrated creations that visitors travel across Hyderabad to experience!
            </p>
          </div>

          {/* Navigation Arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => scroll('left')}
              className="p-3 rounded-full bg-[#FFF8EE] border border-orange-200 hover:bg-[#FF5FA2] hover:text-white hover:border-[#FF5FA2] text-gray-700 transition-all shadow-xs active:scale-90 cursor-pointer"
              aria-label="Previous Specials"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="p-3 rounded-full bg-[#FFF8EE] border border-orange-200 hover:bg-[#FF5FA2] hover:text-white hover:border-[#FF5FA2] text-gray-700 transition-all shadow-xs active:scale-90 cursor-pointer"
              aria-label="Next Specials"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel Container */}
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto pb-8 pt-2 scrollbar-none snap-x snap-mandatory scroll-smooth"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {SPECIALS.map((item, index) => {
            const isAdded = addedItemIds.includes(item.id);

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex-none w-[280px] sm:w-[320px] md:w-[360px] snap-start glass-card glass-card-hover rounded-[28px] p-5 border border-white/80 flex flex-col justify-between"
              >
                <div>
                  {/* Image Frame */}
                  <div className="relative w-full h-52 sm:h-60 rounded-[20px] overflow-hidden mb-4 shadow-md">
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Top Badge */}
                    <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-poppins font-bold text-[#FF5FA2] shadow-md">
                      {item.badge}
                    </div>

                    {/* Rating Badge */}
                    <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded-full text-xs font-outfit font-bold text-white flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-[#FFC93C] text-[#FFC93C]" />
                      <span>{item.rating}</span>
                    </div>

                    {/* Price Tag Pill */}
                    <div className="absolute bottom-3 right-3 bg-gradient-to-r from-[#FF5FA2] to-[#FF2E7E] text-white px-3.5 py-1 rounded-xl font-outfit font-extrabold text-base shadow-lg">
                      ₹{item.price}
                    </div>
                  </div>

                  {/* Category & Title */}
                  <div className="space-y-1.5 mb-3">
                    <span className="text-[11px] font-poppins font-semibold uppercase tracking-wider text-[#FF5FA2]">
                      {item.categoryLabel}
                    </span>
                    <h3 className="font-fredoka text-xl font-bold text-[#1E1E1E] leading-snug">
                      {item.name}
                    </h3>
                    <p className="text-xs font-poppins text-gray-600 line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Add to Cart Footer */}
                <div className="pt-3 border-t border-pink-100 flex items-center justify-between gap-3">
                  <div className="text-xs font-poppins text-emerald-600 font-semibold flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Veg Fresh</span>
                  </div>

                  <button
                    onClick={() => onAddToCart(item)}
                    className={`px-4 py-2.5 rounded-full font-poppins text-xs font-bold transition-all duration-300 flex items-center gap-2 cursor-pointer shadow-md ${
                      isAdded
                        ? 'bg-emerald-500 text-white shadow-emerald-500/30'
                        : 'bg-[#FF5FA2] hover:bg-[#E04889] text-white shadow-[#FF5FA2]/30 hover:scale-105 active:scale-95'
                    }`}
                  >
                    {isAdded ? (
                      <>
                        <Check className="w-4 h-4" />
                        <span>Added!</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add to Order</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
