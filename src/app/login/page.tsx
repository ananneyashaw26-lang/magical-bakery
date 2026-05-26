'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Lock, User, Eye, EyeOff, Sparkles } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen bg-dark-bg flex items-center justify-center px-4 py-28">
      {/* Background decor */}
      <div className="absolute top-1/4 left-10 text-[120px] opacity-[0.03] pointer-events-none">🍰</div>
      <div className="absolute bottom-1/4 right-10 text-[100px] opacity-[0.03] pointer-events-none">🍫</div>

      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="text-center mb-8">
          <Link href="/">
            <motion.span className="text-4xl inline-block mb-3" whileHover={{ rotate: 20, scale: 1.2 }}>🏰</motion.span>
          </Link>
          <h1 className="text-3xl font-bold font-[var(--font-playfair)]">
            <span className="gradient-text">{isLogin ? 'Welcome Back' : 'Join the Magic'}</span>
          </h1>
          <p className="text-vanilla/40 text-sm mt-2">
            {isLogin ? 'Sign in to your sweet account' : 'Create your magical account'}
          </p>
        </div>

        <div className="rounded-3xl glass-card p-8 border border-white/[0.08]">
          {/* Tab Toggle */}
          <div className="flex rounded-xl bg-white/5 p-1 mb-8">
            {['Login', 'Register'].map((tab, i) => (
              <button
                key={tab}
                onClick={() => setIsLogin(i === 0)}
                className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                  (i === 0 ? isLogin : !isLogin)
                    ? 'bg-gradient-to-r from-strawberry to-neon-purple text-white'
                    : 'text-vanilla/40'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.form
              key={isLogin ? 'login' : 'register'}
              initial={{ opacity: 0, x: isLogin ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: isLogin ? 20 : -20 }}
              className="space-y-5"
              onSubmit={(e) => e.preventDefault()}
            >
              {!isLogin && (
                <div>
                  <label className="text-xs text-vanilla/40 block mb-1.5">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 text-vanilla/20" size={16} />
                    <input
                      type="text"
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/[0.06] text-vanilla text-sm focus:outline-none focus:border-strawberry/30 transition-all"
                      placeholder="Your name"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="text-xs text-vanilla/40 block mb-1.5">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-vanilla/20" size={16} />
                  <input
                    type="email"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/[0.06] text-vanilla text-sm focus:outline-none focus:border-strawberry/30 transition-all"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-vanilla/40 block mb-1.5">Password</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-vanilla/20" size={16} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="w-full pl-10 pr-10 py-3 rounded-xl bg-white/5 border border-white/[0.06] text-vanilla text-sm focus:outline-none focus:border-strawberry/30 transition-all"
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-vanilla/20 hover:text-vanilla/50"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {isLogin && (
                <div className="flex justify-end">
                  <button className="text-xs text-strawberry/70 hover:text-strawberry transition-colors">
                    Forgot password?
                  </button>
                </div>
              )}

              <motion.button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-gradient-to-r from-strawberry to-neon-purple text-white font-semibold text-sm flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Sparkles size={14} />
                {isLogin ? 'Sign In' : 'Create Account'}
              </motion.button>
            </motion.form>
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
