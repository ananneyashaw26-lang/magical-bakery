import HeroSection from '@/sections/HeroSection';
import FeaturedSection from '@/sections/FeaturedSection';
import CategoriesSection from '@/sections/CategoriesSection';
import IceCreamSection from '@/sections/IceCreamSection';
import BestSellersSection from '@/sections/BestSellersSection';
import TrendingCookiesSection from '@/sections/TrendingCookiesSection';
import DessertBuilderSection from '@/sections/DessertBuilderSection';
import ReviewsSection from '@/sections/ReviewsSection';
import NewsletterSection from '@/sections/NewsletterSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturedSection />
      <CategoriesSection />
      <IceCreamSection />
      <BestSellersSection />
      <TrendingCookiesSection />
      <DessertBuilderSection />
      <ReviewsSection />
      <NewsletterSection />
    </>
  );
}
