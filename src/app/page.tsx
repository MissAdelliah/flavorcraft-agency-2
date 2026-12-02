import RecipeFeed from '@/components/recipes/RecipeFeed';
import getAllRecipes from '@/services/api/getAllRecipes';

export default async function Home() {
  try {
    const recipes = await getAllRecipes();

    return (
      <div className="mx-auto max-w-6xl px-6 py-8">
        <h1>FlavorCraft Labs</h1>
        <RecipeFeed recipes={recipes} />
      </div>
    );
  } catch {
    return <p>Could not load recipes.</p>;
  }
}
