import RecipeCard from './RecipeCard';
import type { Recipe } from '@/types/recipe';

type RecipeFeedProps = {
  recipes: Recipe[];
};

export default function RecipeFeed({ recipes }: RecipeFeedProps) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
}
