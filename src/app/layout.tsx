import type { Metadata } from 'next';
import { Outfit, Playfair_Display } from 'next/font/google';
import './globals.css';
import ClientLayout from '@/components/ClientLayout';

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700', '800', '900'],
});

const playfair = Playfair_Display({
  variable: '--font-playfair',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
});

export const metadata: Metadata = {
  title: 'Magical Bakery — A Cinematic Dessert Kingdom',
  description:
    'Step into a futuristic dessert universe where every bite is a journey through chocolate kingdoms, candy wonderlands, and magical flavors. Shop premium artisan desserts.',
  keywords: [
    'magical bakery',
    'luxury desserts',
    'artisan cakes',
    'premium ice cream',
    'chocolate village',
    'fantasy bakery',
    'custom desserts',
  ],
  openGraph: {
    title: 'Magical Bakery — A Cinematic Dessert Kingdom',
    description: 'Explore a magical world of premium desserts and sweet fantasies.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${playfair.variable}`}>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#FFF0F3" />
      </head>
      <body className="min-h-screen bg-cream text-chocolate antialiased font-[var(--font-outfit)]">
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
