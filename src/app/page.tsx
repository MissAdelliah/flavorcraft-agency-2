import Link from 'next/link';
import type { Metadata } from 'next';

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
      <section>
        <h1 className="font-bold">The art of cooking</h1>
        <p>Find your next favorite dish.</p>
        <Link
          href="/recipes"
          className="rounded bg-orange-500 px-2 py-1 text-white hover:bg-orange-600"
        >
          Explore Recipes
        </Link>
      </section>

      <section className="mt-3">
        <h2 className="font-bold">Story of FlavorCraft</h2>
        <p>About section coming soon.</p>
      </section>

      <section className="mt-3">
        <h2 className="font-bold">Our Featured Meals</h2>
        <p>Featured meals coming soon.</p>
        <Link
          href="/recipes"
          className="rounded bg-orange-500 px-2 py-1 text-white hover:bg-orange-600"
        >
          See all
        </Link>
      </section>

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
