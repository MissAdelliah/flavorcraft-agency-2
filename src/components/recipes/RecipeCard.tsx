import type { RecipeBrowserRecipe } from '@/types/recipe';
import FavoriteButton from '../favorites/FavoriteButton';
import Link from 'next/link';

export default function RecipeCard({
  recipe,
}: {
  recipe: RecipeBrowserRecipe;
}) {
  const totalTime = recipe.prepTime + recipe.cookTime;

  return (
    <article className="relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <Link href={`/recipes/${recipe.id}`} className="block">
        <div>
          {recipe.image?.url ? (
            <img
              src={recipe.image.url}
              alt={recipe.image.alt}
              className="h-48 w-full object-cover"
            />
          ) : (
            <div className="h-48 w-full bg-gray-100"></div>
          )}
        </div>

        <div className="p-4">
          <p className="text-xs font-medium tracking-wide text-gray-500 uppercase">
            {recipe.category}
          </p>
          <h2 className="mt-1 text-lg font-semibold">{recipe.title}</h2>
          <p className="mt-1 line-clamp-2 text-sm text-gray-600">
            {recipe.description}
          </p>

          <ul className="mt-3 flex flex-wrap gap-2 text-xs">
            <li className="rounded-full bg-gray-100 px-3 py-1">
              Total time: {totalTime} min
            </li>
            <li className="rounded-full bg-gray-100 px-3 py-1">
              Servings: {recipe.servings}
            </li>
            <li className="rounded-full bg-gray-100 px-3 py-1">
              {recipe.difficulty}
            </li>
          </ul>
        </div>
      </Link>
      <FavoriteButton className="absolute top-3 right-3" />
    </article>
  );
}
