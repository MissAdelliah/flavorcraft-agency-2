import { filterRecipesByCategory } from './filterRecipesByCategory';
import { filterRecipesByDietaryTag } from './filterRecipesByDietaryTag';
import { filterRecipesByIngredient } from './filterRecipesByIngredient';
import { searchRecipesByTitle } from './searchRecipesByTitle';

type RecipeFilters = {
  query?: string;
  category?: string;
  ingredient?: string;
  dietaryTag?: string;
};

export function filterRecipes<
  T extends {
    title: string;
    category: string;
    ingredients: { name: string }[];
    tags: string[];
  },
>(
  recipes: T[],
  { query = '', category, ingredient, dietaryTag }: RecipeFilters = {},
): T[] {
  const titleMatches = searchRecipesByTitle(recipes, query);
  const categoryMatches = filterRecipesByCategory(titleMatches, category);
  const ingredientMatches = filterRecipesByIngredient(
    categoryMatches,
    ingredient,
  );

  return filterRecipesByDietaryTag(ingredientMatches, dietaryTag);
}
