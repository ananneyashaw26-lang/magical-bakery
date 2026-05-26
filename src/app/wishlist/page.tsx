'use client';

import { motion } from 'framer-motion';
import { useStore } from '@/store/useStore';
import ProductCard from '@/components/ProductCard';
import { Heart, ShoppingBag } from 'lucide-react';
import Link from 'next/link';

export default function WishlistPage() {
  const { wishlist } = useStore();

  return (
    <div className="min-h-screen bg-dark-bg pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-strawberry mb-3 block">
            💝 Your Favorites
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[var(--font-playfair)]">
            <span className="text-vanilla">My </span>
            <span className="gradient-text">Wishlist</span>
          </h1>
          <p className="mt-4 text-vanilla/40 max-w-md mx-auto text-sm">
            {wishlist.length > 0
              ? `You have ${wishlist.length} magical ${wishlist.length === 1 ? 'item' : 'items'} saved.`
              : 'Start adding desserts you love!'}
          </p>
        </motion.div>

        {wishlist.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlist.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        ) : (
          <motion.div
            className="text-center py-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <Heart size={64} className="mx-auto text-vanilla/10 mb-6" />
            <h2 className="text-xl font-semibold text-vanilla/60 mb-2">Your wishlist is empty</h2>
            <p className="text-vanilla/30 text-sm mb-8">Explore our collection and save your favorites.</p>
            <Link href="/shop">
              <motion.button
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-strawberry to-neon-purple text-white font-medium text-sm flex items-center gap-2 mx-auto"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <ShoppingBag size={16} />
                Browse Desserts
              </motion.button>
            </Link>
          </motion.div>
        )}
      </div>
    </div>
  );
}
