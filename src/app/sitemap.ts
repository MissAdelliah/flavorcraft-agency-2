import type { MetadataRoute } from 'next';
import getAllRecipes from '../services/api/getAllRecipes';

const BASE_URL = 'https://flavorcraft-agency-2.vercel.app';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  let recipes;

  try {
    recipes = await getAllRecipes();
  } catch (error) {
    console.error('Failed to generate sitemap:', error);
    throw error;
  }

  return [
    {
      url: BASE_URL,
      changeFrequency: 'yearly',
      priority: 1,
    },
    {
      url: `${BASE_URL}/recipes`,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    ...recipes.map((recipe) => ({
      url: `${BASE_URL}/recipes/${recipe.id}`,
      lastModified: recipe.updated ? new Date(recipe.updated) : undefined,
      priority: 0.8,
    })),
  ];
}
