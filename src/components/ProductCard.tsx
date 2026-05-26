'use client';

import { motion } from 'framer-motion';
import { useStore, Product } from '@/store/useStore';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import Link from 'next/link';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart, addToWishlist, removeFromWishlist, isInWishlist } = useStore();
  const wishlisted = isInWishlist(product.id);

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (wishlisted) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    <motion.div
      className="isolate"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: index * 0.05, ease: [0.23, 1, 0.32, 1] }}
    >
      <Link href={`/product/${product.id}`}>
        <motion.div
          className="group relative rounded-[32px] overflow-hidden cursor-pointer"
          whileHover={{ y: -8 }}
          transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
        >
          {/* Card Background */}
          <div className="relative bg-white/70 backdrop-blur-xl border-4 border-white shadow-md rounded-[32px] p-2.5 transition-all duration-500 group-hover:border-[#FFB7B2]/40 group-hover:shadow-bouncy">
            
            {/* Image Area */}
            <div className="relative h-52 rounded-[22px] overflow-hidden bg-gradient-to-br from-[#FFE5EC] via-[#FFFDF9] to-[#F0EAFF] flex items-center justify-center">
              {/* Floating Sprinkles Background decoration */}
              <div className="absolute inset-0 bg-[radial-gradient(#FFB7B2_1px,transparent_1px)] [background-size:16px_16px] opacity-25 pointer-events-none" />

              {/* Emoji Placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.span
                  className="text-7xl filter drop-shadow-md"
                  whileHover={{ scale: 1.25, rotate: 12 }}
                  transition={{ type: 'spring', stiffness: 350 }}
                >
                  {product.emoji}
                </motion.span>
              </div>

              {/* Badge */}
              {product.badge && (
                <motion.div
                  className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm"
                  style={{
                    background:
                      product.badge === 'Best Seller'
                        ? 'linear-gradient(135deg, #FF8DA1, #FF5C77)'
                        : product.badge === 'New'
                        ? 'linear-gradient(135deg, #D6C7FF, #BDB2FF)'
                        : product.badge === 'Trending'
                        ? 'linear-gradient(135deg, #FFD8A8, #FF8DA1)'
                        : 'linear-gradient(135deg, #BAE6FD, #D6C7FF)',
                    color: '#4E3629',
                  }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2 + index * 0.05, type: 'spring' }}
                >
                  {product.badge}
                </motion.div>
              )}

              {/* Wishlist Button */}
              <motion.button
                onClick={handleWishlist}
                className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/70 backdrop-blur-md flex items-center justify-center transition-all border border-chocolate/5 shadow-sm"
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.85 }}
              >
                <Heart
                  size={16}
                  className={wishlisted ? 'text-[#FF8DA1] fill-[#FF8DA1]' : 'text-chocolate/40'}
                />
              </motion.button>

              {/* Hover Overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-white/95 via-white/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4"
              >
                <motion.button
                  onClick={handleAddToCart}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#FF8DA1] to-[#D6C7FF] text-[#4E3629] text-sm font-black flex items-center gap-2 shadow-md hover:shadow-bouncy border-2 border-white"
                  initial={{ y: 20, opacity: 0 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ShoppingBag size={14} />
                  Add to Cart
                </motion.button>
              </motion.div>

              {/* Sparkle effects on card hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.4)_0%,transparent_70%)]" />
            </div>

            {/* Info Area */}
            <div className="p-4 space-y-2">
              {/* Category */}
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#FF8DA1]">
                ✨ {product.category.replace('-', ' ')}
              </span>

              {/* Name */}
              <h3 className="text-base font-black text-chocolate group-hover:text-[#FF8DA1] transition-all line-clamp-1">
                {product.name}
              </h3>

              {/* Rating */}
              <div className="flex items-center gap-1.5">
                <div className="flex items-center gap-0.5">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={12}
                      className={
                        i < Math.floor(product.rating)
                          ? 'text-[#FFD8A8] fill-[#FFD8A8]'
                          : 'text-chocolate/10'
                      }
                    />
                  ))}
                </div>
                <span className="text-[11px] font-bold text-chocolate/40">
                  ({product.reviews})
                </span>
              </div>

              {/* Price & Quick Add */}
              <div className="flex items-center justify-between pt-1">
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-black text-chocolate">
                    ${product.price.toFixed(2)}
                  </span>
                </div>
                <motion.button
                  onClick={handleAddToCart}
                  className="w-9 h-9 rounded-xl bg-chocolate/5 text-chocolate/50 hover:bg-[#FF8DA1] hover:text-white transition-all md:opacity-0 group-hover:opacity-100 flex items-center justify-center"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <Plus size={16} />
                </motion.button>
              </div>
            </div>

            {/* Glow effect on hover */}
            <div className="absolute -inset-px rounded-[32px] bg-gradient-to-r from-[#FF8DA1]/0 to-[#D6C7FF]/0 group-hover:from-[#FF8DA1]/10 group-hover:to-[#D6C7FF]/10 transition-all duration-700 -z-10 blur-xl" />
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}

function Plus({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  );
}
