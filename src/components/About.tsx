import React from 'react';
import { motion } from 'motion/react';
import { Sparkles, Heart, Utensils, Award, Users, Smile } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-28 relative overflow-hidden bg-white/60">
      {/* Decorative Blob */}
      <div className="absolute top-1/2 -right-20 w-80 h-80 bg-[#FF5FA2]/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Large Rounded Image with Glass Badge */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Decorative Frame */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-[#FF5FA2] via-[#FFC93C] to-[#7DE2B7] rounded-[36px] blur-lg opacity-40 animate-pulse" />

              <div className="relative rounded-[28px] overflow-hidden glass-card p-3 border border-white/90 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=80"
                  alt="Cream Stop Cafe Vibe & Interior"
                  referrerPolicy="no-referrer"
                  className="w-full h-[400px] sm:h-[480px] object-cover rounded-[22px] hover:scale-105 transition-transform duration-700"
                />

                {/* Overlay Badge */}
                <div className="absolute bottom-6 left-6 right-6 glass-card p-4 rounded-2xl border border-white/80 shadow-lg bg-white/90 backdrop-blur-md flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-[#FF5FA2] to-[#FF9F1C] flex items-center justify-center text-white shadow-md">
                      <Sparkles className="w-6 h-6 animate-spin" style={{ animationDuration: '8s' }} />
                    </div>
                    <div>
                      <h4 className="font-fredoka text-base font-bold text-[#1E1E1E]">100% Handcrafted Daily</h4>
                      <p className="text-xs font-poppins text-gray-600">Pure milk, real fruits & Belgian chocolate</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Side: Text & Brand Persona */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-6 space-y-6"
          >
            {/* Section Tag */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF5FA2]/15 border border-[#FF5FA2]/30 text-xs font-poppins font-bold text-[#FF5FA2]">
              <Heart className="w-3.5 h-3.5 fill-[#FF5FA2]" />
              <span>Our Sweet Story</span>
            </div>

            {/* Heading */}
            <h2 className="font-fredoka text-3xl sm:text-4xl md:text-5xl font-bold text-[#1E1E1E] leading-tight">
              Where Every Visit Becomes A <span className="text-gradient-pink">Delicious Memory</span>
            </h2>

            {/* Prompt exact quote text */}
            <p className="font-poppins text-base sm:text-lg text-gray-700 leading-relaxed">
              Cream Stop Cafe is where vibrant flavors, handcrafted desserts, and warm hospitality come together. Whether you're stopping in for a refreshing shake, delicious waffle, creamy stone ice cream, or a quick snack with friends, every visit is designed to be memorable.
            </p>

            {/* Feature Pills */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-[#FFF8EE] border border-orange-100 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#FF5FA2]/15 text-[#FF5FA2]">
                  <Utensils className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-fredoka text-sm font-bold text-[#1E1E1E]">Live Stone Ice Cream</h4>
                  <p className="text-[11px] font-poppins text-gray-500">Mashed live on frozen granite</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FFF8EE] border border-orange-100 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#FFC93C]/20 text-[#FF9F1C]">
                  <Smile className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-fredoka text-sm font-bold text-[#1E1E1E]">Youthful Vibe</h4>
                  <p className="text-[11px] font-poppins text-gray-500">Instagrammable hangout</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FFF8EE] border border-orange-100 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#7DE2B7]/25 text-emerald-600">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-fredoka text-sm font-bold text-[#1E1E1E]">Family Friendly</h4>
                  <p className="text-[11px] font-poppins text-gray-500">Spacious & cozy seating</p>
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-[#FFF8EE] border border-orange-100 flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#5AC8FA]/20 text-sky-600">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-fredoka text-sm font-bold text-[#1E1E1E]">Pocket Friendly</h4>
                  <p className="text-[11px] font-poppins text-gray-500">Top quality at great rates</p>
                </div>
              </div>
            </div>

          </motion.div>

        </div>
      </div>
    </section>
  );
};
