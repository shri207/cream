import React from 'react';
import { motion } from 'motion/react';
import { FEATURES } from '../data/cafeData';
import { ShieldCheck, Sparkles, Smile, Zap, Camera, BadgePercent, HeartHandshake, Heart } from 'lucide-react';

export const WhyUs: React.FC = () => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6" />;
      case 'Sparkles':
        return <Sparkles className="w-6 h-6" />;
      case 'Smile':
        return <Smile className="w-6 h-6" />;
      case 'Zap':
        return <Zap className="w-6 h-6" />;
      case 'Camera':
        return <Camera className="w-6 h-6" />;
      case 'BadgePercent':
        return <BadgePercent className="w-6 h-6" />;
      case 'HeartHandshake':
        return <HeartHandshake className="w-6 h-6" />;
      default:
        return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <section id="why-us" className="py-20 lg:py-28 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF5FA2]/15 border border-[#FF5FA2]/30 text-xs font-poppins font-bold text-[#FF5FA2]">
            <Heart className="w-3.5 h-3.5 fill-[#FF5FA2]" />
            <span>The Cream Stop Promise</span>
          </div>
          <h2 className="font-fredoka text-3xl sm:text-4xl md:text-5xl font-bold text-[#1E1E1E]">
            Why People Love <span className="text-gradient-pink">Cream Stop</span>
          </h2>
          <p className="font-poppins text-gray-600 text-sm sm:text-base">
            Crafting pure happiness with every scoop, shake, waffle, and pizza slice.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {FEATURES.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="glass-card glass-card-hover rounded-[28px] p-6 border border-white/80 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                {/* Icon Container */}
                <div
                  className="w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform duration-300"
                  style={{
                    background: `linear-gradient(135deg, ${feature.accentColor} 0%, #FF2E7E 100%)`,
                  }}
                >
                  {getIcon(feature.icon)}
                </div>

                <div className="space-y-2">
                  <h3 className="font-fredoka text-xl font-bold text-[#1E1E1E]">
                    {feature.title}
                  </h3>
                  <p className="text-xs sm:text-sm font-poppins text-gray-600 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>

              {/* Bottom decorative bar */}
              <div
                className="mt-6 h-1 w-12 rounded-full transition-all group-hover:w-full"
                style={{ backgroundColor: feature.accentColor }}
              />
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};
