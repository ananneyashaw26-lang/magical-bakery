'use client';

import { motion } from 'framer-motion';
import { Sparkles, Award, Heart, Truck } from 'lucide-react';

const team = [
  { name: 'Chef Luna', role: 'Head Pastry Chef', emoji: '👩‍🍳', bio: 'Creates impossible flavors from moonlit recipes.' },
  { name: 'Chef Atlas', role: 'Chocolate Architect', emoji: '👨‍🍳', bio: 'Builds edible worlds from the finest cocoa.' },
  { name: 'Chef Stella', role: 'Ice Cream Alchemist', emoji: '🧑‍🍳', bio: 'Transforms cream into celestial experiences.' },
];

const values = [
  { icon: <Sparkles size={24} />, title: 'Magic in Every Bite', desc: 'Each dessert is infused with creativity and crafted to perfection.' },
  { icon: <Award size={24} />, title: 'Award-Winning Quality', desc: 'Recognized globally for our innovative approach to artisan desserts.' },
  { icon: <Heart size={24} />, title: 'Made with Love', desc: 'Every recipe begins with passion and ends with joy.' },
  { icon: <Truck size={24} />, title: 'Delivered Fresh', desc: 'From our enchanted kitchen to your doorstep within hours.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-dark-bg pt-28 pb-20 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-medium uppercase tracking-[0.2em] text-caramel mb-3 block">
            🏰 Our Story
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-[var(--font-playfair)] mb-6">
            <span className="text-vanilla">About </span>
            <span className="gradient-text">Magical Bakery</span>
          </h1>
          <p className="text-vanilla/40 max-w-2xl mx-auto leading-relaxed">
            Born from a dream of creating the world&apos;s most extraordinary desserts, 
            Magical Bakery is where culinary artistry meets fantasy. Every creation is 
            a doorway to a sweeter universe.
          </p>
        </motion.div>

        {/* Story */}
        <motion.div
          className="rounded-3xl glass-card p-10 md:p-16 mb-16 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-6xl block mb-6">🍫🏰✨</span>
          <h2 className="text-2xl md:text-3xl font-bold font-[var(--font-playfair)] text-vanilla mb-4">
            From a Tiny Kitchen to a <span className="gradient-text">Dessert Kingdom</span>
          </h2>
          <p className="text-vanilla/40 leading-relaxed max-w-2xl mx-auto text-sm md:text-base">
            In 2020, three visionary chefs with a shared obsession for magical flavors 
            came together to reimagine what desserts could be. Inspired by fantasy worlds, 
            cinematic aesthetics, and cutting-edge gastronomy, they created Magical Bakery — 
            a place where chocolate rivers flow, candy forests grow, and every dessert 
            tells an unforgettable story.
          </p>
        </motion.div>

        {/* Values */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-16">
          {values.map((value, i) => (
            <motion.div
              key={i}
              className="rounded-2xl glass-card p-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-strawberry/20 to-neon-purple/20 flex items-center justify-center text-strawberry mb-4">
                {value.icon}
              </div>
              <h3 className="text-lg font-semibold text-vanilla mb-2">{value.title}</h3>
              <p className="text-sm text-vanilla/40">{value.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Team */}
        <motion.div
          className="text-center mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl md:text-4xl font-bold font-[var(--font-playfair)]">
            <span className="text-vanilla">Meet the </span>
            <span className="gradient-text">Magic Makers</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {team.map((member, i) => (
            <motion.div
              key={i}
              className="rounded-3xl glass-card p-8 text-center group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -5 }}
            >
              <motion.span
                className="text-6xl block mb-4"
                whileHover={{ scale: 1.2, rotate: 10 }}
                transition={{ type: 'spring' }}
              >
                {member.emoji}
              </motion.span>
              <h3 className="text-lg font-semibold text-vanilla mb-1">{member.name}</h3>
              <span className="text-xs text-strawberry font-medium block mb-3">{member.role}</span>
              <p className="text-xs text-vanilla/40">{member.bio}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
