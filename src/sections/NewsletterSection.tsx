'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Sparkles } from 'lucide-react';

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => setSubmitted(false), 3000);
      setEmail('');
    }
  };

  const floatingEmojis = ['🍪', '🍩', '🧁', '🍫', '🎂', '🍨', '✨', '🌟', '💫'];

  return (
    <section className="section-padding bg-dark-surface relative overflow-hidden">
      {/* Floating candy particles */}
      {floatingEmojis.map((emoji, i) => (
        <motion.div
          key={i}
          className="absolute text-2xl opacity-10 pointer-events-none"
          style={{
            left: `${10 + (i * 10)}%`,
            top: `${20 + (i % 3) * 25}%`,
          }}
          animate={{
            y: [0, -30, 0],
            rotate: [0, 15, -15, 0],
            opacity: [0.05, 0.15, 0.05],
          }}
          transition={{
            duration: 5 + i,
            repeat: Infinity,
            delay: i * 0.5,
            ease: 'easeInOut',
          }}
        >
          {emoji}
        </motion.div>
      ))}

      <div className="max-w-3xl mx-auto relative z-10">
        <motion.div
          className="text-center rounded-3xl p-10 md:p-16 glass-card border border-white/[0.08]"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Icon */}
          <motion.div
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-strawberry/20 to-neon-purple/20 mb-6"
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="text-3xl">💌</span>
          </motion.div>

          <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-playfair)] mb-4">
            <span className="text-vanilla">Join the </span>
            <span className="gradient-text">Sweet Club</span>
          </h2>
          <p className="text-vanilla/40 mb-8 max-w-md mx-auto text-sm">
            Get exclusive recipes, early access to new desserts, and magical discounts delivered to your inbox.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <div className="relative flex-1">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-5 py-3.5 rounded-xl bg-white/5 border border-white/10 text-vanilla placeholder:text-vanilla/25 text-sm focus:outline-none focus:border-strawberry/50 focus:ring-2 focus:ring-strawberry/20 transition-all"
                required
              />
            </div>
            <motion.button
              type="submit"
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-strawberry to-neon-purple text-white font-semibold text-sm flex items-center justify-center gap-2 relative overflow-hidden group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                {submitted ? (
                  <>
                    <Sparkles size={16} />
                    Subscribed!
                  </>
                ) : (
                  <>
                    <Send size={14} />
                    Subscribe
                  </>
                )}
              </span>
              <motion.div className="absolute inset-0 bg-gradient-to-r from-neon-purple to-strawberry opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.button>
          </form>

          <p className="text-[10px] text-vanilla/20 mt-4">
            No spam, just sweetness. Unsubscribe anytime. 🍬
          </p>
        </motion.div>
      </div>
    </section>
  );
}
