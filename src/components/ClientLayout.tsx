'use client';

import { ReactNode } from 'react';
import Navbar from '@/components/Navbar';
import CartDrawer from '@/components/CartDrawer';
import Footer from '@/components/Footer';
import LoadingScreen from '@/components/LoadingScreen';
import CategoryTransition from '@/components/CategoryTransition';
import CursorSparkle from '@/components/CursorSparkle';
import ScrollAnimations from '@/components/ScrollAnimations';
import ScrollProgress from '@/components/ScrollProgress';
import SmoothScroll from '@/components/SmoothScroll';
import FloatingParticles from '@/components/FloatingParticles';

export default function ClientLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <LoadingScreen />
      <CategoryTransition />
      <SmoothScroll />
      <CursorSparkle />
      <ScrollAnimations />
      <ScrollProgress />
      <FloatingParticles />
      <Navbar />
      <CartDrawer />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
