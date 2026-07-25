import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MENU_ITEMS, CATEGORIES } from '../data/cafeData';
import { MenuItem } from '../types';
import { Search, Sparkles, Star, ShoppingBag, Check, Filter, X, Eye } from 'lucide-react';

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
  addedItemIds: string[];
  initialCategory?: string | null;
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  onAddToCart,
  addedItemIds,
  initialCategory,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all');
  const [searchQuery, setSearchQuery] = useState('');
  const [detailModalItem, setDetailModalItem] = useState<MenuItem | null>(null);

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="full-menu" className="py-20 lg:py-28 relative overflow-hidden bg-gradient-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/80 border border-[#FF5FA2]/30 text-xs font-poppins font-bold text-[#FF5FA2] shadow-xs">
            <Sparkles className="w-3.5 h-3.5 text-[#FFC93C]" />
            <span>Complete Treat Directory</span>
          </div>
          <h2 className="font-fredoka text-3xl sm:text-4xl md:text-5xl font-bold text-[#1E1E1E]">
            Our Full <span className="text-gradient-pink">Menu</span>
          </h2>
          <p className="font-poppins text-gray-600 text-sm sm:text-base">
            Select your favorite category or search through our freshly crafted delights.
          </p>
        </div>

        {/* Search & Filter Bar */}
        <div className="max-w-3xl mx-auto mb-10 space-y-6">
          {/* Search Box */}
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search chocolate, boba, waffles, paneer pizza..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-10 py-4 rounded-2xl glass-card text-gray-800 placeholder-gray-400 font-poppins text-sm border border-white/80 focus:outline-none focus:ring-2 focus:ring-[#FF5FA2] shadow-lg transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-gray-200/50 text-gray-500 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Chips Horizontal Scroll */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => setSelectedCategory('all')}
              className={`px-4 py-2 rounded-full font-poppins text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === 'all'
                  ? 'bg-gradient-to-r from-[#FF5FA2] to-[#FF2E7E] text-white shadow-md shadow-[#FF5FA2]/30'
                  : 'bg-white/70 hover:bg-white text-gray-700 border border-white/80'
              }`}
            >
              All Items ({MENU_ITEMS.length})
            </button>

            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-full font-poppins text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-[#FF5FA2] to-[#FF2E7E] text-white shadow-md shadow-[#FF5FA2]/30'
                    : 'bg-white/70 hover:bg-white text-gray-700 border border-white/80'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 glass-card rounded-3xl max-w-md mx-auto space-y-4">
            <div className="text-5xl">🍧</div>
            <h3 className="font-fredoka text-xl font-bold text-gray-800">No treats found</h3>
            <p className="text-xs font-poppins text-gray-500">
              Try searching for something else or reset your filter.
            </p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-6 py-2.5 rounded-full bg-[#FF5FA2] text-white font-poppins text-xs font-semibold shadow-md"
            >
              Reset Menu Filter
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredItems.map((item, index) => {
              const isAdded = addedItemIds.includes(item.id);

              return (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="glass-card glass-card-hover rounded-[24px] p-4 border border-white/80 flex flex-col justify-between group"
                >
                  <div>
                    {/* Item Image */}
                    <div className="relative w-full h-48 rounded-[18px] overflow-hidden mb-3 shadow-xs">
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />

                      {/* Quick Inspect Button */}
                      <button
                        onClick={() => setDetailModalItem(item)}
                        className="absolute top-2 right-2 p-2 rounded-full bg-white/80 backdrop-blur-md text-gray-700 hover:text-[#FF5FA2] hover:bg-white shadow-md transition-all opacity-0 group-hover:opacity-100 cursor-pointer"
                        title="View Details"
                      >
                        <Eye className="w-4 h-4" />
                      </button>

                      {/* Category Label */}
                      <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-md px-2.5 py-0.5 rounded-full text-[10px] font-poppins font-medium text-white">
                        {item.categoryLabel}
                      </div>
                    </div>

                    {/* Title & Description */}
                    <div className="space-y-1 mb-3">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-fredoka text-lg font-bold text-[#1E1E1E] leading-tight">
                          {item.name}
                        </h3>
                      </div>
                      <p className="text-xs font-poppins text-gray-600 line-clamp-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Price & Action */}
                  <div className="pt-3 border-t border-pink-100 flex items-center justify-between gap-2">
                    <span className="font-outfit text-xl font-extrabold text-[#FF5FA2]">
                      ₹{item.price}
                    </span>

                    <button
                      onClick={() => onAddToCart(item)}
                      className={`px-3.5 py-2 rounded-full font-poppins text-xs font-bold transition-all duration-300 flex items-center gap-1.5 cursor-pointer shadow-md ${
                        isAdded
                          ? 'bg-emerald-500 text-white shadow-emerald-500/30'
                          : 'bg-[#FF5FA2] hover:bg-[#E04889] text-white shadow-[#FF5FA2]/30 hover:scale-105 active:scale-95'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          <span>Add</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

      </div>

      {/* Item Detail Modal */}
      <AnimatePresence>
        {detailModalItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="fixed inset-0 bg-black/40 backdrop-blur-sm"
              onClick={() => setDetailModalItem(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative z-10 w-full max-w-lg glass-card rounded-[28px] p-6 border border-white/90 shadow-2xl overflow-hidden"
            >
              <button
                onClick={() => setDetailModalItem(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white text-gray-700 shadow-md cursor-pointer z-20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-4">
                <div className="w-full h-64 rounded-2xl overflow-hidden shadow-md">
                  <img
                    src={detailModalItem.image}
                    alt={detailModalItem.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="space-y-2">
                  <span className="text-xs font-poppins font-bold uppercase tracking-wider text-[#FF5FA2]">
                    {detailModalItem.categoryLabel}
                  </span>
                  <h3 className="font-fredoka text-2xl font-bold text-[#1E1E1E]">
                    {detailModalItem.name}
                  </h3>
                  <p className="text-sm font-poppins text-gray-700 leading-relaxed">
                    {detailModalItem.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-200 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-poppins text-gray-500">Price per serving</span>
                    <div className="font-outfit text-2xl font-extrabold text-[#FF5FA2]">
                      ₹{detailModalItem.price}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onAddToCart(detailModalItem);
                      setDetailModalItem(null);
                    }}
                    className="px-6 py-3 rounded-full bg-gradient-to-r from-[#FF5FA2] to-[#FF2E7E] text-white font-poppins font-bold text-sm shadow-lg shadow-[#FF5FA2]/30 hover:scale-105 active:scale-95 transition-all cursor-pointer flex items-center gap-2"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Order</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
