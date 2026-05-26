'use client';

import { useEffect, useRef, useCallback } from 'react';

const SPARKLE_COLORS = ['#FF4F87', '#A855F7', '#E6A15A', '#FFD700'];
const THROTTLE_MS = 50;

export default function CursorSparkle() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lastSpawnRef = useRef(0);

  const spawnSparkle = useCallback((x: number, y: number) => {
    const container = containerRef.current;
    if (!container) return;

    const dot = document.createElement('span');
    const size = 4 + Math.random() * 4; // 4-8px
    const color = SPARKLE_COLORS[Math.floor(Math.random() * SPARKLE_COLORS.length)];
    const drift = (Math.random() - 0.5) * 20; // slight horizontal drift

    dot.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      width: ${size}px;
      height: ${size}px;
      border-radius: 50%;
      background: ${color};
      pointer-events: none;
      animation: cursorSparkle 1s ease-out forwards;
      --drift: ${drift}px;
      box-shadow: 0 0 ${size}px ${color};
    `;

    container.appendChild(dot);

    // Remove DOM node after animation completes
    setTimeout(() => {
      dot.remove();
    }, 1000);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const now = Date.now();
      if (now - lastSpawnRef.current < THROTTLE_MS) return;
      lastSpawnRef.current = now;
      spawnSparkle(e.clientX, e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [spawnSparkle]);

  return (
    <>
      <style>{`
        @keyframes cursorSparkle {
          0% {
            opacity: 1;
            transform: translate(-50%, -50%) translate(0, 0) scale(1);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -50%) translate(var(--drift), -30px) scale(0);
          }
        }
      `}</style>
      <div
        ref={containerRef}
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 50,
          pointerEvents: 'none',
          overflow: 'hidden',
        }}
      />
    </>
  );
}
