import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'My Favorites | FlavorCraft Labs',
  description:
    'Rediscover your favorite recipes at FlavorCraft Labs. Browse through your saved recipes and get inspired.',
  alternates: {
    canonical: '/favorites',
  },
  openGraph: {
    title: 'My Favorites | FlavorCraft Labs',
    description:
      'Rediscover your favorite recipes at FlavorCraft Labs. Browse through your saved recipes and get inspired.',
    url: '/favorites',
    siteName: 'FlavorCraft Labs',
    type: 'website',
    images: ['/logo.png'],
  },
};

export default async function MyFavorites() {
  return <h1>My favorite recipes</h1>;
}
