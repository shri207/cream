import React, { useState } from 'react';
import { motion } from 'motion/react';
import { CATEGORIES } from '../data/cafeData';
import { Sparkles, ChevronRight, ArrowUpRight } from 'lucide-react';

interface CategoriesProps {
  onSelectCategory: (categoryId: string) => void;
}

export const Categories: React.FC<CategoriesProps> = ({ onSelectCategory }) => {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <section id="categories" className="py-20 lg:py-28 relative overflow-hidden bg-gradient-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-[#FF5FA2]/30 text-xs font-poppins font-bold text-[#FF5FA2] shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#FFC93C]" />
            <span>Explore Flavor Worlds</span>
          </div>
          <h2 className="font-fredoka text-3xl sm:text-4xl md:text-5xl font-bold text-[#1E1E1E]">
            Popular <span className="text-gradient-pink">Categories</span>
          </h2>
          <p className="font-poppins text-gray-600 text-sm sm:text-base">
            From live marble stone mixes to hot cheesy pizzas and refreshing boba tea—pick your craving!
          </p>
        </div>

        {/* Circular Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6 sm:gap-8">
          {CATEGORIES.map((cat, index) => {
            const isHovered = hoveredId === cat.id;

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                onMouseEnter={() => setHoveredId(cat.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => onSelectCategory(cat.id)}
                className="group cursor-pointer flex flex-col items-center"
              >
                {/* Circular Image Frame */}
                <div className="relative w-36 h-36 sm:w-44 sm:h-44 rounded-full p-2 bg-white/80 border-2 border-white shadow-xl hover:shadow-2xl transition-all duration-500 flex items-center justify-center overflow-hidden">
                  
                  {/* Glowing background ring */}
                  <div
                    className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"
                    style={{ background: cat.color }}
                  />

                  {/* Inner Image */}
                  <div className="relative w-full h-full rounded-full overflow-hidden z-10">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-115 transition-transform duration-700"
                    />
                    
                    {/* Dark gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-3">
                      <span className="text-white text-xs font-poppins font-semibold flex items-center gap-1">
                        View Menu <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Item count badge */}
                  <div
                    className="absolute top-1 right-1 z-20 px-2.5 py-1 rounded-full text-[10px] font-outfit font-extrabold text-white shadow-md border border-white/80"
                    style={{ backgroundColor: cat.color }}
                  >
                    {cat.count}+ Items
                  </div>
                </div>

                {/* Card Title & Description */}
                <div className="mt-4 text-center space-y-1">
                  <h3 className="font-fredoka text-lg sm:text-xl font-bold text-[#1E1E1E] group-hover:text-[#FF5FA2] transition-colors flex items-center justify-center gap-1">
                    {cat.name}
                  </h3>
                  <p className="text-xs font-poppins text-gray-500 line-clamp-2 max-w-[200px] px-2">
                    {cat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
