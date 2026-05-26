'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import { X, Plus, Minus, Trash2, ShoppingBag, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function CartDrawer() {
  const { isCartOpen, setCartOpen, cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useStore();
  const total = cartTotal();

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 z-[200] bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
          />

          {/* Drawer */}
          <motion.div
            className="fixed right-0 top-0 bottom-0 z-[201] w-full max-w-md"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          >
            <div className="h-full flex flex-col bg-dark-bg/95 backdrop-blur-xl border-l border-white/10">
              {/* Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <ShoppingBag className="text-strawberry" size={22} />
                  <h2 className="text-xl font-bold text-vanilla font-[var(--font-playfair)]">
                    Your Cart
                  </h2>
                  <span className="px-2 py-0.5 rounded-full bg-strawberry/20 text-strawberry text-xs font-bold">
                    {cart.length}
                  </span>
                </div>
                <motion.button
                  onClick={() => setCartOpen(false)}
                  className="p-2 rounded-xl hover:bg-white/5 text-vanilla/50 hover:text-vanilla transition-all"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <X size={20} />
                </motion.button>
              </div>

              {/* Cart Items */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {cart.length === 0 ? (
                  <motion.div
                    className="flex flex-col items-center justify-center h-full text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <span className="text-6xl mb-4">🛒</span>
                    <p className="text-vanilla/50 text-lg mb-2">Your cart is empty</p>
                    <p className="text-vanilla/30 text-sm mb-6">Add some magical desserts!</p>
                    <Link href="/shop" onClick={() => setCartOpen(false)}>
                      <motion.button
                        className="px-6 py-3 rounded-xl bg-gradient-to-r from-strawberry to-neon-purple text-white font-medium text-sm flex items-center gap-2"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Sparkles size={16} />
                        Explore Desserts
                      </motion.button>
                    </Link>
                  </motion.div>
                ) : (
                  <AnimatePresence mode="popLayout">
                    {cart.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50, height: 0 }}
                        className="flex gap-4 p-4 rounded-2xl glass-card"
                      >
                        {/* Product Emoji */}
                        <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-strawberry/20 to-neon-purple/20 flex items-center justify-center text-3xl flex-shrink-0">
                          {item.emoji}
                        </div>

                        {/* Product Info */}
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-semibold text-vanilla truncate">
                            {item.name}
                          </h3>
                          <p className="text-caramel font-bold text-sm mt-1">
                            ${item.price.toFixed(2)}
                          </p>

                          {/* Quantity Controls */}
                          <div className="flex items-center gap-2 mt-2">
                            <motion.button
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-vanilla/60 hover:text-vanilla hover:bg-white/10 transition-all"
                              whileTap={{ scale: 0.85 }}
                            >
                              <Minus size={12} />
                            </motion.button>
                            <span className="text-sm font-medium text-vanilla w-6 text-center">
                              {item.quantity}
                            </span>
                            <motion.button
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-7 h-7 rounded-lg bg-white/5 flex items-center justify-center text-vanilla/60 hover:text-vanilla hover:bg-white/10 transition-all"
                              whileTap={{ scale: 0.85 }}
                            >
                              <Plus size={12} />
                            </motion.button>
                          </div>
                        </div>

                        {/* Remove */}
                        <motion.button
                          onClick={() => removeFromCart(item.id)}
                          className="self-start p-1.5 rounded-lg text-vanilla/30 hover:text-candy-red hover:bg-candy-red/10 transition-all"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Trash2 size={14} />
                        </motion.button>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                )}
              </div>

              {/* Footer */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-white/10 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-vanilla/60">Subtotal</span>
                    <span className="text-xl font-bold gradient-text">
                      ${total.toFixed(2)}
                    </span>
                  </div>

                  <Link href="/checkout" onClick={() => setCartOpen(false)}>
                    <motion.button
                      className="w-full py-3.5 rounded-xl bg-gradient-to-r from-strawberry to-neon-purple text-white font-semibold text-sm relative overflow-hidden group"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        <Sparkles size={16} />
                        Checkout
                      </span>
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-neon-purple to-strawberry opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      />
                    </motion.button>
                  </Link>

                  <button
                    onClick={clearCart}
                    className="w-full text-center text-xs text-vanilla/30 hover:text-candy-red transition-colors py-1"
                  >
                    Clear Cart
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
