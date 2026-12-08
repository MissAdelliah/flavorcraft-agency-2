export function filterRecipesByCategory<T extends { category: string }>(
  recipes: T[],
  category = '',
): T[] {
  const normalizedCategory = category.trim().toLowerCase();

  if (normalizedCategory === '') {
    return recipes;
  }

  return recipes.filter(
    (recipe) => recipe.category.trim().toLowerCase() === normalizedCategory,
  );
}
