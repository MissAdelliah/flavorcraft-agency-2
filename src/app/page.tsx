import type { Metadata } from 'next';
import HeroSection from '@/components/home/HeroSection';
import ShareRecipe from '@/components/home/ShareRecipe';
import StoryOfFlavorcraft from '@/components/home/StoryOfFlavorcraft';
import FeaturedMeals from '@/components/home/FeaturedMeals';

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'FlavorCraft Labs',
    description: 'Smart recipe discovery',
    url: '/',
    siteName: 'FlavorCraft Labs',
    type: 'website',
    images: ['/logo.png'],
  },
};

export default function HomePage() {
  return (
    <div className="flex flex-col">
      <HeroSection />

      <div className="md:order-3">
        <FeaturedMeals />
      </div>

      <div className="md:order-1">
        <StoryOfFlavorcraft />
      </div>

      <div className="md:order-2">
        <ShareRecipe />
      </div>
    </div>
  );
}
