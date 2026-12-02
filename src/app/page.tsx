import RecipeFeed from '@/components/recipes/RecipeFeed';
import getAllRecipes from '@/services/api/getAllRecipes';

export default async function Home() {
  const recipes = await getAllRecipes();

  return (
    <div className="mx-auto max-w-6xl px-6 py-8">
      <h1>FlavorCraft Labs</h1>
      <RecipeFeed recipes={recipes}></RecipeFeed>
    </div>
  );
}
