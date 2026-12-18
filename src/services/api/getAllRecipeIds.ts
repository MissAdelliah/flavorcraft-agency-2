import { RECIPES_URL } from './config';

export default async function getAllRecipeIds() {
  const ids: string[] = [];
  let page = 1;
  let isLastPage = false;

  while (!isLastPage) {
    const response = await fetch(`${RECIPES_URL}?limit=100&page=${page}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch recipes: ${response.statusText}`);
    }

    const result: {
      data: { id: string }[];
      meta: { isLastPage: boolean };
    } = await response.json();

    result.data.forEach((recipe) => ids.push(recipe.id));
    isLastPage = result.meta.isLastPage;
    page += 1;
  }

  return ids;
}
