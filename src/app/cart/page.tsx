'use client';

import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { Trash2, Minus, Plus, ShoppingBag, ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useStore();
  const total = cartTotal();
  const shipping = total > 50 ? 0 : 5.99;

  return (
    <div className="min-h-screen bg-dark-bg pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl md:text-5xl font-bold font-[var(--font-playfair)]">
            <span className="text-vanilla">Shopping </span>
            <span className="gradient-text">Cart</span>
          </h1>
        </motion.div>

        {cart.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item, i) => (
                <motion.div
                  key={item.id}
                  className="rounded-2xl glass-card p-5 flex gap-5"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-strawberry/10 to-neon-purple/10 flex items-center justify-center text-4xl flex-shrink-0">
                    {item.emoji}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-vanilla">{item.name}</h3>
                        <span className="text-xs text-vanilla/30 capitalize">{item.category}</span>
                      </div>
                      <motion.button
                        onClick={() => removeFromCart(item.id)}
                        className="text-vanilla/20 hover:text-candy-red transition-colors p-1"
                        whileHover={{ scale: 1.1 }}
                      >
                        <Trash2 size={16} />
                      </motion.button>
                    </div>
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-3">
                        <motion.button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-vanilla/50 hover:text-vanilla transition-all"
                          whileTap={{ scale: 0.9 }}
                        >
                          <Minus size={12} />
                        </motion.button>
                        <span className="text-sm font-semibold text-vanilla w-6 text-center">{item.quantity}</span>
                        <motion.button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-vanilla/50 hover:text-vanilla transition-all"
                          whileTap={{ scale: 0.9 }}
                        >
                          <Plus size={12} />
                        </motion.button>
                      </div>
                      <span className="font-bold text-caramel">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
              <button onClick={clearCart} className="text-xs text-vanilla/20 hover:text-candy-red transition-colors">
                Clear All Items
              </button>
            </div>

            {/* Summary */}
            <motion.div
              className="lg:col-span-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <div className="sticky top-28 rounded-3xl glass-card p-8 space-y-5">
                <h2 className="text-lg font-bold text-vanilla font-[var(--font-playfair)]">Order Summary</h2>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-vanilla/50">Subtotal</span>
                    <span className="text-vanilla">${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-vanilla/50">Shipping</span>
                    <span className="text-vanilla">{shipping === 0 ? 'Free ✨' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-[10px] text-caramel/60">Free shipping on orders over $50!</p>
                  )}
                  <div className="h-px bg-white/[0.06]" />
                  <div className="flex justify-between">
                    <span className="font-semibold text-vanilla">Total</span>
                    <span className="text-xl font-bold gradient-text">${(total + shipping).toFixed(2)}</span>
                  </div>
                </div>
                <Link href="/checkout">
                  <motion.button
                    className="w-full py-3.5 rounded-xl bg-gradient-to-r from-strawberry to-neon-purple text-white font-semibold text-sm flex items-center justify-center gap-2"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Sparkles size={14} />
                    Proceed to Checkout
                    <ArrowRight size={14} />
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        ) : (
          <motion.div className="text-center py-20" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <ShoppingBag size={64} className="mx-auto text-vanilla/10 mb-6" />
            <h2 className="text-xl font-semibold text-vanilla/60 mb-2">Your cart is empty</h2>
            <p className="text-vanilla/30 text-sm mb-8">Add some magical desserts!</p>
            <Link href="/shop">
              <motion.button
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-strawberry to-neon-purple text-white font-medium text-sm mx-auto"
                whileHover={{ scale: 1.05 }}
              >
                Explore Desserts
              </motion.button>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
