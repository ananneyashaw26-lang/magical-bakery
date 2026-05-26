'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, MapPin, Phone, Mail, Clock, Sparkles } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 2500);
  };

  const contactInfo = [
    { 
      icon: <MapPin size={20} />, 
      label: 'Bakery Kingdom', 
      value: '123 Candy Lane, Sweetsville',
      color: 'bg-[#FFCCD5] text-[#8A2E3D]',
      borderColor: 'border-[#FFCCD5]'
    },
    { 
      icon: <Phone size={20} />, 
      label: 'Sugar Hotline', 
      value: '+1 (555) MAGIC-01',
      color: 'bg-[#D6C7FF] text-[#4A329F]',
      borderColor: 'border-[#D6C7FF]'
    },
    { 
      icon: <Mail size={20} />, 
      label: 'Fairy Mailbox', 
      value: 'hello@magicalbakery.com',
      color: 'bg-[#BAE6FD] text-[#1E5D73]',
      borderColor: 'border-[#BAE6FD]'
    },
    { 
      icon: <Clock size={20} />, 
      label: 'Enchanted Hours', 
      value: 'Mon-Sun: 8am - 10pm',
      color: 'bg-[#FEF9C3] text-[#7D7F2A]',
      borderColor: 'border-[#FEF9C3]'
    },
  ];

  return (
    <div className="min-h-screen bg-[#FFFDF9] pt-28 pb-20 px-4 md:px-8 relative overflow-hidden">
      {/* Background Blobs */}
      <div className="absolute top-40 left-10 w-80 h-80 rounded-full bg-[#FF8DA1]/10 filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-10 w-96 h-96 rounded-full bg-[#D6C7FF]/15 filter blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#FF8DA1] mb-3 block">
            💌 Get in Touch
          </span>
          <h1 className="text-4xl md:text-6xl font-black font-[var(--font-playfair)] text-[#4E3629]">
            A Letter of <span className="text-[#FF8DA1]">Sugar</span>
          </h1>
          <div className="w-24 h-1.5 bg-[#FF8DA1] rounded-full mx-auto mt-4" />
          <p className="mt-4 text-[#4E3629]/60 font-bold max-w-md mx-auto text-sm">
            Have a question, feedback, or custom castle cake inquiry? Write to us, and we will send a carrier butterfly!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact Info cards */}
          <motion.div
            className="lg:col-span-2 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            {contactInfo.map((info, i) => (
              <motion.div
                key={i}
                className={`flex items-start gap-4 p-5 rounded-3xl bg-white/70 backdrop-blur-md border-4 ${info.borderColor} shadow-md transition-all duration-300`}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.08 }}
                whileHover={{ scale: 1.03, y: -2 }}
              >
                <div className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm ${info.color}`}>
                  {info.icon}
                </div>
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider text-chocolate/40 block mb-0.5">{info.label}</span>
                  <span className="text-sm font-bold text-chocolate">{info.value}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Envelope / Letter of Sugar Form */}
          <motion.div
            className="lg:col-span-3"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
          >
            {/* The Envelope visual wrapper */}
            <div className="relative bg-[#FFFDF0] rounded-[2.5rem] border-[6px] border-[#4E3629] p-8 shadow-2xl overflow-hidden bg-[radial-gradient(#F3EBD3_1.5px,transparent_1.5px)] [background-size:20px_20px]">
              
              {/* Envelope flap aesthetic */}
              <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-b from-chocolate/10 to-transparent pointer-events-none" />
              <div className="absolute top-4 right-4 text-3xl opacity-30 select-none pointer-events-none">
                📮
              </div>

              {/* Ripped letter lines background texture */}
              <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                <div className="border-b-2 border-dashed border-[#4E3629]/15 pb-4 mb-4 text-center">
                  <h3 className="text-xl font-black font-[var(--font-playfair)] text-[#4E3629] tracking-tight">
                    Dear Magical Bakers,
                  </h3>
                  <p className="text-[10px] font-black uppercase tracking-widest text-[#FF8DA1] mt-0.5">
                    ✦ Express Mail to Sweetsville ✦
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs font-black uppercase tracking-wider text-[#4E3629]/60 block mb-2">My Name is...</label>
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-white border-4 border-chocolate/5 text-chocolate font-bold placeholder:text-chocolate/20 text-sm focus:outline-none focus:border-[#FF8DA1]/30 shadow-sm"
                      placeholder="Your sweet name"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-xs font-black uppercase tracking-wider text-[#4E3629]/60 block mb-2">Send Butterfly to...</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-white border-4 border-chocolate/5 text-chocolate font-bold placeholder:text-chocolate/20 text-sm focus:outline-none focus:border-[#FF8DA1]/30 shadow-sm"
                      placeholder="your@email.com"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-black uppercase tracking-wider text-[#4E3629]/60 block mb-2">Subject of Magic</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-white border-4 border-chocolate/5 text-chocolate font-bold placeholder:text-chocolate/20 text-sm focus:outline-none focus:border-[#FF8DA1]/30 shadow-sm"
                    placeholder="Custom order, feedback, hello..."
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-black uppercase tracking-wider text-[#4E3629]/60 block mb-2">My Secret Message</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    className="w-full px-4 py-3 rounded-2xl bg-white border-4 border-chocolate/5 text-chocolate font-bold placeholder:text-chocolate/20 text-sm focus:outline-none focus:border-[#FF8DA1]/30 shadow-sm resize-none"
                    placeholder="Write your sweet dreams or cake ideas here..."
                    required
                  />
                </div>

                {/* Wax Seal Action Button */}
                <div className="flex items-center justify-between pt-4 border-t-2 border-dashed border-[#4E3629]/15">
                  <span className="text-[10px] font-bold text-chocolate/30 font-mono">
                    SEALED WITH A KISS & HEART 💖
                  </span>
                  
                  <motion.button
                    type="submit"
                    className="flex items-center gap-3 bg-gradient-to-r from-red-500 to-[#FF4F87] text-white font-black text-sm px-6 py-3 rounded-2xl border-4 border-white shadow-lg relative overflow-hidden"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {/* Glowing Wax Seal animation */}
                    <AnimatePresence mode="wait">
                      {submitted ? (
                        <motion.span
                          key="sent"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-1.5"
                        >
                          ✨ Sealed!
                        </motion.span>
                      ) : (
                        <motion.span
                          key="send"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2"
                        >
                          <Send size={12} />
                          Seal Letter
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                </div>
              </form>

              {/* Ripped letter lines styling */}
              <div className="absolute left-0 top-0 bottom-0 w-2.5 bg-gradient-to-r from-chocolate/5 to-transparent pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-2.5 bg-gradient-to-l from-chocolate/5 to-transparent pointer-events-none" />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
