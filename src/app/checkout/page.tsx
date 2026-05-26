/* eslint-disable react-hooks/purity */
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { CreditCard, Truck, MapPin, Sparkles, Check, PartyPopper } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart } = useStore();
  const total = cartTotal();
  const shipping = total > 50 ? 0 : 5.99;
  const [step, setStep] = useState(1);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const placeOrder = () => {
    setOrderPlaced(true);
    clearCart();
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-dark-bg pt-28 pb-20 px-4 flex items-center justify-center">
        <motion.div
          className="text-center max-w-md mx-auto"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200 }}
        >
          <motion.div
            className="text-8xl mb-6"
            animate={{ rotate: [0, 10, -10, 0], scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: 3 }}
          >
            🎉
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-bold font-[var(--font-playfair)] mb-4">
            <span className="gradient-text">Order Placed!</span>
          </h1>
          <p className="text-vanilla/50 mb-2">Your magical desserts are being prepared.</p>
          <p className="text-vanilla/30 text-sm mb-8">Order #MB-{Math.floor(Math.random() * 9999).toString().padStart(4, '0')}</p>

          {/* Confetti emojis */}
          {['🍫', '🍰', '🧁', '🎂', '✨', '🌟', '🍩', '🎊'].map((emoji, i) => (
            <motion.span
              key={i}
              className="absolute text-2xl"
              style={{ left: `${10 + i * 12}%`, top: `${30 + (i % 3) * 15}%` }}
              initial={{ y: 0, opacity: 1 }}
              animate={{ y: -200, opacity: 0, x: (Math.random() - 0.5) * 200 }}
              transition={{ duration: 2, delay: i * 0.15 }}
            >
              {emoji}
            </motion.span>
          ))}

          <Link href="/shop">
            <motion.button
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-strawberry to-neon-purple text-white font-semibold text-sm"
              whileHover={{ scale: 1.05 }}
            >
              Continue Shopping ✨
            </motion.button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-dark-bg pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-playfair)]">
            <span className="gradient-text">Checkout</span>
          </h1>
        </motion.div>

        {/* Steps */}
        <div className="flex items-center justify-center gap-4 mb-12">
          {[
            { num: 1, label: 'Shipping', icon: <MapPin size={14} /> },
            { num: 2, label: 'Payment', icon: <CreditCard size={14} /> },
            { num: 3, label: 'Review', icon: <Check size={14} /> },
          ].map((s, i) => (
            <div key={s.num} className="flex items-center gap-4">
              <motion.button
                onClick={() => setStep(s.num)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  step >= s.num
                    ? 'bg-gradient-to-r from-strawberry to-neon-purple text-white'
                    : 'bg-dark-card border border-white/[0.06] text-vanilla/40'
                }`}
                whileTap={{ scale: 0.95 }}
              >
                {s.icon}
                <span className="hidden sm:inline">{s.label}</span>
              </motion.button>
              {i < 2 && <div className="w-8 h-px bg-white/10" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="shipping"
                  className="rounded-3xl glass-card p-8 space-y-5"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <h2 className="text-lg font-bold text-vanilla flex items-center gap-2">
                    <Truck size={18} className="text-strawberry" />
                    Shipping Details
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {['First Name', 'Last Name', 'Street Address', 'City', 'State', 'Zip Code'].map((label, i) => (
                      <div key={label} className={i === 2 ? 'sm:col-span-2' : ''}>
                        <label className="text-xs text-vanilla/40 block mb-1.5">{label}</label>
                        <input className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/[0.06] text-vanilla text-sm focus:outline-none focus:border-strawberry/30 transition-all" />
                      </div>
                    ))}
                  </div>
                  <motion.button
                    onClick={() => setStep(2)}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-strawberry to-neon-purple text-white font-semibold text-sm"
                    whileHover={{ scale: 1.02 }}
                  >
                    Continue to Payment →
                  </motion.button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="payment"
                  className="rounded-3xl glass-card p-8 space-y-5"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <h2 className="text-lg font-bold text-vanilla flex items-center gap-2">
                    <CreditCard size={18} className="text-strawberry" />
                    Payment Method
                  </h2>
                  <div className="space-y-4">
                    {['Card Number', 'Cardholder Name'].map((label) => (
                      <div key={label}>
                        <label className="text-xs text-vanilla/40 block mb-1.5">{label}</label>
                        <input className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/[0.06] text-vanilla text-sm focus:outline-none focus:border-strawberry/30 transition-all" />
                      </div>
                    ))}
                    <div className="grid grid-cols-2 gap-4">
                      {['Expiry (MM/YY)', 'CVV'].map((label) => (
                        <div key={label}>
                          <label className="text-xs text-vanilla/40 block mb-1.5">{label}</label>
                          <input className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/[0.06] text-vanilla text-sm focus:outline-none focus:border-strawberry/30 transition-all" />
                        </div>
                      ))}
                    </div>
                  </div>
                  <motion.button
                    onClick={() => setStep(3)}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-strawberry to-neon-purple text-white font-semibold text-sm"
                    whileHover={{ scale: 1.02 }}
                  >
                    Review Order →
                  </motion.button>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="review"
                  className="rounded-3xl glass-card p-8 space-y-5"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <h2 className="text-lg font-bold text-vanilla flex items-center gap-2">
                    <Sparkles size={18} className="text-caramel" />
                    Order Review
                  </h2>
                  <div className="space-y-3">
                    {cart.map((item) => (
                      <div key={item.id} className="flex items-center justify-between py-2 border-b border-white/[0.04]">
                        <div className="flex items-center gap-3">
                          <span className="text-xl">{item.emoji}</span>
                          <div>
                            <span className="text-sm text-vanilla">{item.name}</span>
                            <span className="text-xs text-vanilla/30 block">x{item.quantity}</span>
                          </div>
                        </div>
                        <span className="text-sm text-caramel font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                      </div>
                    ))}
                  </div>
                  <motion.button
                    onClick={placeOrder}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-strawberry to-neon-purple text-white font-bold flex items-center justify-center gap-2 shadow-2xl shadow-strawberry/25"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <PartyPopper size={18} />
                    Place Order — ${(total + shipping).toFixed(2)}
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-28 rounded-3xl glass-card p-6 space-y-4">
              <h3 className="font-bold text-vanilla text-sm">Order Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-vanilla/50">
                  <span>Items ({cart.length})</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-vanilla/50">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free ✨' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="h-px bg-white/[0.06]" />
                <div className="flex justify-between font-bold">
                  <span className="text-vanilla">Total</span>
                  <span className="gradient-text text-lg">${(total + shipping).toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
