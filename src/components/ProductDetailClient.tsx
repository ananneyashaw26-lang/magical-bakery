'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Product, useStore } from '@/store/useStore';
import { ShoppingBag, Heart, Star, Minus, Plus, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({ product, relatedProducts }: ProductDetailClientProps) {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore();
  const [quantity, setQuantity] = useState(1);

  const wishlisted = isInWishlist(product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  return (
    <div className="min-h-screen bg-dark-bg pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link href="/shop" className="inline-flex items-center gap-2 text-sm text-vanilla/50 hover:text-vanilla transition-colors">
            <ArrowLeft size={16} />
            Back to Shop
          </Link>
        </motion.div>

        {/* Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image */}
          <motion.div
            className="relative rounded-3xl bg-gradient-to-br from-chocolate/20 via-dark-surface to-neon-purple/10 border border-white/[0.06] overflow-hidden aspect-square flex items-center justify-center"
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.span
              className="text-[150px] md:text-[200px]"
              animate={{ rotate: [0, 5, -5, 0], y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
              {product.emoji}
            </motion.span>

            {/* Badge */}
            {product.badge && (
              <div className="absolute top-6 left-6 px-4 py-1.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-strawberry to-neon-purple">
                {product.badge}
              </div>
            )}

            {/* Floating particles */}
            {['✨', '🌟', '💫'].map((emoji, i) => (
              <motion.span
                key={i}
                className="absolute text-xl opacity-30"
                style={{
                  top: `${20 + i * 25}%`,
                  right: `${10 + i * 15}%`,
                }}
                animate={{ y: [0, -15, 0], opacity: [0.1, 0.3, 0.1] }}
                transition={{ duration: 3 + i, repeat: Infinity, delay: i * 0.5 }}
              >
                {emoji}
              </motion.span>
            ))}
          </motion.div>

          {/* Info */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Category */}
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-strawberry">
              {product.category.replace('-', ' ')}
            </span>

            {/* Name */}
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-[var(--font-playfair)] text-vanilla leading-tight">
              {product.name}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < Math.floor(product.rating)
                        ? 'text-caramel fill-caramel'
                        : 'text-vanilla/15'
                    }
                  />
                ))}
              </div>
              <span className="text-sm text-vanilla/50">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="text-4xl font-bold gradient-text">
                ${product.price.toFixed(2)}
              </span>
            </div>

            {/* Description */}
            <p className="text-vanilla/50 leading-relaxed">
              {product.description}
            </p>

            {/* Quantity */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-vanilla/60">Quantity</span>
              <div className="flex items-center gap-3">
                <motion.button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 rounded-xl bg-dark-card border border-white/[0.06] flex items-center justify-center text-vanilla/60 hover:text-vanilla hover:border-white/10 transition-all"
                  whileTap={{ scale: 0.9 }}
                >
                  <Minus size={14} />
                </motion.button>
                <span className="text-lg font-semibold text-vanilla w-8 text-center">
                  {quantity}
                </span>
                <motion.button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 rounded-xl bg-dark-card border border-white/[0.06] flex items-center justify-center text-vanilla/60 hover:text-vanilla hover:border-white/10 transition-all"
                  whileTap={{ scale: 0.9 }}
                >
                  <Plus size={14} />
                </motion.button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 pt-4">
              <motion.button
                onClick={handleAddToCart}
                className="flex-1 py-4 rounded-2xl bg-gradient-to-r from-strawberry to-neon-purple text-white font-semibold flex items-center justify-center gap-2 shadow-2xl shadow-strawberry/20 cursor-pointer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <ShoppingBag size={18} />
                Add to Cart — ${(product.price * quantity).toFixed(2)}
              </motion.button>
              <motion.button
                onClick={() =>
                  wishlisted
                    ? removeFromWishlist(product.id)
                    : addToWishlist(product)
                }
                className={`w-14 h-14 rounded-2xl border flex items-center justify-center transition-all cursor-pointer ${
                  wishlisted
                    ? 'border-strawberry/50 bg-strawberry/10 text-strawberry'
                    : 'border-white/[0.06] bg-dark-card text-vanilla/40 hover:text-strawberry hover:border-strawberry/30'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Heart size={20} className={wishlisted ? 'fill-strawberry' : ''} />
              </motion.button>
            </div>

            {/* Features */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/[0.06]">
              {[
                { icon: '🚀', label: 'Free Delivery' },
                { icon: '🎁', label: 'Gift Wrapping' },
                { icon: '✨', label: 'Premium Quality' },
              ].map((feature, i) => (
                <div key={i} className="text-center">
                  <span className="text-xl block mb-1">{feature.icon}</span>
                  <span className="text-[10px] text-vanilla/30">{feature.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <motion.div
            className="mt-24"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-2xl font-bold font-[var(--font-playfair)] text-vanilla mb-8">
              You Might Also <span className="gradient-text">Love</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
