import RecipeCard from './RecipeCard';
import type { RecipeBrowserRecipe } from '@/types/recipe';

type RecipeFeedProps = {
  recipes: RecipeBrowserRecipe[];
};

export default function RecipeFeed({ recipes }: RecipeFeedProps) {
  if (recipes.length === 0) {
    return <p>No recipes found.</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-x-6 md:gap-y-10 lg:grid-cols-3">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
}
