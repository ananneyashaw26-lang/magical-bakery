'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '@/store/useStore';
import Link from 'next/link';
import {
  Search,
  ShoppingBag,
  Heart,
  Menu,
  X,
  Sparkles,
} from 'lucide-react';

const navLinks = [
  { href: '/', label: 'Home', emoji: '🏠' },
  { href: '/shop', label: 'Shop', emoji: '🛍️' },
  { href: '/categories', label: 'Categories', emoji: '📂' },
  { href: '/about', label: 'About', emoji: '✨' },
  { href: '/contact', label: 'Contact', emoji: '💌' },
];

export default function Navbar() {
  const [scrolled, setScrolledScrolled] = useState(false);
  const {
    cartCount,
    wishlist,
    isCartOpen,
    setCartOpen,
    isMobileMenuOpen,
    setMobileMenuOpen,
    isSearchOpen,
    setSearchOpen,
    searchQuery,
    setSearchQuery,
  } = useStore();

  useEffect(() => {
    const handleScroll = () => {
      setScrolledScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const count = cartCount();

  return (
    <>
      <motion.nav
        className={`fixed left-1/2 -translate-x-1/2 z-[100] w-[95%] max-w-6xl transition-all duration-500 ${
          scrolled ? 'top-3' : 'top-6'
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
      >
        <div
          className={`relative rounded-3xl px-5 py-3.5 border transition-all duration-500 ${
            scrolled
              ? 'bg-white/60 backdrop-blur-xl border-white/40 shadow-xl shadow-strawberry/5'
              : 'bg-white/40 backdrop-blur-md border-white/20 shadow-sm'
          }`}
        >
          {/* Animated decorative pastel border */}
          <div className="absolute inset-0 rounded-3xl p-[1px] overflow-hidden pointer-events-none">
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-strawberry/20 via-neon-purple/20 to-caramel/20 opacity-60" />
          </div>

          <div className="relative flex items-center justify-between">
            {/* Playful Rounded Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <motion.span
                className="text-2xl"
                whileHover={{ rotate: [0, 15, -15, 0], scale: 1.2 }}
                transition={{ duration: 0.5 }}
              >
                🏰
              </motion.span>
              <div className="flex flex-col">
                <span className="text-xl font-black text-chocolate font-[var(--font-playfair)] tracking-tight leading-none group-hover:text-strawberry transition-colors">
                  Magical Bakery
                </span>
                <span className="text-[9px] tracking-[0.25em] text-chocolate/50 font-bold uppercase mt-0.5">
                  Town of Sweets
                </span>
              </div>
            </Link>

            {/* Desktop Nav Links with Floating Drips */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <motion.div
                    className="relative px-4 py-2.5 rounded-2xl text-sm font-extrabold text-chocolate/70 hover:text-chocolate transition-colors group"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="relative z-10 flex items-center gap-1">
                      <span>{link.label}</span>
                    </span>
                    <motion.div
                      className="absolute inset-0 rounded-2xl bg-strawberry/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                    {/* Tiny magical drop icon */}
                    <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 text-[6px] opacity-0 group-hover:opacity-100 transition-opacity text-strawberry">
                      💧
                    </span>
                  </motion.div>
                </Link>
              ))}
            </div>

            {/* Right Interactive Icons */}
            <div className="flex items-center gap-2">
              {/* Search Toggle */}
              <motion.button
                onClick={() => setSearchOpen(!isSearchOpen)}
                className={`relative p-2.5 rounded-2xl border transition-all ${
                  isSearchOpen 
                    ? 'bg-strawberry/20 border-strawberry/30 text-strawberry'
                    : 'bg-white/40 border-white/20 text-chocolate/70 hover:text-chocolate hover:bg-white/80'
                }`}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
              >
                <Search size={18} strokeWidth={2.5} />
              </motion.button>

              {/* Wishlist Hearts */}
              <Link href="/wishlist">
                <motion.div
                  className="relative p-2.5 rounded-2xl bg-white/40 border border-white/20 text-chocolate/70 hover:text-strawberry hover:bg-white/80 transition-all hidden md:flex cursor-pointer"
                  whileHover={{ scale: 1.08 }}
                  whileTap={{ scale: 0.92 }}
                >
                  <Heart size={18} strokeWidth={2.5} />
                  {wishlist.length > 0 && (
                    <motion.span
                      className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-strawberry text-[10px] flex items-center justify-center text-white font-black border border-white shadow-sm"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: 'spring', stiffness: 500 }}
                    >
                      {wishlist.length}
                    </motion.span>
                  )}
                </motion.div>
              </Link>

              {/* Shopping Cart with Bouncy Bubble */}
              <motion.button
                onClick={() => setCartOpen(!isCartOpen)}
                className="relative p-2.5 rounded-2xl bg-white/40 border border-white/20 text-chocolate/70 hover:text-caramel hover:bg-white/80 transition-all"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
              >
                <ShoppingBag size={18} strokeWidth={2.5} />
                {count > 0 && (
                  <motion.span
                    className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 py-0.5 rounded-full bg-strawberry text-[10px] flex items-center justify-center text-white font-black border border-white shadow-sm"
                    initial={{ scale: 0, y: 10 }}
                    animate={{ scale: 1, y: 0 }}
                    transition={{ type: 'spring', stiffness: 600 }}
                    key={count}
                  >
                    {count}
                  </motion.span>
                )}
              </motion.button>

              {/* Mobile Menu Icon */}
              <motion.button
                onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2.5 rounded-2xl bg-white/40 border border-white/20 text-chocolate/70 hover:text-chocolate hover:bg-white/80 transition-all"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.92 }}
              >
                {isMobileMenuOpen ? <X size={18} strokeWidth={2.5} /> : <Menu size={18} strokeWidth={2.5} />}
              </motion.button>
            </div>
          </div>

          {/* Expandable Bouncy Search Field */}
          <AnimatePresence>
            {isSearchOpen && (
              <motion.div
                className="mt-3 relative"
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
              >
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-chocolate/30" size={16} strokeWidth={2.5} />
                  <input
                    type="text"
                    placeholder="Search custom cupcakes, lavender cones..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-10 py-3 rounded-2xl bg-white/50 border border-white/40 text-chocolate placeholder:text-chocolate/30 text-sm focus:outline-none focus:border-strawberry/60 focus:bg-white transition-all font-bold"
                    autoFocus
                  />
                  <div className="absolute right-3.5 top-1/2 -translate-y-1/2">
                    <Sparkles size={14} className="text-strawberry animate-pulse" />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.nav>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-[90] md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Backdrop */}
            <motion.div
              className="absolute inset-0 bg-chocolate/20 backdrop-blur-md"
              onClick={() => setMobileMenuOpen(false)}
            />

            {/* Bouncy Menu Content */}
            <motion.div
              className="absolute top-24 left-4 right-4 rounded-3xl bg-white/90 border border-white/40 shadow-2xl p-6"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.25, 1, 0.5, 1] }}
            >
              <div className="flex flex-col gap-2">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.href}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                  >
                    <Link
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-3 px-4 py-3.5 rounded-2xl text-chocolate/80 hover:text-strawberry hover:bg-strawberry/10 transition-all font-extrabold"
                    >
                      <span className="text-xl">{link.emoji}</span>
                      <span>{link.label}</span>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

