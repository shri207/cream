import React from 'react';
import { motion } from 'motion/react';
import { Star, Heart, MapPin, Sparkles, ChevronRight, Award, Coffee, Pizza, UtensilsCrossed } from 'lucide-react';

interface HeroProps {
  onExploreMenu: () => void;
  onReserveTable: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreMenu, onReserveTable }) => {
  return (
    <section id="hero" className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden flex items-center bg-gradient-cream">
      {/* Background Animated Gradient Blobs */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-[#FF5FA2]/20 rounded-full blur-3xl animate-blob-pulse pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#FFC93C]/25 rounded-full blur-3xl animate-blob-pulse [animation-delay:2s] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#7DE2B7]/15 rounded-full blur-3xl animate-blob-pulse [animation-delay:4s] pointer-events-none" />

      {/* Floating Animated Dessert Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-24 left-[8%] text-4xl sm:text-5xl opacity-80 filter drop-shadow-md"
        >
          🍦
        </motion.div>
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -12, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute top-1/3 left-[4%] text-4xl sm:text-5xl opacity-80 filter drop-shadow-md"
        >
          🥤
        </motion.div>
        <motion.div
          animate={{ y: [0, -18, 0], rotate: [0, 15, 0] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute bottom-20 left-[12%] text-4xl sm:text-5xl opacity-80 filter drop-shadow-md"
        >
          🧇
        </motion.div>
        <motion.div
          animate={{ y: [0, 22, 0], rotate: [0, -8, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute top-28 right-[10%] text-4xl sm:text-5xl opacity-80 filter drop-shadow-md"
        >
          🧋
        </motion.div>
        <motion.div
          animate={{ y: [0, -25, 0], rotate: [0, 12, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut', delay: 2.5 }}
          className="absolute bottom-28 right-[6%] text-4xl sm:text-5xl opacity-80 filter drop-shadow-md"
        >
          🍕
        </motion.div>
        {/* Floating chocolate drizzle pearls */}
        <div className="absolute top-1/4 right-1/3 w-3 h-3 bg-[#8B4513] rounded-full opacity-40 animate-ping" />
        <div className="absolute bottom-1/3 left-1/3 w-4 h-4 bg-[#FF5FA2] rounded-full opacity-30 animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Side Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6 text-center lg:text-left"
          >
            {/* Top Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 border border-[#FF5FA2]/30 shadow-xs text-xs sm:text-sm font-poppins font-semibold text-[#FF5FA2]">
              <span className="flex h-2 w-2 rounded-full bg-[#FF5FA2] animate-ping" />
              <span>Hyderabad’s Most Instagrammable Dessert Bar</span>
              <Sparkles className="w-4 h-4 text-[#FFC93C]" />
            </div>

            {/* Main Headline */}
            <h1 className="font-fredoka text-4xl sm:text-5xl md:text-6xl xl:text-7xl font-bold tracking-tight text-[#1E1E1E] leading-[1.12]">
              Sweet Moments <br className="hidden sm:inline" />
              <span className="text-gradient-pink relative inline-block">
                Start Here
                <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#FFC93C]" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0,10 Q50,20 100,10" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
                </svg>
              </span>
            </h1>

            {/* Paragraph */}
            <p className="font-poppins text-base sm:text-lg text-gray-700 max-w-xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Freshly crafted ice creams, thick shakes, waffles, pizzas, snacks, and refreshing drinks—all served with a warm smile in our colorful boutique setting.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onExploreMenu}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#FF5FA2] via-[#FF2E7E] to-[#FF5FA2] text-white font-poppins font-semibold text-base shadow-lg shadow-[#FF5FA2]/35 hover:shadow-xl hover:shadow-[#FF5FA2]/50 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer group"
                id="btn-hero-explore-menu"
              >
                <span>🍦 Explore Menu</span>
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={onReserveTable}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/90 hover:bg-white text-[#1E1E1E] font-poppins font-semibold text-base border-2 border-[#FFC93C] shadow-md hover:shadow-lg hover:border-[#FF5FA2] hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer"
                id="btn-hero-reserve-table"
              >
                <span>📍 Reserve Table</span>
              </button>
            </div>

            {/* Quick Location Tag */}
            <div className="pt-2 flex items-center justify-center lg:justify-start gap-2 text-xs text-gray-600 font-poppins font-medium">
              <MapPin className="w-4 h-4 text-[#FF5FA2]" />
              <span>Pedda Bashirabad, Alwal, Hyderabad</span>
              <span className="text-gray-300">•</span>
              <span className="text-emerald-600 font-semibold">Open Daily 11 AM - 11:30 PM</span>
            </div>
          </motion.div>

          {/* Right Side Visual Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-6 relative flex justify-center items-center"
          >
            {/* Background glowing blob container */}
            <div className="relative w-full max-w-lg aspect-square">
              <div className="absolute inset-0 bg-gradient-to-tr from-[#FF5FA2] via-[#FFC93C] to-[#7DE2B7] rounded-[50px] rotate-6 opacity-30 blur-2xl animate-pulse" />

              {/* Main Frosted Glass Dessert Frame */}
              <div className="relative z-10 w-full h-full glass-card rounded-[28px] p-4 sm:p-6 border border-white/80 shadow-2xl overflow-hidden flex flex-col justify-between group">
                
                {/* Hero Image */}
                <div className="relative w-full h-72 sm:h-80 md:h-96 rounded-[22px] overflow-hidden shadow-inner">
                  <img
                    src="https://images.unsplash.com/photo-1563805042-7684c019e1cb?auto=format&fit=crop&w=1000&q=80"
                    alt="Cream Stop Signature Ice Cream Sundae"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  
                  {/* Subtle glass reflection overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-white/20 pointer-events-none" />

                  {/* Top Badge */}
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-poppins font-bold text-[#FF5FA2] shadow-md flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-[#FFC93C]" />
                    <span>Signature Stone Sundae</span>
                  </div>
                </div>

                {/* Bottom Frame Detail */}
                <div className="mt-4 flex items-center justify-between px-2">
                  <div>
                    <h3 className="font-fredoka text-xl font-bold text-[#1E1E1E]">Ferrero Rocher Stone Blast</h3>
                    <p className="text-xs font-poppins text-gray-600">Fresh cream • Ferrero hazelnut • Belgian chocolate fudge</p>
                  </div>
                  <span className="font-outfit text-xl font-extrabold text-[#FF5FA2] bg-pink-100/80 px-3 py-1 rounded-xl">
                    ₹190
                  </span>
                </div>
              </div>

              {/* 4 Floating Statistics Cards */}

              {/* Stat Card 1: Rating */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-6 -left-4 sm:-left-8 z-20 glass-card p-3 sm:p-4 rounded-[22px] shadow-xl border border-white/80 flex items-center gap-3 bg-white/85"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-[#FFC93C] to-[#FF9F1C] flex items-center justify-center text-white shadow-md">
                  <Star className="w-6 h-6 fill-white" />
                </div>
                <div>
                  <div className="font-outfit text-xl sm:text-2xl font-extrabold text-[#1E1E1E]">4.9 / 5.0</div>
                  <div className="text-[11px] font-poppins font-medium text-gray-600">⭐ Rating</div>
                </div>
              </motion.div>

              {/* Stat Card 2: Happy Reviews */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -top-4 -right-4 sm:-right-8 z-20 glass-card p-3 sm:p-4 rounded-[22px] shadow-xl border border-white/80 flex items-center gap-3 bg-white/85"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-[#FF5FA2] to-[#FF2E7E] flex items-center justify-center text-white shadow-md">
                  <Heart className="w-6 h-6 fill-white" />
                </div>
                <div>
                  <div className="font-outfit text-xl sm:text-2xl font-extrabold text-[#1E1E1E]">74+</div>
                  <div className="text-[11px] font-poppins font-medium text-gray-600">🍨 Happy Reviews</div>
                </div>
              </motion.div>

              {/* Stat Card 3: Premium Thick Shakes */}
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-6 -left-4 sm:-left-8 z-20 glass-card p-3 sm:p-4 rounded-[22px] shadow-xl border border-white/80 flex items-center gap-3 bg-white/85"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-[#5AC8FA] to-[#007AFF] flex items-center justify-center text-white shadow-md">
                  <Coffee className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-outfit text-base sm:text-lg font-bold text-[#1E1E1E]">Thick Shakes</div>
                  <div className="text-[11px] font-poppins font-medium text-gray-600">🥤 Monster Shakes</div>
                </div>
              </motion.div>

              {/* Stat Card 4: Fresh Snacks & Pizza */}
              <motion.div
                animate={{ y: [0, 12, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
                className="absolute -bottom-4 -right-4 sm:-right-8 z-20 glass-card p-3 sm:p-4 rounded-[22px] shadow-xl border border-white/80 flex items-center gap-3 bg-white/85"
              >
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-[#7DE2B7] to-[#34C759] flex items-center justify-center text-white shadow-md">
                  <Pizza className="w-6 h-6" />
                </div>
                <div>
                  <div className="font-outfit text-base sm:text-lg font-bold text-[#1E1E1E]">Fresh Snacks</div>
                  <div className="text-[11px] font-poppins font-medium text-gray-600">🍕 Pizza & Sliders</div>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
