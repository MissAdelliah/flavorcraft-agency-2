import RecipeBrowser from '@/components/recipes/RecipeBrowser';
import getAllRecipes from '@/services/api/getAllRecipes';
import type { Recipe, RecipeBrowserRecipe } from '@/types/recipe';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'All Recipes | FlavorCraft Labs',
  description:
    'Discover all recipes at FlavorCraft Labs. Browse through a variety of delicious recipes and get inspired.',
  alternates: {
    canonical: '/recipes',
  },
  openGraph: {
    title: 'All Recipes | FlavorCraft Labs',
    description:
      'Discover all recipes at FlavorCraft Labs. Browse through a variety of delicious recipes and get inspired.',
    url: '/recipes',
    siteName: 'FlavorCraft Labs',
    type: 'website',
    images: ['/logo.png'],
  },
};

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
      <header className="mb-8 text-center md:mb-12">
        <h1 className="text-heading text-3xl font-bold md:text-4xl">
          Discover Delicious <span className="text-primary">Recipes</span>
        </h1>
        <p className="text-muted mt-3 text-sm md:text-base">
          Find, filter and save recipes for every occasion.
        </p>
      </header>
      <RecipeBrowser recipes={recipeBrowserRecipes} />
    </div>
  );
}
