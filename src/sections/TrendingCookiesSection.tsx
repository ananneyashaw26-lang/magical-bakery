'use client';

import { motion } from 'framer-motion';
import { products } from '@/data/products';
import { useStore } from '@/store/useStore';
import { ShoppingBag, TrendingUp } from 'lucide-react';

export default function TrendingCookiesSection() {
  const trendingProducts = products.filter(
    (p) => p.category === 'cookies' || p.badge === 'Trending'
  );
  const { addToCart } = useStore();

  return (
    <section className="section-padding bg-dark-bg relative overflow-hidden">
      {/* Background cookie shapes */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none">
        <div className="absolute top-20 left-[10%] text-[200px] rotate-12">🍪</div>
        <div className="absolute bottom-10 right-[15%] text-[150px] -rotate-12">🍪</div>
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-dark text-xs font-medium text-candy-red mb-6"
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <TrendingUp size={12} />
            What&apos;s Hot Right Now
          </motion.div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[var(--font-playfair)]">
            <span className="text-vanilla">Trending </span>
            <span className="gradient-text-warm">Cookies</span>
          </h2>
          <p className="mt-4 text-vanilla/40 max-w-md mx-auto text-sm">
            The cookies everyone is talking about — baked fresh daily with magical flavors.
          </p>
        </motion.div>

        {/* Bento-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {trendingProducts.map((product, i) => (
            <motion.div
              key={product.id}
              className={`group relative rounded-3xl overflow-hidden bg-dark-card/60 backdrop-blur-xl border border-white/[0.06] transition-all duration-500 hover:border-candy-red/20 ${
                i === 0 ? 'md:col-span-2 lg:col-span-2 md:row-span-1' : ''
              }`}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -5 }}
            >
              <div className={`flex ${i === 0 ? 'md:flex-row' : 'flex-col'} h-full`}>
                {/* Image Section */}
                <div
                  className={`relative ${
                    i === 0
                      ? 'md:w-1/2 h-48 md:h-auto'
                      : 'h-48'
                  } bg-gradient-to-br from-candy-red/10 via-dark-surface to-caramel/10 flex items-center justify-center overflow-hidden`}
                >
                  <motion.span
                    className={`${i === 0 ? 'text-[100px] md:text-[120px]' : 'text-7xl'}`}
                    whileHover={{ scale: 1.2, rotate: 15 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                  >
                    {product.emoji}
                  </motion.span>

                  {/* Floating animation elements */}
                  {i === 0 && (
                    <>
                      {['✨', '🌟', '💫'].map((e, j) => (
                        <motion.span
                          key={j}
                          className="absolute text-lg opacity-20"
                          style={{
                            top: `${20 + j * 25}%`,
                            right: `${10 + j * 10}%`,
                          }}
                          animate={{
                            y: [0, -10, 0],
                            opacity: [0.1, 0.3, 0.1],
                          }}
                          transition={{
                            duration: 2 + j,
                            repeat: Infinity,
                            delay: j * 0.3,
                          }}
                        >
                          {e}
                        </motion.span>
                      ))}
                    </>
                  )}

                  {product.badge && (
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-gradient-to-r from-candy-red to-strawberry text-white">
                      {product.badge}
                    </div>
                  )}

                  <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                </div>

                {/* Info Section */}
                <div className={`p-6 flex flex-col justify-between ${i === 0 ? 'md:w-1/2' : ''}`}>
                  <div>
                    <span className="text-[10px] font-medium uppercase tracking-wider text-candy-red/70">
                      {product.category}
                    </span>
                    <h3 className="text-lg font-semibold text-vanilla mt-1 mb-2 group-hover:gradient-text-warm transition-all">
                      {product.name}
                    </h3>
                    <p className="text-xs text-vanilla/40 line-clamp-2 mb-4">
                      {product.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-caramel">
                      ${product.price.toFixed(2)}
                    </span>
                    <motion.button
                      onClick={() => addToCart(product)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-candy-red to-strawberry text-white text-xs font-medium flex items-center gap-1.5 shadow-lg shadow-candy-red/20"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ShoppingBag size={12} />
                      Add to Cart
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
