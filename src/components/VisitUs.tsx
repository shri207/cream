import React from 'react';
import { motion } from 'motion/react';
import { BRAND } from '../data/cafeData';
import { MapPin, Phone, Navigation, Calendar, Clock, Sparkles } from 'lucide-react';

interface VisitUsProps {
  onReserveTable: () => void;
}

export const VisitUs: React.FC<VisitUsProps> = ({ onReserveTable }) => {
  return (
    <section id="visit-us" className="py-20 lg:py-28 relative overflow-hidden bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FF5FA2]/15 border border-[#FF5FA2]/30 text-xs font-poppins font-bold text-[#FF5FA2]">
            <MapPin className="w-3.5 h-3.5 text-[#FF5FA2]" />
            <span>Drop By & Say Hello</span>
          </div>
          <h2 className="font-fredoka text-3xl sm:text-4xl md:text-5xl font-bold text-[#1E1E1E]">
            Visit <span className="text-gradient-pink">Us</span>
          </h2>
          <p className="font-poppins text-gray-600 text-sm sm:text-base">
            Located conveniently on HT Road, Pedda Bashirabad, Alwal, Secunderabad!
          </p>
        </div>

        {/* Map & Info Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Info Cards */}
          <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
            <div className="glass-card rounded-[28px] p-6 border border-white/80 shadow-lg space-y-5 bg-[#FFF8EE]">
              
              {/* Address Box */}
              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#FF5FA2] text-white flex items-center justify-center shrink-0 shadow-md">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-fredoka text-lg font-bold text-[#1E1E1E]">Address</h3>
                    <p className="text-xs sm:text-sm font-poppins text-gray-700 leading-relaxed pt-1">
                      {BRAND.address}
                    </p>
                  </div>
                </div>
              </div>

              <hr className="border-pink-100" />

              {/* Opening Hours Box */}
              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#FFC93C] text-white flex items-center justify-center shrink-0 shadow-md">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-fredoka text-lg font-bold text-[#1E1E1E]">Opening Hours</h3>
                    <p className="text-xs sm:text-sm font-poppins text-gray-700 font-semibold pt-1">
                      {BRAND.hours}
                    </p>
                    <p className="text-[11px] font-poppins text-emerald-600 font-medium pt-0.5">
                      ⚡ Open 7 Days a Week • Dine-in & Takeaway
                    </p>
                  </div>
                </div>
              </div>

              <hr className="border-pink-100" />

              {/* Phone Box */}
              <div className="space-y-2">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#7DE2B7] text-white flex items-center justify-center shrink-0 shadow-md">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="font-fredoka text-lg font-bold text-[#1E1E1E]">Phone & Enquiries</h3>
                    <p className="text-xs sm:text-sm font-poppins text-gray-700 font-semibold pt-1">
                      {BRAND.phone}
                    </p>
                  </div>
                </div>
              </div>

            </div>

            {/* Quick Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href={`tel:${BRAND.phone}`}
                className="py-3 px-4 rounded-2xl bg-white border border-gray-200 hover:border-[#FF5FA2] text-gray-800 font-poppins text-xs font-bold shadow-xs hover:shadow-md transition-all flex items-center justify-center gap-2"
                id="btn-visit-phone"
              >
                <Phone className="w-4 h-4 text-[#FF5FA2]" />
                <span>Call Cafe</span>
              </a>

              <a
                href={BRAND.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                className="py-3 px-4 rounded-2xl bg-gradient-to-r from-[#FFC93C] to-[#FF9F1C] text-white font-poppins text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
                id="btn-visit-directions"
              >
                <Navigation className="w-4 h-4" />
                <span>Directions</span>
              </a>

              <button
                onClick={onReserveTable}
                className="py-3 px-4 rounded-2xl bg-gradient-to-r from-[#FF5FA2] to-[#FF2E7E] text-white font-poppins text-xs font-bold shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer"
                id="btn-visit-reserve"
              >
                <Calendar className="w-4 h-4" />
                <span>Reserve</span>
              </button>
            </div>
          </div>

          {/* Right Google Map Embed */}
          <div className="lg:col-span-7 glass-card rounded-[28px] p-3 border border-white/80 shadow-xl overflow-hidden min-h-[380px] flex">
            <iframe
              title="Cream Stop Cafe Google Map Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3804.810688412586!2d78.48705000000001!3d17.516590000000003!2m3!1f0!2f0!3f0!2m3!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb8f869a838df7%3A0x6b4bf25b07897282!2sPedda%20Bashirabad%2C%20Alwal%2C%20Hyderabad%2C%20Telangana%20500067!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
              className="w-full h-full min-h-[380px] rounded-[22px] border-0"
              loading="lazy"
              allowFullScreen
            />
          </div>

        </div>

      </div>
    </section>
  );
};
