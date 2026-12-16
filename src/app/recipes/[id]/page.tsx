import getSingleRecipe from '@/services/api/getSingleRecipe';
import FavoriteButton from '@/components/favorites/FavoriteButton';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const recipe = await getSingleRecipe(id);

  if (!recipe) {
    return {
      title: 'Recipe Not Found',
      description: 'The requested recipe could not be found.',
    };
  }

  return {
    title: `${recipe.title} | FlavorCraft Labs`,
    description: recipe.description,
    alternates: {
      canonical: `/recipes/${id}`,
    },
    openGraph: {
      title: recipe.title,
      description: recipe.description,
      url: `/recipes/${id}`,
      siteName: 'FlavorCraft Labs',
      type: 'article',
      images: recipe.image?.url
        ? [
            {
              url: recipe.image.url,
              alt: recipe.image.alt || recipe.title,
              width: 1200,
              height: 630,
            },
          ]
        : [],
    },
  };
}

interface RecipePageProps {
  params: Promise<{ id: string }>;
}

export default async function SingleRecipePage({ params }: RecipePageProps) {
  const { id } = await params;
  console.log('id: ', id);
  const recipe = await getSingleRecipe(id);
  console.log('recipe: ', recipe);
  if (!recipe) notFound();

  return (
    <article>
      <div className="relative">
        {recipe.image?.url ? (
          <img src={recipe.image.url} alt={recipe.image.alt || recipe.title} />
        ) : (
          <div className="h-48 w-full bg-gray-100"></div>
        )}
        <FavoriteButton
          className="absolute top-3 right-3"
          recipeId={recipe.id}
          recipeTitle={recipe.title}
        />
      </div>
      <div>
        <h2 className="text-2xl font-bold">{recipe.title}</h2>
        <section>
          <p>Prep time: {recipe.prepTime} minutes</p>
          <p>Cook time: {recipe.cookTime} minutes</p>
          <p>Difficulty: {recipe.difficulty}</p>
        </section>
        <section>
          <h3 className="font-bold">Ingredients</h3>
          <ul>
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient.name}>
                {ingredient.quantity} {ingredient.unit} {ingredient.name}
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h3 className="font-bold">Instructions</h3>
          <ol className="list-decimal pl-5">
            {recipe.instructions.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </section>
        <section>
          <ul className="flex flex-wrap gap-2">
            {recipe.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full bg-gray-100 px-3 py-1 text-sm"
              >
                {tag}
              </li>
            ))}
          </ul>
        </section>
      </div>
    </article>
  );
}
