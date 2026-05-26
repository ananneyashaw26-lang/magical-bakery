'use client';

import { useRef, useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { testimonials } from '@/data/products';
import { Star, Quote } from 'lucide-react';

export default function ReviewsSection() {
  const [width, setWidth] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  
  // Set up tilts for each testimonial to feel hand-pinned
  const tilts = ['rotate-[2.5deg]', '-rotate-[1.5deg]', 'rotate-[-2deg]', 'rotate-[1.5deg]'];
  const pinOffsets = ['left-[48%]', 'left-[52%]', 'left-[46%]', 'left-[50%]'];

  useEffect(() => {
    if (carouselRef.current) {
      setWidth(carouselRef.current.scrollWidth - carouselRef.current.offsetWidth);
    }
  }, []);

  return (
    <section className="py-24 bg-[#FFFDF9] relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-1/2 left-0 w-80 h-80 rounded-full bg-[#FFE5EC]/15 filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[#D6C7FF]/15 filter blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#FF8DA1] mb-3 block">
            💝 Sugar Letters
          </span>
          <h2 className="text-4xl md:text-6xl font-black font-[var(--font-playfair)] text-[#4E3629]">
            Love from <span className="text-[#FF8DA1]">Our Village</span>
          </h2>
          <div className="w-24 h-1.5 bg-[#FF8DA1] rounded-full mx-auto mt-4" />
          <p className="mt-4 text-[#4E3629]/60 font-bold max-w-md mx-auto text-sm">
            Read the handwritten polaroid notes pinned to our bakery bulletin board.
          </p>
        </motion.div>

        {/* Corkboard Container */}
        <div className="bg-[#FFF4E4] border-[8px] border-[#4E3629] rounded-[2.5rem] shadow-2xl relative p-6 md:p-12 overflow-hidden bg-[radial-gradient(#E8D3B9_1.5px,transparent_1.5px)] [background-size:16px_16px]">
          
          {/* Wood frame details */}
          <div className="absolute inset-0 border-[2px] border-white/40 pointer-events-none rounded-[2rem] z-20" />
          
          {/* Draggable Polaroid Carousel */}
          <motion.div 
            ref={carouselRef} 
            className="cursor-grab active:cursor-grabbing overflow-hidden"
          >
            <motion.div
              drag="x"
              dragConstraints={{ right: 0, left: -width }}
              className="flex gap-8 py-6 px-4"
              initial={{ x: 200, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ type: 'spring', damping: 20, stiffness: 100 }}
            >
              {testimonials.map((review, i) => {
                const tilt = tilts[i % tilts.length];
                const pinLeft = pinOffsets[i % pinOffsets.length];
                return (
                  <motion.div
                    key={review.id}
                    className={`flex-shrink-0 bg-white p-5 pb-8 rounded-[4px] shadow-lg border-b-[16px] border-b-chocolate/5 border-t border-x border-chocolate/5 relative ${tilt} hover:rotate-0 hover:scale-105 transition-all duration-300 w-72 md:w-80 h-[380px] flex flex-col justify-between`}
                    style={{
                      boxShadow: '0 8px 24px rgba(78, 54, 41, 0.08)'
                    }}
                  >
                    {/* The pushpin decoration */}
                    <div className={`absolute -top-3.5 ${pinLeft} z-10 drop-shadow-md hover:scale-110 transition-transform`}>
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="8" fill="#FF5C77" />
                        <circle cx="10" cy="10" r="3" fill="#FFC2D1" />
                        <line x1="12" y1="18" x2="12" y2="24" stroke="#4E3629" strokeWidth="2" />
                      </svg>
                    </div>

                    {/* Polaroid Image Box */}
                    <div className="relative h-44 bg-[#FFFDF9] border border-chocolate/5 rounded-sm overflow-hidden flex items-center justify-center bg-[radial-gradient(#FFE3E8_1px,transparent_1px)] [background-size:12px_12px] mb-4 shadow-inner">
                      {/* Quote icon watermark */}
                      <Quote size={28} className="absolute top-2 right-2 text-chocolate/5" />
                      <span className="text-6xl filter drop-shadow-md transform hover:scale-110 transition-transform duration-300">
                        {review.avatar}
                      </span>
                    </div>

                    {/* Stars & Text */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        {/* Rating Stars */}
                        <div className="flex items-center gap-0.5 mb-2">
                          {Array.from({ length: review.rating }).map((_, j) => (
                            <Star key={j} size={13} className="text-[#FFD8A8] fill-[#FFD8A8]" />
                          ))}
                        </div>

                        {/* Testimonial Text */}
                        <p className="text-chocolate/80 text-xs md:text-sm font-bold leading-relaxed line-clamp-4 italic font-[var(--font-playfair)]">
                          &ldquo;{review.text}&rdquo;
                        </p>
                      </div>

                      {/* Polaroid Bottom Caption Area */}
                      <div className="border-t border-dashed border-chocolate/10 pt-3 flex items-center justify-between">
                        <div>
                          <h4 className="text-xs font-black text-chocolate tracking-tight uppercase">
                            ✍️ {review.name}
                          </h4>
                          <span className="text-[9px] font-bold text-chocolate/40 block">
                            about {review.product}
                          </span>
                        </div>
                        <span className="text-[8px] font-black uppercase text-emerald-500 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                          ✓ Verified
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          </motion.div>

          {/* Swipe indicator helper */}
          <div className="text-center text-[10px] font-black text-[#4E3629]/40 tracking-widest mt-4 animate-pulse uppercase">
            👈 Grab & Drag Polaroid Board 👉
          </div>
        </div>
      </div>
    </section>
  );
}
