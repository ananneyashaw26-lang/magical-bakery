'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { categories } from '@/data/products';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store/useStore';

export default function CategoriesSection() {
  const router = useRouter();
  const triggerTransition = useStore((state) => state.triggerTransition);
  
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5], [0.98, 1]);

  const categoryPalettes = [
    { bg: 'from-[#FFCCD5] to-[#FFB3C1]', border: 'border-[#FFA6B7]', text: 'text-[#8A2E3D]', shadow: 'shadow-[#FFB3C1]/30' }, // Pink
    { bg: 'from-[#D6C7FF] to-[#BDB2FF]', border: 'border-[#B2A4FF]', text: 'text-[#4A329F]', shadow: 'shadow-[#BDB2FF]/30' }, // Lavender
    { bg: 'from-[#E2F0CB] to-[#CAFFBF]', border: 'border-[#BEFFA6]', text: 'text-[#3E7D2B]', shadow: 'shadow-[#CAFFBF]/30' }, // Mint Green
    { bg: 'from-[#BAE6FD] to-[#9BF6FF]', border: 'border-[#8AE6FF]', text: 'text-[#1E5D73]', shadow: 'shadow-[#9BF6FF]/30' }, // Sky Blue
    { bg: 'from-[#FFEDD5] to-[#FFD8A8]', border: 'border-[#FFC78A]', text: 'text-[#8C521A]', shadow: 'shadow-[#FFD8A8]/30' }, // Caramel
    { bg: 'from-[#FDE2E4] to-[#FFCAD4]', border: 'border-[#FFB7B2]', text: 'text-[#9C3848]', shadow: 'shadow-[#FFCAD4]/30' }, // Peach Rose
    { bg: 'from-[#FEF9C3] to-[#FDFFB6]', border: 'border-[#F9FFA6]', text: 'text-[#7D7F2A]', shadow: 'shadow-[#FDFFB6]/30' }, // Butter Lemon
    { bg: 'from-[#F3E8FF] to-[#E9D5FF]', border: 'border-[#DFB3FF]', text: 'text-[#6B21A8]', shadow: 'shadow-[#E9D5FF]/30' }, // Plum Swirl
    { bg: 'from-[#FFF0F3] to-[#FFCCD5]', border: 'border-[#FFA6B7]', text: 'text-[#8A2E3D]', shadow: 'shadow-[#FFCCD5]/30' }  // Strawberry Cream
  ];

  const handleCategoryClick = (id: string, name: string) => {
    triggerTransition(name, () => {
      router.push(`/shop?category=${id}`);
    });
  };

  return (
    <section ref={sectionRef} className="py-24 bg-[#FFFDF9] relative overflow-hidden">
      {/* Background chocolate drip or bubble glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-30 pointer-events-none"
        style={{
          background: 'radial-gradient(circle, rgba(255,229,236,0.6) 0%, rgba(255,253,249,0) 70%)',
        }}
      />

      <motion.div className="max-w-7xl mx-auto px-4 relative z-10" style={{ scale }}>
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#FF8DA1] mb-3 block">
            🍭 Browse by Sweet Type
          </span>
          <h2 className="text-4xl md:text-6xl font-black font-[var(--font-playfair)] text-[#4E3629]">
            Delicious <span className="text-[#FF8DA1]">Categories</span>
          </h2>
          <div className="w-24 h-1.5 bg-[#FF8DA1] rounded-full mx-auto mt-4" />
        </motion.div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
          {categories.map((category, i) => {
            const colors = categoryPalettes[i % categoryPalettes.length];
            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05, duration: 0.5, type: 'spring', stiffness: 100 }}
              >
                <div onClick={() => handleCategoryClick(category.id, category.name)}>
                  <motion.div
                    className={`relative rounded-3xl p-6 text-center cursor-pointer bg-gradient-to-br ${colors.bg} border-4 ${colors.border} shadow-lg ${colors.shadow} transition-all duration-300 group`}
                    whileHover={{ 
                      y: -10,
                      scale: 1.05,
                      boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.08), 0 10px 10px -5px rgba(0, 0, 0, 0.04)'
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Bouncy floating icon */}
                    <motion.span
                      className="text-5xl block mb-4 filter drop-shadow-md"
                      animate={{
                        y: [0, -6, 0],
                      }}
                      transition={{
                        duration: 1.5 + (i % 3) * 0.3,
                        repeat: Infinity,
                        ease: 'easeInOut',
                        delay: i * 0.1,
                      }}
                    >
                      {category.emoji}
                    </motion.span>
                    
                    <h3 className={`text-lg font-black tracking-tight ${colors.text}`}>
                      {category.name}
                    </h3>
                    
                    <span className={`text-xs font-bold ${colors.text}/60 mt-1 block`}>
                      {category.count} items
                    </span>

                    {/* Cute border decoration on card hover */}
                    <div className="absolute inset-2 rounded-2xl border-2 border-dashed border-white/40 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
