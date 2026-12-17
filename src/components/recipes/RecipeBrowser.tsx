'use client';

import { useState } from 'react';
import type { RecipeBrowserRecipe } from '@/types/recipe';
import { filterRecipes } from '@/utils/recipes/filterRecipes';
import RecipeFeed from './RecipeFeed';
import { track } from '@plausible-analytics/tracker';

export default function RecipeBrowser({
  recipes,
}: {
  recipes: RecipeBrowserRecipe[];
}) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [ingredient, setIngredient] = useState('');
  const [dietaryTag, setDietaryTag] = useState('');

  const categoriesByValue = new Map<string, string>();

  for (const recipe of recipes) {
    const label = recipe.category.trim();
    const value = label.toLowerCase();

    if (value && !categoriesByValue.has(value)) {
      categoriesByValue.set(value, label);
    }
  }

  const categories = [...categoriesByValue].sort(([, first], [, second]) =>
    first.localeCompare(second),
  );

  const filtered = filterRecipes(recipes, {
    query,
    category,
    ingredient,
    dietaryTag,
  });

  return (
    <section aria-label="Recipe search" className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <label className="grid gap-1">
          Search by title
          <input
            type="search"
            className="bg-surface rounded border px-2 py-1"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);

              if (!query && event.target.value.trim()) {
                track('Recipe Search Started', {
                  props: {
                    query: event.target.value,
                  },
                });
              }
            }}
          />
        </label>

        <label className="grid gap-1">
          Category
          <select
            className="bg-surface text-foreground rounded border px-2 py-1 scheme-dark"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="">All categories</option>
            {categories.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-1">
          Ingredient
          <input
            className="bg-surface rounded border px-2 py-1"
            value={ingredient}
            onChange={(event) => setIngredient(event.target.value)}
          />
        </label>

        <label className="grid gap-1">
          Dietary tag
          <input
            className="bg-surface rounded border px-2 py-1"
            placeholder="Vegetarian"
            value={dietaryTag}
            onChange={(event) => setDietaryTag(event.target.value)}
          />
        </label>
      </div>

      <p role="status" className="sr-only">
        {filtered.length} recipes found.
      </p>

      {recipes.length > 0 && filtered.length === 0 ? (
        <p>No recipes match the current filters.</p>
      ) : (
        <RecipeFeed recipes={filtered} />
      )}
    </section>
  );
}
