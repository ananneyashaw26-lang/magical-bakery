'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Heart } from 'lucide-react';

const footerLinks = {
  shop: [
    { label: 'All Desserts', href: '/shop' },
    { label: 'Cakes', href: '/shop?category=cakes' },
    { label: 'Ice Cream', href: '/shop?category=ice-cream' },
    { label: 'Cookies', href: '/shop?category=cookies' },
    { label: 'Brownies', href: '/shop?category=brownies' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
  ],
  support: [
    { label: 'FAQ', href: '#' },
    { label: 'Shipping Policy', href: '#' },
    { label: 'Returns & Refunds', href: '#' },
    { label: 'Privacy Policy', href: '#' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[#4E3629] text-white/70 relative mt-24 pb-12 z-20">
      
      {/* Dynamic Dripping Chocolate/Fudge SVG Border */}
      <div className="absolute top-0 inset-x-0 -translate-y-[96%] pointer-events-none z-30">
        <svg 
          className="w-full fill-[#4E3629] filter drop-shadow-[0_-5px_5px_rgba(78,54,41,0.05)]" 
          viewBox="0 0 1440 70" 
          preserveAspectRatio="none" 
          height="70"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0,35 C90,35 120,5 210,5 C300,5 330,65 450,65 C570,65 600,25 690,25 C780,25 810,58 930,58 C1050,58 1080,18 1170,18 C1260,18 1290,45 1440,45 L1440,75 L0,75 Z" />
          
          {/* Sweet hanging chocolate droplets */}
          <motion.circle cx="180" cy="22" r="3.5" animate={{ y: [0, 5, 0] }} transition={{ duration: 3, repeat: Infinity }} />
          <motion.circle cx="390" cy="67" r="5" animate={{ y: [0, 8, 0] }} transition={{ duration: 4, repeat: Infinity, delay: 1 }} />
          <motion.circle cx="630" cy="45" r="4" animate={{ y: [0, 6, 0] }} transition={{ duration: 3.5, repeat: Infinity, delay: 0.5 }} />
          <motion.circle cx="870" cy="61" r="3" animate={{ y: [0, 4, 0] }} transition={{ duration: 2.8, repeat: Infinity }} />
          <motion.circle cx="1110" cy="35" r="4.5" animate={{ y: [0, 7, 0] }} transition={{ duration: 4.2, repeat: Infinity, delay: 1.5 }} />
          <motion.circle cx="1320" cy="48" r="3.5" animate={{ y: [0, 5, 0] }} transition={{ duration: 3.2, repeat: Infinity, delay: 0.2 }} />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="text-4xl filter drop-shadow-md">🏰</span>
              <div>
                <h3 className="text-2xl font-black text-[#FFFDF9] font-[var(--font-playfair)] tracking-tight">
                  Magical Bakery
                </h3>
                <span className="text-[9px] font-black uppercase tracking-[0.25em] text-[#FF8DA1]">
                  Sweet Childhood Dreams
                </span>
              </div>
            </Link>
            <p className="text-sm text-white/50 max-w-xs leading-relaxed font-semibold">
              Step into a literal sweet town where stardust cream and candy clouds are blended into absolute culinary magic.
            </p>
            
            {/* Playful Social Icons */}
            <div className="flex items-center gap-3">
              {['✕', '📷', '📘', '🎵'].map((icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-[#FF8DA1] hover:bg-white/10 hover:border-[#FF8DA1]/30 transition-all shadow-sm"
                  whileHover={{ y: -5, scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-sm font-bold">{icon}</span>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title} className="space-y-4">
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-[#FF8DA1]">
                {title}
              </h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm font-bold text-white/40 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom copyright details */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs font-bold text-white/20">
            © 2026 Magical Bakery. All rights reserved. Registered under Sugar Laws.
          </p>
          <div className="flex items-center gap-1.5 text-xs font-bold text-white/20">
            <span>Baked with</span>
            <Heart size={12} className="text-[#FF8DA1] fill-[#FF8DA1] animate-pulse" />
            <span>and pure ✨ magic</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
