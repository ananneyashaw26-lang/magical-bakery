'use client';

import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';

// Seeded random helper to prevent hydration mismatches
function seededRandom(seed: number) {
  const x = Math.sin(seed * 7823 + 20817) * 20817;
  return x - Math.floor(x);
}

// Custom Candy SVG components for a premium visual aesthetic
const CandySvg = ({ type, color }: { type: 'lollipop' | 'peppermint' | 'gummy' | 'bonbon'; color: string }) => {
  if (type === 'lollipop') {
    return (
      <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="46" y="50" width="8" height="40" rx="4" fill="#EAD5C3" />
        <circle cx="50" cy="40" r="30" fill={color} />
        <path d="M50 15C36.19 15 25 26.19 25 40C25 44 32 40 38 40C44 40 50 46 50 52C50 58 56 65 62 65C68 65 75 58 75 40C75 26.19 63.81 15 50 15Z" fill="white" fillOpacity="0.3" />
        <circle cx="50" cy="40" r="8" fill="white" fillOpacity="0.4" />
      </svg>
    );
  }
  if (type === 'peppermint') {
    return (
      <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="50" cy="50" r="45" fill="white" stroke={color} strokeWidth="6" />
        <path d="M50 50 L50 5 A45 45 0 0 1 81.82 18.18 Z" fill={color} />
        <path d="M50 50 L95 50 A45 45 0 0 1 81.82 81.82 Z" fill={color} />
        <path d="M50 50 L50 95 A45 45 0 0 1 18.18 81.82 Z" fill={color} />
        <path d="M50 50 L5 50 A45 45 0 0 1 18.18 18.18 Z" fill={color} />
        <circle cx="50" cy="50" r="10" fill="white" />
      </svg>
    );
  }
  if (type === 'gummy') {
    return (
      <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="25" y="30" width="50" height="50" rx="20" fill={color} />
        <circle cx="30" cy="25" r="12" fill={color} />
        <circle cx="70" cy="25" r="12" fill={color} />
        <circle cx="30" cy="25" r="6" fill="white" fillOpacity="0.3" />
        <circle cx="70" cy="25" r="6" fill="white" fillOpacity="0.3" />
        <circle cx="20" cy="45" r="10" fill={color} />
        <circle cx="80" cy="45" r="10" fill={color} />
        <circle cx="28" cy="80" r="11" fill={color} />
        <circle cx="72" cy="80" r="11" fill={color} />
        <ellipse cx="50" cy="52" rx="10" ry="8" fill="white" fillOpacity="0.4" />
        <circle cx="40" cy="40" r="3" fill="white" />
        <circle cx="60" cy="40" r="3" fill="white" />
      </svg>
    );
  }
  return (
    <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M15 50 L5 30 L5 70 Z" fill={color} />
      <path d="M85 50 L95 30 L95 70 Z" fill={color} />
      <rect x="20" y="25" width="60" height="50" rx="15" fill={color} />
      <rect x="30" y="25" width="10" height="50" fill="white" fillOpacity="0.2" />
      <rect x="50" y="25" width="10" height="50" fill="white" fillOpacity="0.2" />
      <rect x="70" y="25" width="10" height="50" fill="white" fillOpacity="0.2" />
    </svg>
  );
};

const candyTypes: ('lollipop' | 'peppermint' | 'gummy' | 'bonbon')[] = ['lollipop', 'peppermint', 'gummy', 'bonbon'];
const candyColors = ['#FFB7B2', '#FFDAC1', '#E2F0CB', '#B5E2FA', '#F7C6FF', '#FFCCD5'];

export default function CategoryTransition() {
  const { isTransitioning, transitionCategory } = useStore();

  // Generate deterministic confetti rain candy positions
  const confettiRain = useMemo(() => {
    return Array.from({ length: 30 }, (_, i) => {
      const type = candyTypes[Math.floor(seededRandom(i + 5) * candyTypes.length)];
      const color = candyColors[Math.floor(seededRandom(i + 17) * candyColors.length)];
      const x = seededRandom(i + 29) * 100;
      const delay = seededRandom(i + 47) * 0.3;
      const duration = 1.0 + seededRandom(i + 71) * 0.8;
      const size = 20 + seededRandom(i + 97) * 20;
      const rotateSpeed = 80 + seededRandom(i + 113) * 150;
      return { id: i, type, color, x, delay, duration, size, rotateSpeed };
    });
  }, []);

  return (
    <AnimatePresence>
      {isTransitioning && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#FFE5EC] via-[#FFF0F3] to-[#F0EAFF]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.5, ease: 'easeInOut' }
          }}
        >
          {/* Chroma-key SVG Filter */}
          <svg className="absolute w-0 h-0" style={{ pointerEvents: 'none' }}>
            <defs>
              <filter id="chroma-key-transition" colorInterpolationFilters="sRGB">
                <feColorMatrix
                  type="matrix"
                  values="1.0  0.0  0.0  0.0  0.0
                          0.0  1.0  0.0  0.0  0.0
                          0.0  0.0  1.0  0.0  0.0
                          1.5 -3.0  1.5  1.0  0.0"
                />
              </filter>
            </defs>
          </svg>

          {/* Candy Rainfall Confetti Layer */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none z-20">
            {confettiRain.map((candy) => (
              <motion.div
                key={candy.id}
                className="absolute"
                style={{
                  left: `${candy.x.toFixed(2)}%`,
                  width: `${candy.size}px`,
                  height: `${candy.size}px`,
                }}
                initial={{ y: '-10vh', opacity: 0, rotate: 0 }}
                animate={{
                  y: '110vh',
                  opacity: [0, 1, 1, 0],
                  rotate: [0, candy.rotateSpeed],
                }}
                transition={{
                  duration: candy.duration,
                  delay: candy.delay,
                  ease: 'easeInOut',
                }}
              >
                <CandySvg type={candy.type} color={candy.color} />
              </motion.div>
            ))}
          </div>

          {/* Fluffy Cotton Candy Cloud Backgrounds */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30">
            <motion.div
              className="absolute -top-10 left-10 w-64 h-64 bg-strawberry/20 rounded-full filter blur-3xl"
              animate={{ y: [0, 20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.div
              className="absolute bottom-10 right-10 w-80 h-80 bg-lavender/30 rounded-full filter blur-3xl"
              animate={{ y: [0, -30, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </div>

          {/* Interactive Waving Cake and Dialog Box */}
          <div className="relative flex flex-col items-center justify-center max-w-md px-4 text-center z-10">
            
            {/* Cute Bubble Dialog Box */}
            <motion.div
              initial={{ scale: 0, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
              className="relative bg-white border-4 border-chocolate rounded-3xl p-6 shadow-bouncy text-chocolate mb-6"
            >
              {/* Dialogue Bubble tail */}
              <div className="absolute bottom-[-18px] left-1/2 -translate-x-1/2 w-0 h-0 border-x-[15px] border-x-transparent border-t-[15px] border-t-chocolate" />
              <div className="absolute bottom-[-10px] left-1/2 -translate-x-1/2 w-0 h-0 border-x-[12px] border-x-transparent border-t-[12px] border-t-white" />
              
              <h3 className="text-xl md:text-2xl font-black font-[var(--font-playfair)] mb-2">
                Hii! ✨
              </h3>
              <p className="text-sm md:text-base font-bold text-chocolate/80">
                Making some magical <span className="text-strawberry font-extrabold underline">{transitionCategory || 'desserts'}</span> for you...
              </p>
            </motion.div>

            {/* Waving Cake Character */}
            <motion.div
              initial={{ y: 150, opacity: 0, scale: 0.8 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ type: 'spring', damping: 15, stiffness: 120 }}
              className="relative w-48 h-48 flex items-center justify-center"
            >
              <div 
                className="w-full h-full flex items-center justify-center"
                style={{ filter: 'url(#chroma-key-transition)' }}
              >
                <img 
                  src="/magical-bakery/images/kawaii_cake_waving.png"
                  alt="Waving Kawaii Cake"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Shadow underneath */}
              <motion.div 
                className="absolute -bottom-2 w-32 h-3 bg-chocolate/15 rounded-full blur-[3px]"
                animate={{ scale: [1, 0.9, 1], opacity: [0.3, 0.2, 0.3] }}
                transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>

          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
