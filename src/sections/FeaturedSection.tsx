'use client';

import { motion } from 'framer-motion';
import { Sparkles, Wand2, Stars, FlameKindling } from 'lucide-react';

const uspPillars = [
  {
    id: 'magic',
    title: 'Baked with Real Magic',
    description: 'We fold pure stardust and fairy wishes into our batter, ensuring a sparkle in every single bite.',
    emoji: '🪄',
    color: '#FFCCD5',
    borderColor: 'border-[#FFCCD5]',
    textColor: 'text-[#8A2E3D]',
    icon: Wand2,
  },
  {
    id: 'dreams',
    title: 'Childhood Dreams',
    description: 'Every recipe is built from nostalgia—bringing to life the candy villages and sweet towns of your childhood.',
    emoji: '🍬',
    color: '#D6C7FF',
    borderColor: 'border-[#D6C7FF]',
    textColor: 'text-[#4A329F]',
    icon: Stars,
  },
  {
    id: 'premium',
    title: 'Enchanted Ingredients',
    description: 'Only the finest organic vanilla beans, cocoa dust, and pasture-raised cream make it into our magical kitchen.',
    emoji: '✨',
    color: '#BAE6FD',
    borderColor: 'border-[#BAE6FD]',
    textColor: 'text-[#1E5D73]',
    icon: Sparkles,
  },
];

export default function FeaturedSection() {
  return (
    <section className="py-24 bg-[#FFFDF9] relative overflow-hidden">
      {/* Soft pastel decorative gradients */}
      <div className="absolute top-10 left-10 w-96 h-96 rounded-full bg-[#FFE5EC]/20 filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[500px] h-[500px] rounded-full bg-[#F0EAFF]/30 filter blur-3xl pointer-events-none" />

      {/* Floating 3D SVG Clouds in background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-20">
        <motion.div
          className="absolute top-20 left-[15%] w-32 h-20 bg-white rounded-full filter blur-sm"
          animate={{ x: [0, 40, 0], y: [0, 10, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-20 right-[15%] w-48 h-28 bg-white rounded-full filter blur-sm"
          animate={{ x: [0, -50, 0], y: [0, -15, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#FF8DA1] mb-3 block">
            ⭐ The Secret Ingredients
          </span>
          <h2 className="text-4xl md:text-6xl font-black font-[var(--font-playfair)] text-[#4E3629]">
            Why Choose <span className="text-[#FF8DA1]">Our Magic</span>
          </h2>
          <div className="w-24 h-1.5 bg-[#FF8DA1] rounded-full mx-auto mt-4" />
          <p className="mt-4 text-[#4E3629]/60 font-bold max-w-md mx-auto text-sm">
            We are not just baking desserts; we are crafting edible magic to color your sweet childhood dreams.
          </p>
        </motion.div>

        {/* USP Fluffy Cloud Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {uspPillars.map((usp, i) => {
            const Icon = usp.icon;
            return (
              <motion.div
                key={usp.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.8,
                  delay: i * 0.15,
                  type: 'spring',
                  stiffness: 80,
                }}
              >
                <motion.div
                  className="relative bg-white/70 backdrop-blur-md rounded-[3.5rem] border-4 border-dashed border-[#4E3629]/10 p-10 text-center shadow-lg hover:shadow-bouncy flex flex-col items-center justify-center group overflow-hidden"
                  whileHover={{ 
                    y: -15,
                    scale: 1.03,
                    borderColor: 'rgba(78, 54, 41, 0.2)'
                  }}
                  transition={{ type: 'spring', stiffness: 200 }}
                >
                  {/* Glowing halo behind the icon */}
                  <div 
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 filter blur-2xl pointer-events-none -z-10"
                    style={{ background: `radial-gradient(circle, ${usp.color} 0%, transparent 70%)` }}
                  />

                  {/* 3D Floating Bobbing Icon Wrapper */}
                  <motion.div
                    className="w-24 h-24 rounded-full flex items-center justify-center mb-6 relative border-4 border-white shadow-md"
                    style={{ backgroundColor: usp.color }}
                    animate={{
                      y: [0, -10, 0],
                    }}
                    transition={{
                      duration: 2 + i * 0.4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    {/* Floating star sparks */}
                    <span className="absolute -top-1 -right-1 text-base animate-pulse">✨</span>
                    <span className="absolute -bottom-1 -left-1 text-base animate-pulse delay-75">✨</span>
                    
                    <span className="text-5xl filter drop-shadow-md">{usp.emoji}</span>
                  </motion.div>

                  {/* Title */}
                  <h3 className="text-2xl font-black text-chocolate mb-4 font-[var(--font-playfair)] flex items-center gap-2 justify-center">
                    <Icon size={18} className={`${usp.textColor}`} />
                    {usp.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm font-bold text-chocolate/60 leading-relaxed max-w-xs">
                    {usp.description}
                  </p>

                  {/* Subtle decorative clouds layout lines inside cloud */}
                  <div className="absolute inset-x-0 bottom-3 flex justify-center gap-1.5 opacity-35">
                    <span className="w-1.5 h-1.5 rounded-full bg-chocolate/30" />
                    <span className="w-4 h-1.5 rounded-full bg-chocolate/30" />
                    <span className="w-1.5 h-1.5 rounded-full bg-chocolate/30" />
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
