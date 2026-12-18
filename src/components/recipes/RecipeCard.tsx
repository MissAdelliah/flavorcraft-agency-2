'use client';
import type { RecipeBrowserRecipe } from '@/types/recipe';
import FavoriteButton from '../favorites/FavoriteButton';
import Link from 'next/link';
import Image from 'next/image';
import { track } from '@plausible-analytics/tracker';

const difficultyColors: Record<string, string> = {
  easy: 'text-easy-mobile md:bg-easy md:text-foreground',
  medium: 'text-medium-mobile md:bg-medium md:text-foreground',
  hard: 'text-hard-mobile md:bg-hard md:text-foreground',
};

const categoryColors: Record<string, string> = {
  breakfast: 'bg-tag-breakfast',
  lunch: 'bg-tag-lunch',
  dinner: 'bg-tag-dinner',
  dessert: 'bg-tag-dessert',
  drink: 'bg-tag-drink',
  italian: 'bg-tag-italian',
  snack: 'bg-tag-snack',
};

export default function RecipeCard({
  recipe,
}: {
  recipe: RecipeBrowserRecipe;
}) {
  const totalTime = recipe.prepTime + recipe.cookTime;
  const difficultyClass =
    difficultyColors[recipe.difficulty?.toLowerCase() ?? ''];

  const categoryClass =
    categoryColors[recipe.category?.toLowerCase() ?? ''] ?? 'bg-tag-default';

  return (
    <article className="group border-border bg-surface md:bg-surface-dark relative h-full overflow-hidden rounded-xl border md:border-0">
      <Link
        href={`/recipes/${recipe.id}`}
        className="focus-visible:outline-heading flex items-center gap-5 p-3 focus-visible:outline-2 focus-visible:-outline-offset-2 md:h-full md:flex-col md:items-stretch md:gap-0 md:p-0"
        onClick={() => {
          track('Recipe Viewed', {
            props: {
              recipe: recipe.title,
            },
          });
        }}
      >
        <div className="bg-muted relative h-24 w-28 shrink-0 overflow-hidden rounded-lg md:h-48 md:w-full md:rounded-none">
          {recipe.image?.url && (
            <Image
              src={recipe.image.url}
              alt={recipe.image.alt}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 112px"
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
          )}
        </div>

        <div className="flex-1 md:flex md:flex-col md:p-4">
          <h2 className="text-heading mt-1 text-lg leading-tight font-medium">
            {recipe.title}
          </h2>
          <p className="text-muted mt-1 hidden text-sm md:line-clamp-2">
            {recipe.description}
          </p>

          <ul className="text-muted mt-3 flex flex-wrap items-center gap-x-1.5 gap-y-1 text-sm md:mt-auto md:justify-between md:pt-3">
            <li className="flex items-center gap-1">
              <svg
                className="hidden h-4 w-4 md:block"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              {totalTime} min
            </li>
            <li className="md:hidden" aria-hidden="true">
              ·
            </li>
            <li className="flex items-center gap-1">
              <svg
                className="hidden h-4 w-4 md:block"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
              {recipe.servings} servings
            </li>
            <li
              className={`w-full font-medium md:w-auto md:rounded-full md:px-3 md:py-0.5 md:text-xs ${difficultyClass}`}
            >
              {recipe.difficulty}
            </li>
          </ul>
          {recipe.owner?.name && (
            <p className="text-muted mt-2 hidden text-xs md:block">
              by {recipe.owner.name}
            </p>
          )}
        </div>
        <svg
          className="text-muted h-5 w-5 shrink-0 md:hidden"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </Link>
      <span
        className={`text-foreground-dark absolute top-3 left-3 hidden rounded-full px-3 py-0.5 text-xs font-medium lowercase md:block ${categoryClass}`}
      >
        {recipe.category}
      </span>
      <div className="absolute top-3 right-3 hidden md:block">
        <FavoriteButton recipeId={recipe.id} recipeTitle={recipe.title} />
      </div>
    </article>
  );
}
