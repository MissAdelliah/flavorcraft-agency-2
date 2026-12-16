import Link from 'next/link';
import type { Metadata } from 'next';
import HeroSection from '@/components/home/HeroSection';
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
    <div>
      <HeroSection />
      <FeaturedMeals />
      <StoryOfFlavorcraft />

      <section className="mt-3">
        <h2 className="font-bold">Want to post your own recipes?</h2>
        <p>Coming soon.</p>
      </section>

      <section className="mt-3">
        <h2 className="font-bold">What Our Clients Are Saying</h2>
        <p>Testimonials coming soon.</p>
      </section>
    </div>
  );
}
