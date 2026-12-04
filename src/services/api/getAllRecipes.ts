import type { ApiResponseRecipes } from '@/types/recipe';
import { BASE_URL } from './config';

export default async function getAllRecipes() {
  const response = await fetch(`${BASE_URL}/recipes`, {
    next: { revalidate: 3600 },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch recipes: ${response.statusText}`);
  }

  const result: ApiResponseRecipes = await response.json();
  return result.data;
}
