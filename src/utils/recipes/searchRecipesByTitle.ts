export function searchRecipesByTitle<T extends { title: string }>(
  recipes: T[],
  query: string,
): T[] {
  const normalizedQuery = query.trim().toLowerCase();

  return recipes.filter((recipe) =>
    recipe.title.toLowerCase().includes(normalizedQuery),
  );
}
