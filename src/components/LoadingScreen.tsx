'use client';

import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import Image from 'next/image';

// Seeded random helper to prevent hydration mismatches
function seededRandom(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 49297;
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
        {/* Adorable little gummy bear shape */}
        <rect x="25" y="30" width="50" height="50" rx="20" fill={color} />
        {/* Ears */}
        <circle cx="30" cy="25" r="12" fill={color} />
        <circle cx="70" cy="25" r="12" fill={color} />
        <circle cx="30" cy="25" r="6" fill="white" fillOpacity="0.3" />
        <circle cx="70" cy="25" r="6" fill="white" fillOpacity="0.3" />
        {/* Limbs */}
        <circle cx="20" cy="45" r="10" fill={color} />
        <circle cx="80" cy="45" r="10" fill={color} />
        <circle cx="28" cy="80" r="11" fill={color} />
        <circle cx="72" cy="80" r="11" fill={color} />
        {/* Snout */}
        <ellipse cx="50" cy="52" rx="10" ry="8" fill="white" fillOpacity="0.4" />
        {/* Highlights */}
        <circle cx="40" cy="40" r="3" fill="white" />
        <circle cx="60" cy="40" r="3" fill="white" />
      </svg>
    );
  }
  return (
    <svg className="w-full h-full" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Wrapped bonbon */}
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

export default function LoadingScreen() {
  const { isLoading, setIsLoading, loadingProgress, setLoadingProgress } = useStore();
  const [loadingText, setLoadingText] = useState('Stirring fairy stardust...');
  const [mounted, setMounted] = useState(false);

  const loadingMessages = [
    'Stirring fairy stardust...',
    'Whipping pastel cream clouds...',
    'Glazing the chocolate cascades...',
    'Rolling cookie dough paths...',
    'Baking cookie-village houses...',
    'Chilling the lavender sundaes...',
    'Sprinkling magical smiles...',
    'Welcome to Magical Bakery! ✨',
  ];

  // Generate deterministic candy positions
  const floatingCandies = useMemo(() => {
    return Array.from({ length: 24 }, (_, i) => {
      const type = candyTypes[Math.floor(seededRandom(i + 3) * candyTypes.length)];
      const color = candyColors[Math.floor(seededRandom(i + 13) * candyColors.length)];
      const x = parseFloat((seededRandom(i + 23) * 100).toFixed(2));
      const delay = parseFloat((seededRandom(i + 43) * 4).toFixed(2));
      const duration = parseFloat((5 + seededRandom(i + 63) * 6).toFixed(2));
      const size = Math.round(30 + seededRandom(i + 83) * 30);
      const rotateSpeed = Math.round(40 + seededRandom(i + 103) * 120);
      return { id: i, type, color, x, delay, duration, size, rotateSpeed };
    });
  }, []);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isLoading) return;
    
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 6 + 2;
      if (progress >= 100) {
        progress = 100;
        clearInterval(interval);
        setTimeout(() => setIsLoading(false), 900);
      }
      setLoadingProgress(Math.min(progress, 100));

      const msgIndex = Math.min(
        Math.floor((progress / 100) * loadingMessages.length),
        loadingMessages.length - 1
      );
      setLoadingText(loadingMessages[msgIndex]);
    }, 150);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoading]);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          className="fixed inset-0 z-[9999] flex flex-col items-center justify-center overflow-hidden bg-[#FFE5EC]"
          exit={{
            opacity: 0,
            scale: 1.05,
            filter: 'blur(10px)',
            transition: { duration: 0.8, ease: [0.25, 1, 0.5, 1] },
          }}
        >
          {/* Real-time Chroma-Key SVG Filter */}
          <svg className="absolute w-0 h-0" style={{ pointerEvents: 'none' }}>
            <defs>
              <filter id="chroma-key" colorInterpolationFilters="sRGB">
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

          {/* Floating Candy Background Elements */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-40">
            {mounted && floatingCandies.map((candy) => (
              <motion.div
                key={candy.id}
                className="absolute"
                style={{
                  left: `${candy.x.toFixed(2)}%`,
                  width: `${candy.size}px`,
                  height: `${candy.size}px`,
                }}
                initial={{ y: '110vh', opacity: 0 }}
                animate={{
                  y: '-15vh',
                  opacity: [0, 0.7, 0.7, 0],
                  rotate: [0, 360],
                }}
                transition={{
                  y: { duration: candy.duration, delay: candy.delay, repeat: Infinity, ease: 'linear' },
                  rotate: { duration: candy.duration * 1.5, delay: candy.delay, repeat: Infinity, ease: 'linear' },
                  opacity: { duration: candy.duration, delay: candy.delay, repeat: Infinity, ease: 'linear' },
                }}
              >
                <CandySvg type={candy.type} color={candy.color} />
              </motion.div>
            ))}
          </div>

          {/* Magical Castle Sparkle Overlay */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full opacity-60 pointer-events-none"
            style={{
              background: 'radial-gradient(circle, rgba(255,255,255,0.7) 0%, rgba(255,229,236,0.3) 50%, transparent 70%)',
            }}
          />

          {/* Logo & Title */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="mb-8 text-center z-10"
          >
            <motion.div
              className="text-6xl md:text-7xl mb-4 font-bold"
              animate={{
                y: [0, -10, 0],
                rotate: [0, 5, -5, 0],
              }}
              transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
            >
              🎂
            </motion.div>
            <h1 className="text-4xl md:text-6xl font-black font-[var(--font-playfair)] tracking-tight text-chocolate">
              Magical Bakery
            </h1>
            <p className="text-xs uppercase tracking-[0.25em] text-chocolate/60 mt-1 font-semibold">
              Sweet Childhood Dreams
            </p>
          </motion.div>

          {/* Adorable Walk-Cycle of Kawaii Characters holding hands */}
          <div className="relative flex items-end justify-center gap-1 mb-16 h-36 z-10">
            {/* The holding-hands glowing connection */}
            <svg className="absolute inset-x-0 bottom-16 h-4 w-60 mx-auto pointer-events-none stroke-chocolate/20 stroke-[3] stroke-dasharray-[4,4] fill-none">
              <path d="M 30,5 Q 110,12 190,5" />
            </svg>

            {/* Kawaii Cake */}
            <motion.div
              className="relative w-28 h-28 flex flex-col items-center justify-end"
              animate={{
                y: [0, -12, 0],
                rotate: [-2, 3, -2],
              }}
              transition={{
                duration: 0.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <div 
                className="w-full h-full flex items-center justify-center"
                style={{ filter: 'url(#chroma-key)' }}
              >
                <img 
                  src="/magical-bakery/images/kawaii_cake_walking.png"
                  alt="Kawaii Cake"
                  className="w-full h-full object-contain"
                />
              </div>
              <motion.div 
                className="absolute -bottom-1 w-16 h-2 bg-chocolate/10 rounded-full blur-[2px]"
                animate={{ scale: [1, 0.8, 1], opacity: [0.3, 0.15, 0.3] }}
                transition={{ duration: 0.6, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>

            {/* Kawaii Ice Cream */}
            <motion.div
              className="relative w-28 h-28 flex flex-col items-center justify-end"
              animate={{
                y: [0, -12, 0],
                rotate: [3, -2, 3],
              }}
              transition={{
                duration: 0.6,
                delay: 0.15,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <div 
                className="w-full h-full flex items-center justify-center"
                style={{ filter: 'url(#chroma-key)' }}
              >
                <img 
                  src="/magical-bakery/images/kawaii_ice_cream_walking.png"
                  alt="Kawaii Ice Cream"
                  className="w-full h-full object-contain"
                />
              </div>
              <motion.div 
                className="absolute -bottom-1 w-16 h-2 bg-chocolate/10 rounded-full blur-[2px]"
                animate={{ scale: [1, 0.8, 1], opacity: [0.3, 0.15, 0.3] }}
                transition={{ duration: 0.6, delay: 0.15, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>

            {/* Kawaii Cookie */}
            <motion.div
              className="relative w-28 h-28 flex flex-col items-center justify-end"
              animate={{
                y: [0, -12, 0],
                rotate: [-3, 3, -3],
              }}
              transition={{
                duration: 0.6,
                delay: 0.3,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            >
              <div 
                className="w-full h-full flex items-center justify-center"
                style={{ filter: 'url(#chroma-key)' }}
              >
                <img 
                  src="/magical-bakery/images/kawaii_cookie_walking.png"
                  alt="Kawaii Cookie"
                  className="w-full h-full object-contain"
                />
              </div>
              <motion.div 
                className="absolute -bottom-1 w-16 h-2 bg-chocolate/10 rounded-full blur-[2px]"
                animate={{ scale: [1, 0.8, 1], opacity: [0.3, 0.15, 0.3] }}
                transition={{ duration: 0.6, delay: 0.3, repeat: Infinity, ease: 'easeInOut' }}
              />
            </motion.div>
          </div>

          {/* Cute Frosted Progress Bar */}
          <div className="w-72 md:w-88 z-10">
            <div className="relative h-4 rounded-full bg-white/50 border border-chocolate/10 backdrop-blur-sm p-[2px] overflow-hidden">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-[#FF8DA1] via-[#FFB7B2] to-[#D6C7FF]"
                initial={{ width: '0%' }}
                animate={{ width: `${loadingProgress}%` }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              />
              <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(255,255,255,0.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.15)_50%,rgba(255,255,255,0.15)_75%,transparent_75%,transparent)] bg-[size:16px_16px] animate-[shimmer_2s_linear_infinite]" />
            </div>
            
            {/* Messages */}
            <div className="flex justify-between items-center mt-3">
              <motion.p
                className="text-xs font-bold text-chocolate/70"
                key={loadingText}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25 }}
              >
                {loadingText}
              </motion.p>
              <span className="text-xs font-mono font-bold text-chocolate/50">
                {Math.round(loadingProgress)}%
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

