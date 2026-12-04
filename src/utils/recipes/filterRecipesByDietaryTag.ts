export function filterRecipesByDietaryTag<T extends { tags: string[] }>(
  recipes: T[],
  tag = '',
): T[] {
  const normalizedTag = tag.trim().toLowerCase();

  if (normalizedTag === '') {
    return recipes;
  }

  return recipes.filter((recipe) =>
    recipe.tags.some(
      (recipeTag) => recipeTag.trim().toLowerCase() === normalizedTag,
    ),
  );
}
