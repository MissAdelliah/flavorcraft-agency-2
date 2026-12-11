import type { ApiResponseRecipes } from '@/types/recipe';
import { RECIPES_URL } from './config';

export default async function getAllRecipes() {
  const response = await fetch(`${RECIPES_URL}`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch recipes: ${response.statusText}`);
  }

  const result: ApiResponseRecipes = await response.json();
  return result.data;
}
