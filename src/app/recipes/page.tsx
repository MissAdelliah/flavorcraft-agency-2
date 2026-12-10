import RecipeBrowser from '@/components/recipes/RecipeBrowser';
import getAllRecipes from '@/services/api/getAllRecipes';
import type { Recipe, RecipeBrowserRecipe } from '@/types/recipe';

export default async function Home() {
  let recipes: Recipe[];

  try {
    recipes = await getAllRecipes();
  } catch {
    return <p>Could not load recipes.</p>;
  }

  const recipeBrowserRecipes: RecipeBrowserRecipe[] = recipes.map(
    ({
      id,
      title,
      description,
      prepTime,
      cookTime,
      servings,
      difficulty,
      category,
      ingredients,
      tags,
      image,
      owner,
    }) => ({
      id,
      title,
      description,
      prepTime,
      cookTime,
      servings,
      difficulty,
      category,
      ingredients: ingredients.map(({ name }) => ({ name })),
      tags,
      image: image ? { url: image.url, alt: image.alt } : null,
      owner: owner ? { name: owner.name } : null,
    }),
  );

  return (
    <div className="mx-auto max-w-7xl px-6 py-8">
      <h1>FlavorCraft Labs</h1>
      <RecipeBrowser recipes={recipeBrowserRecipes} />
    </div>
  );
}
