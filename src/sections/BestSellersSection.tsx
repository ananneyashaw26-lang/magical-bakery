'use client';

import { motion } from 'framer-motion';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';

export default function BestSellersSection() {
  const bestSellers = products.filter(p => p.badge === 'Best Seller' || p.rating >= 4.8).slice(0, 6);

  return (
    <section className="section-padding bg-dark-bg relative z-10 overflow-hidden">
      {/* Decorative lines */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `repeating-linear-gradient(90deg, rgba(255,79,135,0.3) 0px, transparent 1px, transparent 80px),
                            repeating-linear-gradient(0deg, rgba(168,85,247,0.3) 0px, transparent 1px, transparent 80px)`,
        }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-caramel/50" />
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-caramel">
              🏆 Most Loved
            </span>
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-caramel/50" />
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[var(--font-playfair)]">
            <span className="text-vanilla">Best </span>
            <span className="gradient-text-warm">Sellers</span>
          </h2>
          <p className="mt-4 text-vanilla/40 max-w-lg mx-auto">
            The desserts our customers can&apos;t stop ordering. Join the magic.
          </p>
        </motion.div>

        {/* Ranking Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {bestSellers.map((product, i) => (
            <div key={product.id} className="relative">
              {/* Rank Badge */}
              <motion.div
                className="absolute -top-3 -left-3 z-20 w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold"
                style={{
                  background: i === 0 ? 'linear-gradient(135deg, #FFD700, #E6A15A)' :
                              i === 1 ? 'linear-gradient(135deg, #C0C0C0, #A0A0A0)' :
                              i === 2 ? 'linear-gradient(135deg, #CD7F32, #A0522D)' :
                              'linear-gradient(135deg, #3B1F1F, #5C3A2E)',
                  color: 'white',
                  boxShadow: i < 3 ? '0 4px 15px rgba(230,161,90,0.3)' : 'none',
                }}
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1, type: 'spring', stiffness: 300 }}
              >
                #{i + 1}
              </motion.div>
              <ProductCard product={product} index={i} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
