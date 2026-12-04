export function filterRecipesByIngredient<
  T extends { ingredients: { name: string }[] },
>(recipes: T[], ingredient = ''): T[] {
  const normalizedIngredient = ingredient.trim().toLowerCase();

  if (normalizedIngredient === '') {
    return recipes;
  }

  return recipes.filter((recipe) =>
    recipe.ingredients.some((item) =>
      item.name.toLowerCase().includes(normalizedIngredient),
    ),
  );
}
