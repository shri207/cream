import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { Calendar, Clock, Users, Phone, User, MessageSquare, Sparkles, CheckCircle2, Ticket, Heart, X } from 'lucide-react';
import { TableReservation } from '../types';

interface ReservationProps {
  isOpenModal?: boolean;
  onCloseModal?: () => void;
}

export const Reservation: React.FC<ReservationProps> = ({ isOpenModal, onCloseModal }) => {
  const [formData, setFormData] = useState<TableReservation>({
    name: '',
    phone: '',
    guests: 2,
    date: new Date().toISOString().split('T')[0],
    time: '18:00',
    occasion: 'Casual Hangout',
    message: '',
  });

  const [confirmedBooking, setConfirmedBooking] = useState<{
    id: string;
    data: TableReservation;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.phone) {
      alert('Please fill in your name and phone number');
      return;
    }

    // Trigger confetti burst
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#FF5FA2', '#FFC93C', '#7DE2B7', '#5AC8FA'],
    });

    const bookingId = 'CSC-' + Math.floor(100000 + Math.random() * 900000);
    setConfirmedBooking({
      id: bookingId,
      data: { ...formData },
    });
  };

  const formContent = (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
      {/* Left: Form */}
      <div className="lg:col-span-7 space-y-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF5FA2]/15 text-xs font-poppins font-bold text-[#FF5FA2]">
            <Sparkles className="w-3.5 h-3.5 text-[#FFC93C]" />
            <span>Instant Table Confirmation</span>
          </div>
          <h2 className="font-fredoka text-3xl sm:text-4xl font-bold text-[#1E1E1E]">
            Reserve Your <span className="text-gradient-pink">Table</span>
          </h2>
          <p className="font-poppins text-xs sm:text-sm text-gray-600">
            Book your cozy spot for family gatherings, dates, or birthday celebrations!
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Name */}
            <div className="space-y-1.5">
              <label className="text-xs font-poppins font-semibold text-gray-700 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5 text-[#FF5FA2]" />
                <span>Full Name *</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Priya Sharma"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF5FA2] text-sm font-poppins shadow-xs"
              />
            </div>

            {/* Phone */}
            <div className="space-y-1.5">
              <label className="text-xs font-poppins font-semibold text-gray-700 flex items-center gap-1.5">
                <Phone className="w-3.5 h-3.5 text-[#FF5FA2]" />
                <span>Phone Number *</span>
              </label>
              <input
                type="tel"
                required
                placeholder="e.g. +91 98765 43210"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF5FA2] text-sm font-poppins shadow-xs"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Guests */}
            <div className="space-y-1.5">
              <label className="text-xs font-poppins font-semibold text-gray-700 flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-[#FF5FA2]" />
                <span>Guests</span>
              </label>
              <select
                value={formData.guests}
                onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF5FA2] text-sm font-poppins shadow-xs"
              >
                {[1, 2, 3, 4, 5, 6, 8, 10, 12, 15].map((num) => (
                  <option key={num} value={num}>
                    {num} {num === 1 ? 'Guest' : 'Guests'}
                  </option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div className="space-y-1.5">
              <label className="text-xs font-poppins font-semibold text-gray-700 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#FF5FA2]" />
                <span>Date</span>
              </label>
              <input
                type="date"
                required
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF5FA2] text-sm font-poppins shadow-xs"
              />
            </div>

            {/* Time */}
            <div className="space-y-1.5">
              <label className="text-xs font-poppins font-semibold text-gray-700 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-[#FF5FA2]" />
                <span>Time Slot</span>
              </label>
              <select
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full px-4 py-3 rounded-2xl bg-white/80 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF5FA2] text-sm font-poppins shadow-xs"
              >
                {['12:00 PM', '01:30 PM', '03:00 PM', '04:30 PM', '06:00 PM', '07:30 PM', '09:00 PM', '10:30 PM'].map(
                  (t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>

          {/* Special Request / Message */}
          <div className="space-y-1.5">
            <label className="text-xs font-poppins font-semibold text-gray-700 flex items-center gap-1.5">
              <MessageSquare className="w-3.5 h-3.5 text-[#FF5FA2]" />
              <span>Special Message / Birthday Decor Request</span>
            </label>
            <textarea
              rows={2}
              placeholder="Let us know if you need high chairs, birthday candles, or quiet corner seating..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
              className="w-full px-4 py-2.5 rounded-2xl bg-white/80 border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FF5FA2] text-sm font-poppins shadow-xs"
            />
          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#FF5FA2] via-[#FF2E7E] to-[#FF5FA2] text-white font-poppins font-bold text-base shadow-lg shadow-[#FF5FA2]/30 hover:shadow-xl hover:shadow-[#FF5FA2]/40 hover:scale-[1.02] active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2"
            id="btn-submit-reservation"
          >
            <Sparkles className="w-5 h-5 text-[#FFC93C]" />
            <span>Confirm Table Booking</span>
          </button>
        </form>
      </div>

      {/* Right: Dessert Illustration & Perks */}
      <div className="lg:col-span-5 relative">
        <div className="relative glass-card rounded-[28px] p-6 border border-white/80 shadow-xl overflow-hidden space-y-6">
          <div className="relative w-full h-56 rounded-[22px] overflow-hidden shadow-md">
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80"
              alt="Table Reservation Ambience"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-4">
              <span className="text-white font-fredoka text-lg font-bold">
                ✨ Reserved Priority Seating
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="font-fredoka text-lg font-bold text-[#1E1E1E]">
              Why Reserve In Advance?
            </h4>

            <ul className="space-y-2 text-xs font-poppins text-gray-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Zero waiting time during peak evening hours</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Complimentary dessert shot on birthdays</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                <span>Best cozy booth seating for photos</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <section id="reserve" className="py-20 lg:py-28 relative overflow-hidden bg-gradient-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="glass-card rounded-[36px] p-6 sm:p-10 border border-white/90 shadow-2xl relative overflow-hidden">
          {formContent}
        </div>
      </div>

      {/* Confirmed Ticket Modal */}
      <AnimatePresence>
        {confirmedBooking && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-md"
              onClick={() => setConfirmedBooking(null)}
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="relative z-10 max-w-md w-full glass-card rounded-[32px] p-6 border-2 border-[#FF5FA2] shadow-2xl bg-white text-center space-y-5"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center shadow-md">
                <Ticket className="w-8 h-8" />
              </div>

              <div className="space-y-1">
                <span className="text-xs font-poppins font-bold text-emerald-600 uppercase tracking-widest">
                  Booking Confirmed!
                </span>
                <h3 className="font-fredoka text-2xl font-bold text-[#1E1E1E]">
                  Table Reserved Successfully
                </h3>
                <p className="text-xs font-poppins text-gray-600">
                  We look forward to hosting you at Cream Stop Cafe!
                </p>
              </div>

              {/* Ticket Details Box */}
              <div className="p-4 rounded-2xl bg-[#FFF8EE] border border-orange-200 text-left space-y-2 text-xs font-poppins">
                <div className="flex justify-between border-b border-orange-200 pb-2">
                  <span className="text-gray-500">Booking Pass ID:</span>
                  <span className="font-outfit font-extrabold text-[#FF5FA2]">{confirmedBooking.id}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Name:</span>
                  <span className="font-bold text-gray-800">{confirmedBooking.data.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Date & Time:</span>
                  <span className="font-bold text-gray-800">
                    {confirmedBooking.data.date} @ {confirmedBooking.data.time}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-500">Party Size:</span>
                  <span className="font-bold text-gray-800">{confirmedBooking.data.guests} Guests</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setConfirmedBooking(null);
                  if (onCloseModal) onCloseModal();
                }}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-[#FF5FA2] to-[#FF2E7E] text-white font-poppins font-bold text-sm shadow-md cursor-pointer"
              >
                Close Pass Ticket
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
