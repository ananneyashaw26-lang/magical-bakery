'use client';

import { motion } from 'framer-motion';
import { categories } from '@/data/products';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';
import { ArrowRight, Sparkles } from 'lucide-react';

const categoryPalettes = [
  { bg: 'from-[#FFCCD5] to-[#FFB3C1]', border: 'border-[#FFA6B7]', text: 'text-[#8A2E3D]', shadow: 'shadow-[#FFB3C1]/30' }, // Pink
  { bg: 'from-[#D6C7FF] to-[#BDB2FF]', border: 'border-[#B2A4FF]', text: 'text-[#4A329F]', shadow: 'shadow-[#BDB2FF]/30' }, // Lavender
  { bg: 'from-[#E2F0CB] to-[#CAFFBF]', border: 'border-[#BEFFA6]', text: 'text-[#3E7D2B]', shadow: 'shadow-[#CAFFBF]/30' }, // Mint Green
  { bg: 'from-[#BAE6FD] to-[#9BF6FF]', border: 'border-[#8AE6FF]', text: 'text-[#1E5D73]', shadow: 'shadow-[#9BF6FF]/30' }, // Sky Blue
  { bg: 'from-[#FFEDD5] to-[#FFD8A8]', border: 'border-[#FFC78A]', text: 'text-[#8C521A]', shadow: 'shadow-[#FFD8A8]/30' }, // Caramel
  { bg: 'from-[#FDE2E4] to-[#FFCAD4]', border: 'border-[#FFB7B2]', text: 'text-[#9C3848]', shadow: 'shadow-[#FFCAD4]/30' }, // Peach Rose
  { bg: 'from-[#FEF9C3] to-[#FDFFB6]', border: 'border-[#F9FFA6]', text: 'text-[#7D7F2A]', shadow: 'shadow-[#FDFFB6]/30' }, // Butter Lemon
  { bg: 'from-[#F3E8FF] to-[#E9D5FF]', border: 'border-[#DFB3FF]', text: 'text-[#6B21A8]', shadow: 'shadow-[#E9D5FF]/30' }, // Plum Swirl
];

export default function CategoriesPage() {
  const router = useRouter();
  const triggerTransition = useStore((state) => state.triggerTransition);

  const handleCategoryClick = (id: string, name: string) => {
    triggerTransition(name, () => {
      router.push(`/shop?category=${id}`);
    });
  };

  return (
    <div className="min-h-screen bg-[#FFFDF9] pt-28 pb-20 px-4 md:px-8 relative overflow-hidden">
      {/* Decorative Pastel Background Blobs */}
      <div className="absolute top-40 left-10 w-80 h-80 rounded-full bg-[#FF8DA1]/10 filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-45 right-10 w-96 h-96 rounded-full bg-[#D6C7FF]/15 filter blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#FF8DA1] mb-3 block">
            🗂️ Browse by Sweet Type
          </span>
          <h1 className="text-4xl md:text-6xl font-black font-[var(--font-playfair)] text-[#4E3629]">
            All <span className="text-[#FF8DA1]">Categories</span>
          </h1>
          <div className="w-24 h-1.5 bg-[#FF8DA1] rounded-full mx-auto mt-4" />
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.filter(c => c.id !== 'all').map((cat, i) => {
            const colors = categoryPalettes[i % categoryPalettes.length];
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 30, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ delay: i * 0.06, type: 'spring', stiffness: 100 }}
              >
                <div onClick={() => handleCategoryClick(cat.id, cat.name)}>
                  <motion.div
                    className={`relative rounded-[32px] overflow-hidden bg-gradient-to-br ${colors.bg} border-4 ${colors.border} p-8 h-52 flex flex-col justify-between group cursor-pointer shadow-md ${colors.shadow}`}
                    whileHover={{ 
                      y: -8, 
                      scale: 1.03,
                      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.08)' 
                    }}
                    whileTap={{ scale: 0.97 }}
                  >
                    <div>
                      {/* Floating, animated category emoji */}
                      <motion.span
                        className="text-5xl block mb-3 filter drop-shadow-sm"
                        animate={{
                          y: [0, -5, 0],
                        }}
                        transition={{
                          duration: 2 + (i % 3) * 0.4,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: i * 0.1,
                        }}
                      >
                        {cat.emoji}
                      </motion.span>
                      
                      <h2 className={`text-2xl font-black tracking-tight ${colors.text}`}>{cat.name}</h2>
                      <span className={`text-xs font-bold ${colors.text}/60`}>{cat.count} items</span>
                    </div>

                    <div className={`flex items-center gap-1.5 text-xs font-black ${colors.text}/80 group-hover:underline`}>
                      <span>Explore Collection</span>
                      <ArrowRight size={13} className="group-hover:translate-x-1.5 transition-transform" />
                    </div>

                    {/* Cute border decoration on card hover */}
                    <div className="absolute inset-2 rounded-2xl border-2 border-dashed border-white/30 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
