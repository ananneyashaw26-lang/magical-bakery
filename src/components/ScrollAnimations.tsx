'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export default function ScrollAnimations() {
  useEffect(() => {
    // Give Framer Motion time to set up first
    const timer = setTimeout(() => {
      // Parallax effect for background decorative elements
      const decorElements = document.querySelectorAll('[class*="opacity-[0.0"]');
      decorElements.forEach((el) => {
        gsap.to(el, {
          yPercent: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        });
      });

      // Animate gradient borders on scroll
      const glassCards = document.querySelectorAll('.glass-card');
      glassCards.forEach((el) => {
        gsap.fromTo(
          el,
          { scale: 0.97, opacity: 0.7 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.6,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });

      // Stagger reveal for grid children
      const grids = document.querySelectorAll('.grid');
      grids.forEach((grid) => {
        const children = grid.children;
        if (children.length > 2) {
          gsap.fromTo(
            children,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.5,
              stagger: 0.08,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: grid,
                start: 'top 85%',
                once: true,
              },
            }
          );
        }
      });
    }, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return null;
}
