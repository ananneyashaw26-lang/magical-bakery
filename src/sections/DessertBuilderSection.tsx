'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw, BookOpen, Heart } from 'lucide-react';
import { useStore } from '@/store/useStore';

const bases = [
  { id: 'chocolate', name: 'Chocolate Cake', emoji: '🍫', price: 12, color: '#6B4E3D', highlight: '#8B6A56' },
  { id: 'vanilla', name: 'Vanilla Sponge', emoji: '🍰', price: 10, color: '#FFF8E7', highlight: '#FFFDF9' },
  { id: 'strawberry', name: 'Strawberry Base', emoji: '🍓', price: 11, color: '#FFC2D1', highlight: '#FFE5EC' },
  { id: 'matcha', name: 'Matcha Velvet', emoji: '🍵', price: 13, color: '#B4E7B4', highlight: '#D8F3DC' },
];

const toppings = [
  { id: 'whipped', name: 'Whipped Cream', emoji: '☁️', price: 2, color: '#FFFFFF' },
  { id: 'sprinkles', name: 'Magic Sprinkles', emoji: '✨', price: 1.5, color: 'rainbow' },
  { id: 'berries', name: 'Fresh Berries', emoji: '🫐', price: 3, color: '#8A2E3D' },
  { id: 'caramel', name: 'Caramel Fudge', emoji: '🍯', price: 2, color: '#D4A373' },
  { id: 'chocolate-chips', name: 'Cocoa Chips', emoji: '🍫', price: 1.5, color: '#3A2312' },
  { id: 'marshmallow', name: 'Marshmallows', emoji: '🍡', price: 2, color: '#FFF0F3' },
];

const drizzles = [
  { id: 'chocolate-sauce', name: 'Chocolate Drip', emoji: '🍫', price: 1.5, color: '#4E3629' },
  { id: 'strawberry-sauce', name: 'Strawberry Drip', emoji: '🍓', price: 1.5, color: '#FF8DA1' },
  { id: 'caramel-sauce', name: 'Honey Caramel', emoji: '🍯', price: 1.5, color: '#E6A15A' },
  { id: 'rainbow', name: 'Rainbow Glaze', emoji: '🌈', price: 2.5, color: 'linear-gradient(to right, #FF8DA1, #FFD8A8, #B2F7EF, #D6C7FF)' },
];

export default function DessertBuilderSection() {
  const [selectedBase, setSelectedBase] = useState<string>('vanilla');
  const [selectedToppings, setSelectedToppings] = useState<string[]>([]);
  const [selectedDrizzle, setSelectedDrizzle] = useState<string | null>(null);
  const [bakingCompleted, setBakingCompleted] = useState(false);
  const { addToCart } = useStore();

  const toggleTopping = (id: string) => {
    setSelectedToppings(prev =>
      prev.includes(id) ? prev.filter(t => t !== id) : [...prev, id]
    );
  };

  const totalPrice = () => {
    let price = 0;
    const base = bases.find(b => b.id === selectedBase);
    if (base) price += base.price;
    selectedToppings.forEach(t => {
      const topping = toppings.find(tp => tp.id === t);
      if (topping) price += topping.price;
    });
    const drizzle = drizzles.find(d => d.id === selectedDrizzle);
    if (drizzle) price += drizzle.price;
    return price;
  };

  const reset = () => {
    setSelectedBase('vanilla');
    setSelectedToppings([]);
    setSelectedDrizzle(null);
    setBakingCompleted(false);
  };

  const handleAddToCart = () => {
    const base = bases.find(b => b.id === selectedBase);
    setBakingCompleted(true);
    setTimeout(() => {
      addToCart({
        id: `custom-${Date.now()}`,
        name: `Custom ${base?.name || 'Cake'}`,
        price: totalPrice(),
        image: '',
        category: 'cakes',
        rating: 5,
        reviews: 1,
        description: `A custom-baked ${base?.name} adorned with ${selectedToppings.length} delicious toppings and premium drizzle glaze.`,
        emoji: '🎂',
      });
      setTimeout(() => setBakingCompleted(false), 1500);
    }, 800);
  };

  const currentBaseObj = bases.find(b => b.id === selectedBase) || bases[1];
  const currentDrizzleObj = drizzles.find(d => d.id === selectedDrizzle);

  return (
    <section className="py-24 bg-[#FFF5F6] relative overflow-hidden">
      {/* Pink Wooden Table Plaid Texture Background */}
      <div className="absolute inset-0 bg-[radial-gradient(#FFE3E8_1.5px,transparent_1.5px)] [background-size:24px_24px] pointer-events-none opacity-80" />

      {/* Floating decorative elements */}
      <motion.div
        className="absolute top-10 right-[10%] text-5xl opacity-30 pointer-events-none"
        animate={{ y: [0, -15, 0], rotate: [0, 10, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
      >
        ✨
      </motion.div>
      <motion.div
        className="absolute bottom-10 left-[8%] text-4xl opacity-30 pointer-events-none"
        animate={{ y: [0, 12, 0], rotate: [0, -15, 15, 0] }}
        transition={{ duration: 7, repeat: Infinity }}
      >
        🧁
      </motion.div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#FF8DA1] mb-3 block">
            🪄 Baker&apos;s Workshop
          </span>
          <h2 className="text-4xl md:text-6xl font-black font-[var(--font-playfair)] text-[#4E3629]">
            Magical <span className="text-[#FF8DA1]">Recipe Book</span>
          </h2>
          <div className="w-24 h-1.5 bg-[#FF8DA1] rounded-full mx-auto mt-4" />
          <p className="mt-4 text-[#4E3629]/60 font-bold max-w-md mx-auto text-sm">
            Open the enchanted book and construct your dream custom cake layer by layer.
          </p>
        </motion.div>

        {/* The Opened Book Container */}
        <motion.div
          className="relative bg-[#FFFDF9] border-[6px] border-[#4E3629] rounded-[2.5rem] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, type: 'spring' }}
        >
          {/* Middle book crease / spine effect */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1.5 bg-[#4E3629]/10 shadow-inner hidden md:block z-20 pointer-events-none" />
          {/* Page ribbons/corners decoration */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-chocolate/20 m-4 rounded-tl-xl pointer-events-none" />
          <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-chocolate/20 m-4 rounded-tr-xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-chocolate/20 m-4 rounded-bl-xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-chocolate/20 m-4 rounded-br-xl pointer-events-none" />

          {/* LEFT PAGE - Ingredients selection */}
          <div className="p-8 md:p-12 border-b-4 md:border-b-0 md:border-r-2 border-[#4E3629]/10 relative z-10 flex flex-col justify-between">
            <div>
              {/* Left Page Title */}
              <div className="text-center mb-8">
                <span className="text-2xl font-black font-[var(--font-playfair)] text-chocolate flex items-center justify-center gap-2">
                  <BookOpen size={20} className="text-[#FF8DA1]" />
                  Step 1: The Magic Mix
                </span>
                <div className="text-xs text-[#FF8DA1] font-mono mt-1 tracking-widest">~~~~ ❦ ~~~~</div>
              </div>

              {/* 1. Base Select */}
              <div className="mb-8">
                <h3 className="text-sm font-black uppercase tracking-wider text-chocolate/80 mb-3 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#FF8DA1]/20 flex items-center justify-center text-[10px] font-black text-[#FF8DA1]">1</span>
                  Choose Flavor Base
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {bases.map((base) => (
                    <motion.button
                      key={base.id}
                      onClick={() => setSelectedBase(base.id)}
                      className={`p-3.5 rounded-2xl border-4 text-left flex items-center gap-3 transition-all relative ${
                        selectedBase === base.id
                          ? 'border-[#FF8DA1] bg-[#FF8DA1]/5 shadow-sm'
                          : 'border-chocolate/5 bg-chocolate/5 hover:border-chocolate/10'
                      }`}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="text-3xl filter drop-shadow-sm">{base.emoji}</span>
                      <div>
                        <span className="text-xs font-black text-chocolate block">{base.name}</span>
                        <span className="text-[10px] font-bold text-[#FF8DA1] block">${base.price}</span>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* 2. Toppings Multiselect */}
              <div className="mb-8">
                <h3 className="text-sm font-black uppercase tracking-wider text-chocolate/80 mb-3 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#D6C7FF]/30 flex items-center justify-center text-[10px] font-black text-[#D6C7FF]">2</span>
                  Cast Magic Toppings
                  <span className="text-[10px] font-bold text-chocolate/40 normal-case">(Pick any)</span>
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {toppings.map((topping) => {
                    const isSelected = selectedToppings.includes(topping.id);
                    return (
                      <motion.button
                        key={topping.id}
                        onClick={() => toggleTopping(topping.id)}
                        className={`p-3 rounded-xl border-2 text-center flex flex-col items-center justify-center transition-all ${
                          isSelected
                            ? 'border-[#D6C7FF] bg-[#D6C7FF]/10 shadow-sm'
                            : 'border-chocolate/5 bg-[#FFFDF9] hover:border-[#D6C7FF]/20 shadow-sm'
                        }`}
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                      >
                        <span className="text-2xl mb-1 filter drop-shadow-sm">{topping.emoji}</span>
                        <span className="text-[10px] font-black text-chocolate block leading-tight">{topping.name}</span>
                        <span className="text-[9px] font-extrabold text-[#D6C7FF] mt-0.5">+${topping.price}</span>
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Drizzle Select */}
              <div>
                <h3 className="text-sm font-black uppercase tracking-wider text-chocolate/80 mb-3 flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-[#E6A15A]/20 flex items-center justify-center text-[10px] font-black text-[#E6A15A]">3</span>
                  Enchanting Drizzle Glaze
                </h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {drizzles.map((drizzle) => (
                    <motion.button
                      key={drizzle.id}
                      onClick={() => setSelectedDrizzle(selectedDrizzle === drizzle.id ? null : drizzle.id)}
                      className={`p-2 rounded-xl border-2 text-center transition-all flex flex-col items-center ${
                        selectedDrizzle === drizzle.id
                          ? 'border-[#E6A15A] bg-[#E6A15A]/5 shadow-sm'
                          : 'border-chocolate/5 bg-[#FFFDF9] hover:border-chocolate/10 shadow-sm'
                      }`}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.97 }}
                    >
                      <span className="text-xl filter drop-shadow-sm mb-1">{drizzle.emoji}</span>
                      <span className="text-[9px] font-black text-chocolate block truncate w-full">{drizzle.name}</span>
                      <span className="text-[9px] font-extrabold text-[#E6A15A]">+${drizzle.price}</span>
                    </motion.button>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Simple footer for left page */}
            <div className="mt-8 text-center text-[10px] text-chocolate/30 font-bold font-mono">
              PAGE 42 ✦ MAGIC SPELLS & FLAVORS
            </div>
          </div>

          {/* RIGHT PAGE - 3D Cake Preview & Action */}
          <div className="p-8 md:p-12 relative z-10 flex flex-col justify-between bg-[#FFFDF5] md:bg-transparent">
            <div>
              {/* Right Page Title */}
              <div className="text-center mb-8">
                <span className="text-2xl font-black font-[var(--font-playfair)] text-chocolate flex items-center justify-center gap-2">
                  <Sparkles size={20} className="text-[#E6A15A] animate-pulse" />
                  Step 2: Oven Preview
                </span>
                <div className="text-xs text-[#E6A15A] font-mono mt-1 tracking-widest">~~~~ ❦ ~~~~</div>
              </div>

              {/* 3D Custom Dynamic Cake Stack */}
              <div className="h-64 rounded-3xl bg-gradient-to-b from-[#FFFDF9] to-[#FFF7E6] border-4 border-chocolate/5 relative overflow-hidden flex flex-col items-center justify-end pb-8 shadow-inner">
                {/* Radiant Background Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-[#FF8DA1]/5 filter blur-2xl pointer-events-none" />

                {/* Stacking Layers */}
                <div className="relative flex flex-col items-center z-10">
                  {/* Top Topping: Whipped Cream */}
                  <AnimatePresence>
                    {selectedToppings.includes('whipped') && (
                      <motion.div
                        key="whipped-cream-layer"
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="w-16 h-10 bg-white rounded-full shadow-md flex items-center justify-center relative -mb-3 z-30 border border-chocolate/5"
                      >
                        <span className="text-xl">☁️</span>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Drizzle Dripping Glaze Effect Overlay */}
                  <AnimatePresence>
                    {selectedDrizzle && (
                      <motion.div
                        key="drizzle-glaze-layer"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.85 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-x-0 top-12 h-14 z-20 pointer-events-none flex justify-center gap-[4px]"
                      >
                        {Array.from({ length: 9 }).map((_, dripIndex) => (
                          <motion.div
                            key={dripIndex}
                            className="w-1.5 rounded-full"
                            style={{
                              background: currentDrizzleObj?.color,
                              height: `${8 + (dripIndex % 3) * 6 + Math.sin(dripIndex) * 4}px`
                            }}
                            animate={{ y: [0, 4, 0] }}
                            transition={{ duration: 1.5 + dripIndex * 0.2, repeat: Infinity }}
                          />
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Stacking Cake Layers */}
                  {/* Top Layer */}
                  <motion.div
                    key="top-cake-layer"
                    className="w-24 h-7 rounded-full border-[3px] border-chocolate/20 relative z-20 flex items-center justify-center"
                    style={{
                      backgroundColor: currentBaseObj.color,
                      boxShadow: `inset 0 4px 0 ${currentBaseObj.highlight}`,
                    }}
                    animate={{ scale: [0.98, 1.02, 0.98] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    {/* Sprinkles on top layer */}
                    {selectedToppings.includes('sprinkles') && (
                      <div className="absolute inset-0 flex justify-around items-center px-2 pointer-events-none">
                        <span className="text-[10px] text-white">✨</span>
                        <span className="text-[10px] text-yellow-300">⭐</span>
                        <span className="text-[10px] text-pink-300">💖</span>
                      </div>
                    )}
                  </motion.div>

                  {/* Middle Layer */}
                  <motion.div
                    key="middle-cake-layer"
                    className="w-36 h-9 rounded-full border-[3px] border-chocolate/20 relative -mt-3.5 z-10"
                    style={{
                      backgroundColor: currentBaseObj.color,
                      boxShadow: `inset 0 5px 0 ${currentBaseObj.highlight}`,
                    }}
                    animate={{ scale: [1, 0.97, 1] }}
                    transition={{ duration: 2.8, repeat: Infinity }}
                  >
                    {/* Chocolate chips embedded in middle layer */}
                    {selectedToppings.includes('chocolate-chips') && (
                      <div className="absolute inset-0 flex justify-between items-center px-4 pointer-events-none text-chocolate/40 text-[8px]">
                        <span>⚫</span><span>⚫</span><span>⚫</span>
                      </div>
                    )}
                  </motion.div>

                  {/* Bottom Layer */}
                  <motion.div
                    key="bottom-cake-layer"
                    className="w-48 h-12 rounded-full border-[3px] border-chocolate/20 relative -mt-5 z-0"
                    style={{
                      backgroundColor: currentBaseObj.color,
                      boxShadow: `inset 0 6px 0 ${currentBaseObj.highlight}, 0 8px 12px rgba(78,54,41,0.15)`,
                    }}
                    animate={{ scale: [0.97, 1, 0.97] }}
                    transition={{ duration: 3.2, repeat: Infinity }}
                  >
                    {/* Strawberries or Berries overlay */}
                    {selectedToppings.includes('berries') && (
                      <div className="absolute -top-3 inset-x-0 flex justify-center gap-1.5 pointer-events-none">
                        <span>🍓</span><span>🫐</span><span>🍓</span>
                      </div>
                    )}
                  </motion.div>
                </div>

                {/* Cake Stand Base */}
                <div className="w-56 h-3 bg-white rounded-full shadow-md z-0 border border-chocolate/10 -mt-1.5" />
                <div className="w-20 h-6 bg-white rounded-b-2xl shadow-sm z-0 border-x border-b border-chocolate/10" />

                {/* Bouncing baking sparkle stars */}
                <AnimatePresence>
                  {bakingCompleted && (
                    <motion.div
                      key="baking-complete-overlay"
                      className="absolute inset-0 flex items-center justify-center z-50 bg-[#FFFDF9]/80 backdrop-blur-sm rounded-3xl"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                    >
                      <motion.div
                        className="text-center"
                        initial={{ scale: 0.5 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring' }}
                      >
                        <span className="text-6xl block animate-bounce">💖🎂✨</span>
                        <p className="text-lg font-black text-chocolate mt-4">Baked with Magic!</p>
                        <p className="text-xs font-bold text-chocolate/50">Recipe sent to baking sheet...</p>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Magical Secret Note (Polaroid Styled Frame) */}
              <div className="bg-white border-2 border-chocolate/10 rounded-2xl p-4 shadow-sm relative -rotate-1 mb-8">
                <div className="absolute top-2 right-2 w-3 h-3 bg-chocolate/10 rounded-full" />
                <h4 className="text-xs font-black text-chocolate/70 mb-1 tracking-wider uppercase flex items-center gap-1 font-mono">
                  ✍️ SECRET BAKER NOTES
                </h4>
                <p className="text-xs font-bold text-[#FF8DA1] font-[var(--font-playfair)] italic">
                  &quot;Double the stardust sparkles, fold the cream clouds twice, bake at exactly 350° cloud degrees.&quot;
                </p>
                {selectedToppings.length > 0 && (
                  <div className="mt-2 flex flex-wrap gap-1 text-[9px] font-bold text-chocolate/40 font-mono">
                    <span>Active spells:</span>
                    {selectedToppings.map(t => (
                      <span key={t} className="bg-chocolate/5 px-1.5 py-0.5 rounded">{t}</span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Book actions / price summary */}
            <div>
              {/* Total Price */}
              <div className="flex items-center justify-between border-t-2 border-dashed border-chocolate/10 pt-4 mb-6">
                <div>
                  <span className="text-xs font-bold text-chocolate/40 block">Estimated Cost</span>
                  <span className="text-3xl font-black text-chocolate">
                    ${totalPrice().toFixed(2)}
                  </span>
                </div>
                <button
                  onClick={reset}
                  className="flex items-center gap-1.5 text-xs font-bold text-chocolate/40 hover:text-[#FF8DA1] transition-colors"
                >
                  <RotateCcw size={12} />
                  Start Over
                </button>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-1 gap-2.5">
                <motion.button
                  onClick={handleAddToCart}
                  className="w-full py-4 rounded-2xl bg-gradient-to-r from-[#FF8DA1] to-[#D6C7FF] text-[#4E3629] text-base font-black flex items-center justify-center gap-2 border-2 border-white shadow-md hover:shadow-bouncy"
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Sparkles size={16} />
                  Cast Bake Spell
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
