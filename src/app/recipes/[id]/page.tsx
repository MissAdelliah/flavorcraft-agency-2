import getSingleRecipe from '@/services/api/getSingleRecipe';
import { notFound } from 'next/navigation';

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
      {recipe.image?.url ? (
        <img src={recipe.image.url} alt={recipe.image.alt || recipe.title} />
      ) : (
        <div className="h-48 w-full bg-gray-100"></div>
      )}
    </article>
  );
}
