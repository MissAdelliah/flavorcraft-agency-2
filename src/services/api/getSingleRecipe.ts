import type { ApiResponseSingleRecipe } from '@/types/recipe';
import { RECIPES_URL } from './config';

export default async function getSingleRecipe(id: string) {
  const response = await fetch(`${RECIPES_URL}/${id}`);

  if (response.status === 400 || response.status === 404) return null;

  if (!response.ok) {
    throw new Error(`Failed to fetch recipe: ${response.statusText}`);
  }

  const result: ApiResponseSingleRecipe = await response.json();
  return result.data;
}
