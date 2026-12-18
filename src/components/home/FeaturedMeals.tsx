import Link from 'next/link';
import getAllRecipes from '@/services/api/getAllRecipes';
import RecipeCard from '../recipes/RecipeCard';

export default async function FeaturedMeals() {
  const data = await getAllRecipes();

  const featuredRecipes = [...data]
    .sort((a, b) => b._count.favorites - a._count.favorites)
    .slice(0, 6);

  return (
    <section className="bg-background md_py-24 px-4 py-10 md:bg-black">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-heading pb-2 text-3xl font-medium md:mt-30 md:text-center">
          <span className="md:text-primary">Featured</span> meals
        </h2>
        <p className="text-white md:text-center">
          Discover our most loved dishes that keep our customers coming back for
          more.{' '}
        </p>

        <ul className="mt-6 flex max-h-96 flex-col gap-3 overflow-y-auto pr-2 md:mt-27 md:mb-27 md:grid md:max-h-none md:grid-cols-2 md:gap-6 md:overflow-visible md:pr-0 lg:grid-cols-3">
          {featuredRecipes.map((recipe) => (
            <li key={recipe.id} className="shrink-0">
              <RecipeCard recipe={recipe} />
            </li>
          ))}
        </ul>

        <div className="mt-6 flex justify-center md:mb-30">
          <Link
            href="/recipes"
            className="rounded-full bg-orange-500 px-6 py-3 font-semibold text-black"
          >
            Explore recipes →
          </Link>
        </div>
      </div>
    </section>
  );
}
