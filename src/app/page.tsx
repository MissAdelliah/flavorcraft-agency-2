import RecipeBrowser from '@/components/recipes/RecipeBrowser';
import getAllRecipes from '@/services/api/getAllRecipes';
import type { Recipe } from '@/types/recipe';

export default async function Home() {
  let recipes: Recipe[];

  try {
    recipes = await getAllRecipes();
  } catch {
    return <p>Could not load recipes.</p>;
  }

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <h1>FlavorCraft Labs</h1>
      <RecipeBrowser recipes={recipes} />
  const recipes = await getAllRecipes();

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <h1>FlavorCraft Labs</h1>
      <RecipeFeed recipes={recipes} />
    </div>
  );
}
