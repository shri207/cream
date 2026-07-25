import React, { useState } from 'react';
import { BRAND } from '../data/cafeData';
import { IceCream, Send, Heart, Sparkles, MapPin, Phone, Instagram, Facebook, MessageCircle, Star } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setEmail('');
      }, 4000);
    }
  };

  return (
    <footer className="py-12 px-4 sm:px-6 lg:px-8 bg-gradient-cream relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Floating Glass Container */}
        <div className="glass-card rounded-[36px] p-8 sm:p-12 border border-white/90 shadow-2xl space-y-12 bg-white/80">
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12">
            
            {/* Brand Info */}
            <div className="lg:col-span-5 space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#FF5FA2] via-[#FF9F1C] to-[#FFC93C] p-0.5 shadow-md">
                  <div className="w-full h-full bg-[#FFF8EE] rounded-[14px] flex items-center justify-center">
                    <IceCream className="w-6 h-6 text-[#FF5FA2]" />
                  </div>
                </div>
                <div>
                  <h3 className="font-fredoka text-2xl font-bold text-[#1E1E1E]">
                    Cream Stop <span className="text-[#FF5FA2]">Cafe</span>
                  </h3>
                  <p className="text-xs font-poppins text-gray-500 font-medium tracking-wider uppercase">
                    {BRAND.tagline}
                  </p>
                </div>
              </div>

              <p className="text-xs sm:text-sm font-poppins text-gray-600 leading-relaxed max-w-md">
                Hyderabad’s premier dessert boutique + modern ice cream lab + luxury milkshake bar. Serving handcrafted stone scoops, waffles, boba, and fresh snacks with love!
              </p>

              {/* Social Icons */}
              <div className="flex items-center gap-2 pt-2">
                <a
                  href={`https://instagram.com`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-[#FF5FA2]/15 hover:bg-[#FF5FA2] text-[#FF5FA2] hover:text-white transition-all shadow-xs"
                  title="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href={`https://facebook.com`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-[#5AC8FA]/15 hover:bg-[#5AC8FA] text-[#5AC8FA] hover:text-white transition-all shadow-xs"
                  title="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href={`https://wa.me/919876543210`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-[#7DE2B7]/25 hover:bg-emerald-500 text-emerald-600 hover:text-white transition-all shadow-xs"
                  title="WhatsApp"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href={BRAND.mapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-2xl bg-[#FFC93C]/20 hover:bg-[#FFC93C] text-[#FF9F1C] hover:text-white transition-all shadow-xs"
                  title="Google Reviews"
                >
                  <Star className="w-4 h-4 fill-[#FFC93C]" />
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-3 space-y-3">
              <h4 className="font-fredoka text-lg font-bold text-[#1E1E1E]">Quick Links</h4>
              <ul className="space-y-2 text-xs sm:text-sm font-poppins text-gray-600">
                <li>
                  <a href="#full-menu" className="hover:text-[#FF5FA2] transition-colors">
                    Menu & Treats
                  </a>
                </li>
                <li>
                  <a href="#gallery" className="hover:text-[#FF5FA2] transition-colors">
                    Instagram Gallery
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-[#FF5FA2] transition-colors">
                    Customer Reviews
                  </a>
                </li>
                <li>
                  <a href="#reserve" className="hover:text-[#FF5FA2] transition-colors">
                    Table Reservation
                  </a>
                </li>
                <li>
                  <a href="#visit-us" className="hover:text-[#FF5FA2] transition-colors">
                    Contact & Location
                  </a>
                </li>
              </ul>
            </div>

            {/* Newsletter Subscription */}
            <div className="lg:col-span-4 space-y-3">
              <h4 className="font-fredoka text-lg font-bold text-[#1E1E1E]">Sweet Specials Club</h4>
              <p className="text-xs font-poppins text-gray-600 leading-relaxed">
                Subscribe for exclusive discounts, weekend specials, and seasonal ice cream releases!
              </p>

              <form onSubmit={handleSubscribe} className="space-y-2">
                <div className="relative">
                  <input
                    type="email"
                    required
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 pr-12 rounded-2xl bg-white border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF5FA2] text-xs font-poppins text-gray-800 shadow-xs"
                  />
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 p-2 rounded-xl bg-[#FF5FA2] text-white hover:bg-[#E04889] transition-all cursor-pointer shadow-md"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
                {subscribed && (
                  <p className="text-xs font-poppins font-semibold text-emerald-600 animate-fade-in">
                    🎉 You're subscribed! Enjoy 10% off your next visit.
                  </p>
                )}
              </form>
            </div>

          </div>

          <hr className="border-pink-100" />

          {/* Bottom Copyright */}
          <div className="flex flex-col sm:flex-row items-center justify-between text-xs font-poppins text-gray-500 gap-2">
            <p>© {new Date().getFullYear()} Cream Stop Cafe. All rights reserved.</p>
            <p className="flex items-center gap-1">
              Crafted with <Heart className="w-3.5 h-3.5 text-[#FF5FA2] fill-[#FF5FA2]" /> for dessert lovers in Hyderabad
            </p>
          </div>

        </div>
      </div>
    </footer>
  );
};
