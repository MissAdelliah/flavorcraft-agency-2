import FavoritesList from '@/components/favorites/FavoritesList';
import getAllRecipes from '@/services/api/getAllRecipes';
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
  robots: { index: false, follow: true },
};

export default async function MyFavorites() {
  const recipes = await getAllRecipes();

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="mb-3 text-3xl font-bold">My favorite recipes</h1>
      <FavoritesList allRecipes={recipes} />
    </div>
  );
}
