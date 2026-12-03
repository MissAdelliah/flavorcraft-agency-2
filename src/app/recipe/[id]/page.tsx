import getSingleRecipe from '@/services/api/getSingleRecipe';
import { notFound } from 'next/navigation';

interface RecipePageProps {
  params: Promise<{ id: string }>;
}

export default async function SingleRecipePage({ params }: RecipePageProps) {
  const { id } = await params;
  const recipe = await getSingleRecipe(id);
  if (!recipe) notFound();

  return <h1>Single Recipe</h1>;
}
