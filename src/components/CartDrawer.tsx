import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { CartItem } from '../types';
import { ShoppingBag, X, Plus, Minus, Trash2, Sparkles, CheckCircle2, Ticket, ArrowRight } from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}) => {
  const [orderType, setOrderType] = useState<'Dine-In' | 'Takeaway'>('Dine-In');
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [tableNumber, setTableNumber] = useState('Table 4');
  const [orderConfirmed, setOrderConfirmed] = useState<{ id: string; total: number } | null>(null);

  const subtotal = cartItems.reduce((sum, item) => sum + item.item.price * item.quantity, 0);
  const tax = Math.round(subtotal * 0.05);
  const grandTotal = subtotal + tax;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    if (!customerName || !customerPhone) {
      alert('Please fill in your name and phone number');
      return;
    }

    confetti({
      particleCount: 100,
      spread: 80,
      origin: { y: 0.5 },
      colors: ['#FF5FA2', '#FFC93C', '#7DE2B7', '#5AC8FA'],
    });

    const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    setOrderConfirmed({
      id: orderId,
      total: grandTotal,
    });
    onClearCart();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm"
            onClick={onClose}
          />

          {/* Slide Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="relative z-10 w-full max-w-md h-full bg-[#FFF8EE] shadow-2xl flex flex-col border-l border-white/80 overflow-hidden"
          >
            {/* Header */}
            <div className="p-5 glass-nav border-b border-pink-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-xl bg-[#FF5FA2] text-white">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-fredoka text-xl font-bold text-[#1E1E1E]">Your Order Cart</h3>
                  <p className="text-[11px] font-poppins text-gray-500">
                    {cartItems.reduce((acc, i) => acc + i.quantity, 0)} Items Selected
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-2 rounded-full hover:bg-gray-200/60 text-gray-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Area */}
            {orderConfirmed ? (
              <div className="flex-1 p-6 flex flex-col items-center justify-center text-center space-y-6">
                <div className="w-20 h-20 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shadow-lg">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-1">
                  <span className="text-xs font-poppins font-bold text-emerald-600 uppercase tracking-widest">
                    Order Received!
                  </span>
                  <h3 className="font-fredoka text-2xl font-bold text-[#1E1E1E]">
                    Preparing Your Treats 🍨
                  </h3>
                  <p className="text-xs font-poppins text-gray-600">
                    Our chef is crafting your order now. Enjoy your time at Cream Stop Cafe!
                  </p>
                </div>

                <div className="w-full p-4 rounded-2xl bg-white border border-pink-100 text-left space-y-2 text-xs font-poppins shadow-xs">
                  <div className="flex justify-between border-b border-gray-100 pb-2">
                    <span className="text-gray-500">Order ID:</span>
                    <span className="font-outfit font-extrabold text-[#FF5FA2]">{orderConfirmed.id}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Order Type:</span>
                    <span className="font-bold text-gray-800">{orderType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-500">Total Paid:</span>
                    <span className="font-outfit font-extrabold text-[#FF5FA2]">₹{orderConfirmed.total}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setOrderConfirmed(null);
                    onClose();
                  }}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#FF5FA2] to-[#FF2E7E] text-white font-poppins font-bold text-sm shadow-md cursor-pointer"
                >
                  Done
                </button>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="flex-1 p-6 flex flex-col items-center justify-center text-center space-y-4">
                <div className="text-6xl">🍦</div>
                <h4 className="font-fredoka text-xl font-bold text-gray-800">Your cart is empty</h4>
                <p className="text-xs font-poppins text-gray-500 max-w-xs">
                  Explore our menu and add delicious stone ice creams, shakes, waffles, or pizza!
                </p>
                <button
                  onClick={onClose}
                  className="px-6 py-3 rounded-full bg-[#FF5FA2] text-white font-poppins text-xs font-semibold shadow-md"
                >
                  Browse Menu Now
                </button>
              </div>
            ) : (
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {/* Cart Items List */}
                <div className="space-y-3">
                  {cartItems.map((cartItem) => (
                    <div
                      key={cartItem.item.id}
                      className="p-3 rounded-2xl bg-white border border-pink-100 shadow-xs flex items-center gap-3"
                    >
                      <img
                        src={cartItem.item.image}
                        alt={cartItem.item.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-xl object-cover shrink-0"
                      />

                      <div className="flex-1 min-w-0">
                        <h4 className="font-fredoka text-sm font-bold text-[#1E1E1E] truncate">
                          {cartItem.item.name}
                        </h4>
                        <div className="font-outfit text-sm font-extrabold text-[#FF5FA2]">
                          ₹{cartItem.item.price * cartItem.quantity}
                        </div>
                      </div>

                      {/* Quantity Selector */}
                      <div className="flex items-center gap-2 bg-[#FFF8EE] p-1 rounded-xl border border-pink-100">
                        <button
                          onClick={() => onUpdateQuantity(cartItem.item.id, -1)}
                          className="p-1 rounded-lg hover:bg-white text-gray-700 cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="font-outfit text-xs font-bold w-4 text-center">
                          {cartItem.quantity}
                        </span>
                        <button
                          onClick={() => onUpdateQuantity(cartItem.item.id, 1)}
                          className="p-1 rounded-lg hover:bg-white text-gray-700 cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        onClick={() => onRemoveItem(cartItem.item.id)}
                        className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 cursor-pointer"
                        title="Remove Item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>

                <hr className="border-pink-100" />

                {/* Dine-In / Takeaway selector */}
                <div className="space-y-2">
                  <label className="text-xs font-poppins font-bold text-gray-700">Order Mode</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setOrderType('Dine-In')}
                      className={`py-2 px-3 rounded-xl font-poppins text-xs font-bold transition-all cursor-pointer ${
                        orderType === 'Dine-In'
                          ? 'bg-[#FF5FA2] text-white shadow-md'
                          : 'bg-white text-gray-700 border border-gray-200'
                      }`}
                    >
                      🍽️ Dine-In
                    </button>
                    <button
                      type="button"
                      onClick={() => setOrderType('Takeaway')}
                      className={`py-2 px-3 rounded-xl font-poppins text-xs font-bold transition-all cursor-pointer ${
                        orderType === 'Takeaway'
                          ? 'bg-[#FF5FA2] text-white shadow-md'
                          : 'bg-white text-gray-700 border border-gray-200'
                      }`}
                    >
                      🛍️ Takeaway / Pickup
                    </button>
                  </div>
                </div>

                {/* Customer Info Form */}
                <form id="order-form" onSubmit={handlePlaceOrder} className="space-y-3 pt-2">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      placeholder="Your Name *"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-gray-200 text-xs font-poppins focus:outline-none focus:ring-1 focus:ring-[#FF5FA2]"
                    />
                    <input
                      type="tel"
                      required
                      placeholder="Phone *"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-gray-200 text-xs font-poppins focus:outline-none focus:ring-1 focus:ring-[#FF5FA2]"
                    />
                  </div>

                  {orderType === 'Dine-In' && (
                    <input
                      type="text"
                      placeholder="Table No. (Optional)"
                      value={tableNumber}
                      onChange={(e) => setTableNumber(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-white border border-gray-200 text-xs font-poppins focus:outline-none focus:ring-1 focus:ring-[#FF5FA2]"
                    />
                  )}
                </form>
              </div>
            )}

            {/* Footer Summary & Checkout Button */}
            {!orderConfirmed && cartItems.length > 0 && (
              <div className="p-5 glass-nav border-t border-pink-100 space-y-3 bg-white">
                <div className="space-y-1.5 text-xs font-poppins">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span className="font-outfit font-bold">₹{subtotal}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>GST (5%)</span>
                    <span className="font-outfit font-bold">₹{tax}</span>
                  </div>
                  <div className="flex justify-between text-base font-bold text-[#1E1E1E] pt-1 border-t border-gray-100">
                    <span>Total Amount</span>
                    <span className="font-outfit text-xl font-extrabold text-[#FF5FA2]">
                      ₹{grandTotal}
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  form="order-form"
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-[#FF5FA2] via-[#FF2E7E] to-[#FF5FA2] text-white font-poppins font-bold text-sm shadow-lg shadow-[#FF5FA2]/30 hover:scale-[1.02] active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2"
                  id="btn-checkout-order"
                >
                  <Sparkles className="w-4 h-4 text-[#FFC93C]" />
                  <span>Send Order to Kitchen</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
