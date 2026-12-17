'use client';

import { useFavorites } from '@/context/FavoritesContext';
import RecipeCard from '@/components/recipes/RecipeCard';
import { Recipe } from '@/types/recipe';

export default function FavoritesList({
  allRecipes,
}: {
  allRecipes: Recipe[];
}) {
  const { favoriteIds, isReady } = useFavorites();

  if (!isReady) {
    return <p>Loading favorites...</p>;
  }
  if (favoriteIds.length === 0) {
    return <p>You have no favorite recipes yet.</p>;
  }
  const favoriteRecipes = allRecipes.filter((recipe) =>
    favoriteIds.includes(String(recipe.id)),
  );

  return (
    <div>
      <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {favoriteRecipes.map((recipe) => (
          <li key={recipe.id}>
            <RecipeCard recipe={recipe} />
          </li>
        ))}
      </ul>
    </div>
  );
}
