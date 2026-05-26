'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ChevronDown } from 'lucide-react';
import Link from 'next/link';

// Interactive Candy Sprinkle Particle class for Canvas physics
class Sprinkle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  angle: number;
  spin: number;
  opacity: number;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    // Explode outward slightly
    this.vx = (Math.random() - 0.5) * 4;
    this.vy = -Math.random() * 3 - 2;
    // Sweet pastel sprinkle colors
    const colors = ['#FF8DA1', '#FFD166', '#06D6A0', '#118AB2', '#FFC2D1', '#D6C7FF', '#FFFDF9'];
    this.color = colors[Math.floor(Math.random() * colors.length)];
    this.size = Math.random() * 6 + 4;
    this.angle = Math.random() * Math.PI * 2;
    this.spin = (Math.random() - 0.5) * 0.1;
    this.opacity = 1;
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.12; // Gravity
    this.angle += this.spin;
    this.opacity -= 0.015; // Fade out
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.angle);
    ctx.globalAlpha = Math.max(0, this.opacity);
    ctx.fillStyle = this.color;
    // Draw a little round pill-shaped sprinkle
    ctx.beginPath();
    ctx.roundRect(-this.size / 2, -this.size / 4, this.size, this.size / 2, this.size / 4);
    ctx.fill();
    ctx.restore();
  }
}

// Chocolate Splashes at the waterfall base
class ChocolateSplash {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;

  constructor(x: number, y: number) {
    this.x = x;
    this.y = y;
    this.vx = (Math.random() - 0.5) * 5;
    this.vy = -Math.random() * 6 - 3;
    this.size = Math.random() * 5 + 3;
    this.color = Math.random() > 0.3 ? '#4E3629' : '#8C624E'; // Cocoa shades
  }

  update() {
    this.x += this.vx;
    this.y += this.vy;
    this.vy += 0.2; // Strong gravity
    this.size = Math.max(0.1, this.size - 0.05);
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
  }
}

export default function HeroSection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Mouse tracking
    let mouseX = -1000;
    let mouseY = -1000;
    let lastMouseX = 0;
    let lastMouseY = 0;

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;

      // Spawn sprinkles on movement
      const dist = Math.hypot(mouseX - lastMouseX, mouseY - lastMouseY);
      if (dist > 8 && sprinkles.length < 150) {
        for (let i = 0; i < 3; i++) {
          sprinkles.push(new Sprinkle(mouseX, mouseY));
        }
        lastMouseX = mouseX;
        lastMouseY = mouseY;
      }
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouseMove);

    // Background Assets
    const sprinkles: Sprinkle[] = [];
    const splashes: ChocolateSplash[] = [];

    // Fluffy cloud definition
    const clouds = [
      { x: width * 0.1, y: height * 0.15, r: 60, speed: 0.15 },
      { x: width * 0.5, y: height * 0.08, r: 80, speed: 0.08 },
      { x: width * 0.8, y: height * 0.22, r: 50, speed: 0.22 },
      { x: width * 0.3, y: height * 0.28, r: 45, speed: 0.12 },
    ];

    // Helper to draw a fluffy cotton candy cloud shape
    const drawCottonCandyCloud = (x: number, y: number, r: number) => {
      ctx.fillStyle = '#FFC2D1'; // Baby pink cotton candy
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.arc(x + r * 0.6, y - r * 0.2, r * 0.8, 0, Math.PI * 2);
      ctx.arc(x - r * 0.6, y - r * 0.2, r * 0.7, 0, Math.PI * 2);
      ctx.arc(x + r * 1.1, y + r * 0.1, r * 0.6, 0, Math.PI * 2);
      ctx.arc(x - r * 1.1, y + r * 0.1, r * 0.5, 0, Math.PI * 2);
      ctx.fill();

      // White highlights
      ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.beginPath();
      ctx.arc(x - r * 0.2, y - r * 0.4, r * 0.4, 0, Math.PI * 2);
      ctx.arc(x + r * 0.3, y - r * 0.5, r * 0.5, 0, Math.PI * 2);
      ctx.fill();
    };

    // Draw the dripping chocolate waterfall
    let flowOffset = 0;

    const render = () => {
      // Clear with sky pastel blue-to-pink gradient
      const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
      skyGrad.addColorStop(0, '#B5E2FA'); // Dreamy blue
      skyGrad.addColorStop(0.5, '#FFE5EC'); // Cotton candy pink
      skyGrad.addColorStop(1, '#FFFDF9'); // Cream
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, width, height);

      // 1. Drifting cotton candy clouds
      clouds.forEach((cloud) => {
        cloud.x += cloud.speed;
        if (cloud.x - cloud.r * 2 > width) {
          cloud.x = -cloud.r * 2;
        }
        drawCottonCandyCloud(cloud.x, cloud.y, cloud.r);
      });

      // 2. Beautiful Chocolate Waterfall flow
      const waterfallWidth = Math.min(220, width * 0.25);
      const waterfallX = width / 2 - waterfallWidth / 2;

      ctx.save();
      // Flow animation
      flowOffset += 0.2;

      // Draw the main waterfall body
      const chocolateGrad = ctx.createLinearGradient(waterfallX, 0, waterfallX + waterfallWidth, 0);
      chocolateGrad.addColorStop(0, '#3C281E');
      chocolateGrad.addColorStop(0.3, '#4E3629');
      chocolateGrad.addColorStop(0.5, '#6D4C3C');
      chocolateGrad.addColorStop(0.8, '#4E3629');
      chocolateGrad.addColorStop(1, '#3C281E');

      ctx.fillStyle = chocolateGrad;

      // Create a smooth wavy flow path using Bezier curves
      ctx.beginPath();
      ctx.moveTo(waterfallX, 0);
      for (let y = 0; y <= height; y += 20) {
        // Wave shifts left and right
        const waveX = Math.sin((y / 60) + flowOffset) * 6;
        ctx.lineTo(waterfallX + waveX, y);
      }
      for (let y = height; y >= 0; y -= 20) {
        const waveX = Math.sin((y / 60) + flowOffset) * 6;
        ctx.lineTo(waterfallX + waterfallWidth + waveX, y);
      }
      ctx.closePath();
      ctx.fill();

      // Chocolate highlight drips running down the waterfall
      ctx.fillStyle = '#8C624E';
      for (let i = 0; i < 4; i++) {
        const dripX = waterfallX + (waterfallWidth * 0.2) + (i * waterfallWidth * 0.2);
        const waveOffset = i * 45;
        ctx.beginPath();
        for (let y = 0; y <= height; y += 30) {
          const waveX = Math.sin((y / 60) + flowOffset) * 6;
          const dripWidth = 6 + Math.sin((y / 30) + flowOffset + waveOffset) * 3;
          ctx.arc(dripX + waveX, y, dripWidth, 0, Math.PI * 2);
        }
        ctx.fill();
      }

      // Chocolate bubbles within the waterfall
      ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
      for (let y = 0; y <= height; y += 80) {
        const waveX = Math.sin((y / 60) + flowOffset) * 6;
        const bubbleX = waterfallX + (waterfallWidth / 2) + waveX + Math.sin((y / 20) + flowOffset) * (waterfallWidth * 0.35);
        ctx.beginPath();
        ctx.arc(bubbleX, (y + flowOffset * 40) % height, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 3. Splash physics at base
      if (Math.random() < 0.6) {
        for (let i = 0; i < 2; i++) {
          const spawnX = waterfallX + Math.random() * waterfallWidth + Math.sin((height / 60) + flowOffset) * 6;
          splashes.push(new ChocolateSplash(spawnX, height - 10));
        }
      }

      // Update & Draw Splashes
      for (let i = splashes.length - 1; i >= 0; i--) {
        splashes[i].update();
        if (splashes[i].size <= 0.1 || splashes[i].y > height) {
          splashes.splice(i, 1);
        } else {
          splashes[i].draw(ctx);
        }
      }

      // 4. Update & Draw Mouse Sprinkles
      for (let i = sprinkles.length - 1; i >= 0; i--) {
        sprinkles[i].update();
        if (sprinkles[i].opacity <= 0 || sprinkles[i].y > height) {
          sprinkles.splice(i, 1);
        } else {
          sprinkles[i].draw(ctx);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <section className="relative h-screen min-h-[700px] overflow-hidden flex items-center justify-center">
      {/* HTML5 Interactive Waterfall Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full z-0 pointer-events-none" />

      {/* Sweet ambient color overlays */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-[#FFFDF9] z-10 pointer-events-none" />

      {/* Content Card with Glassmorphism */}
      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center flex flex-col items-center justify-center">
        {/* Adorable Bobbing Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2, duration: 0.8, type: 'spring' }}
          className="mb-6"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/60 border border-white/40 shadow-sm backdrop-blur-md text-xs font-black text-chocolate tracking-wider uppercase">
            <Sparkles size={13} className="text-strawberry animate-bounce" />
            <span>Childhood Dreamland</span>
            <span className="text-sm">✨</span>
          </div>
        </motion.div>

        {/* Big Bold Kawaii Title */}
        <motion.h1
          className="text-5xl sm:text-7xl md:text-8xl font-black font-[var(--font-playfair)] tracking-tight leading-[1] text-chocolate max-w-3xl drop-shadow-sm"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.8, type: 'spring', stiffness: 100 }}
        >
          Step into the
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-strawberry via-[#D6C7FF] to-caramel drop-shadow-sm">
            Sweetest Dream
          </span>
        </motion.h1>

        {/* Cozy Description */}
        <motion.p
          className="mt-6 text-base sm:text-xl text-chocolate/70 font-semibold max-w-xl leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8, duration: 0.8 }}
        >
          Welcome to a literal town of sweets! Wave hello to our Kawaii friends, 
          gently sail down the <span className="text-strawberry font-bold underline">chocolate waterfall</span>, 
          and bite into magic.
        </motion.p>

        {/* Bouncy CTA Buttons */}
        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center gap-4 z-30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1, duration: 0.6 }}
        >
          <Link href="/shop">
            <motion.button
              className="px-8 py-4.5 rounded-2xl bg-gradient-to-r from-strawberry to-caramel text-white font-extrabold text-sm tracking-widest uppercase shadow-lg shadow-strawberry/20 border border-white/20 relative overflow-hidden group"
              whileHover={{ scale: 1.1, y: -4, rotate: [0, 2, -2, 0] }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10 flex items-center gap-2">
                <Sparkles size={16} />
                Explore the Magic
              </span>
            </motion.button>
          </Link>

          <Link href="/about">
            <motion.button
              className="px-8 py-4.5 rounded-2xl bg-white/60 border border-white/40 text-chocolate font-extrabold text-sm tracking-widest uppercase shadow-sm hover:bg-white/90 backdrop-blur-md transition-all"
              whileHover={{ scale: 1.1, y: -4 }}
              whileTap={{ scale: 0.95 }}
            >
              Our Fairy Tale 📖
            </motion.button>
          </Link>
        </motion.div>

        {/* Bouncy Bottom Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 cursor-pointer z-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 8, 0] }}
          transition={{
            opacity: { delay: 2.5, duration: 0.5 },
            y: { delay: 2.5, duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
          }}
        >
          <span className="text-[9px] text-chocolate/40 uppercase tracking-[0.25em] font-black">Scroll Down</span>
          <ChevronDown size={14} className="text-chocolate/40" />
        </motion.div>
      </div>

      {/* Floating Sparkle Emojis around the page */}
      {['🍭', '🧁', '🍪', '🍨', '🌟'].map((emoji, i) => (
        <motion.div
          key={i}
          className="absolute text-4xl pointer-events-none z-10 select-none hidden md:block"
          style={{
            left: i % 2 === 0 ? `${8 + i * 12}%` : undefined,
            right: i % 2 === 1 ? `${8 + i * 10}%` : undefined,
            top: `${18 + i * 16}%`,
          }}
          animate={{
            y: [0, -15, 0],
            rotate: [0, 15, -15, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4 + i,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.4,
          }}
        >
          {emoji}
        </motion.div>
      ))}
    </section>
  );
}
