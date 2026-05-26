'use client';

import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { products } from '@/data/products';
import { useStore } from '@/store/useStore';
import { ShoppingBag, Star, ChevronLeft, ChevronRight } from 'lucide-react';

export default function IceCreamSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const { addToCart } = useStore();

  const iceCreamProducts = products.filter(p => p.category === 'ice-cream');
  const allProducts = [...iceCreamProducts, ...products.filter(p => p.category === 'cupcakes'), ...products.filter(p => p.category === 'pastries')];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 10);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 340;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section ref={sectionRef} className="section-padding bg-dark-surface relative z-10 overflow-hidden">
      {/* Parallax BG */}
      <motion.div
        className="absolute inset-0 opacity-5"
        style={{ y: bgY }}
      >
        <div className="absolute top-10 left-10 text-[200px]">🍨</div>
        <div className="absolute bottom-10 right-10 text-[160px]">🍦</div>
      </motion.div>

      {/* Ambient glow */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] rounded-full opacity-10 -translate-y-1/2"
        style={{ background: 'radial-gradient(circle, rgba(168,85,247,0.4), transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="flex items-end justify-between mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-neon-purple mb-3 block">
              Cool & Creamy
            </span>
            <h2 className="text-4xl md:text-5xl font-bold font-[var(--font-playfair)]">
              <span className="text-vanilla">Ice Cream </span>
              <span className="gradient-text">Collection</span>
            </h2>
          </div>

          {/* Navigation Arrows */}
          <div className="hidden md:flex items-center gap-2">
            <motion.button
              onClick={() => scroll('left')}
              className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all ${
                canScrollLeft
                  ? 'border-white/20 text-vanilla hover:bg-white/5'
                  : 'border-white/5 text-vanilla/20 cursor-not-allowed'
              }`}
              whileHover={canScrollLeft ? { scale: 1.1 } : {}}
              whileTap={canScrollLeft ? { scale: 0.9 } : {}}
            >
              <ChevronLeft size={18} />
            </motion.button>
            <motion.button
              onClick={() => scroll('right')}
              className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-all ${
                canScrollRight
                  ? 'border-white/20 text-vanilla hover:bg-white/5'
                  : 'border-white/5 text-vanilla/20 cursor-not-allowed'
              }`}
              whileHover={canScrollRight ? { scale: 1.1 } : {}}
              whileTap={canScrollRight ? { scale: 0.9 } : {}}
            >
              <ChevronRight size={18} />
            </motion.button>
          </div>
        </motion.div>

        {/* Horizontal Scroll */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x snap-mandatory"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {allProducts.map((product, i) => (
            <motion.div
              key={product.id}
              className="flex-shrink-0 w-[300px] snap-center"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
            >
              <motion.div
                className="group relative rounded-3xl overflow-hidden bg-dark-card/60 backdrop-blur-xl border border-white/[0.06] transition-all duration-500 hover:border-neon-purple/20"
                whileHover={{ y: -6, rotateX: 2, rotateY: -2 }}
                transition={{ duration: 0.4 }}
                style={{ perspective: '1000px' }}
              >
                {/* Image */}
                <div className="relative h-60 bg-gradient-to-br from-neon-purple/10 via-dark-surface to-strawberry/10 flex items-center justify-center overflow-hidden">
                  <motion.span
                    className="text-8xl"
                    whileHover={{ scale: 1.3, rotate: 15 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                  >
                    {product.emoji}
                  </motion.span>
                  <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                </div>

                {/* Info */}
                <div className="p-5 space-y-3">
                  <span className="text-[10px] font-medium uppercase tracking-wider text-neon-purple/70">
                    {product.category.replace('-', ' ')}
                  </span>
                  <h3 className="text-lg font-semibold text-vanilla">{product.name}</h3>
                  <p className="text-xs text-vanilla/40 line-clamp-2">{product.description}</p>
                  
                  <div className="flex items-center gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={11} className={i < Math.floor(product.rating) ? 'text-caramel fill-caramel' : 'text-vanilla/15'} />
                    ))}
                    <span className="text-[10px] text-vanilla/30 ml-1">{product.rating}</span>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xl font-bold text-caramel">${product.price.toFixed(2)}</span>
                    <motion.button
                      onClick={() => addToCart(product)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-neon-purple to-strawberry text-white text-xs font-medium flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all duration-300"
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <ShoppingBag size={12} />
                      Add
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
