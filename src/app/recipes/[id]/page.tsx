import getSingleRecipe from '@/services/api/getSingleRecipe';
import getAllRecipeIds from '@/services/api/getAllRecipeIds';
import FavoriteButton from '@/components/favorites/FavoriteButton';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';

export async function generateStaticParams() {
  const ids = await getAllRecipeIds();
  return ids.map((id) => ({ id }));
}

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

const toDuration = (minutes: number) => `PT${minutes}M`;

const difficultyColors: Record<string, string> = {
  easy: 'bg-easy',
  medium: 'bg-medium',
  hard: 'bg-hard',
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

interface RecipePageProps {
  params: Promise<{ id: string }>;
}

export default async function SingleRecipePage({ params }: RecipePageProps) {
  const { id } = await params;
  const recipe = await getSingleRecipe(id);
  if (!recipe) notFound();

  const comments = [...(recipe.comments ?? [])].sort((a, b) =>
    b.created.localeCompare(a.created),
  );

  const stats = [
    {
      label: 'Prep Time',
      value: `${recipe.prepTime} min`,
      icon: 'M4 8h16v12H4zM4 12h16M9 4v2M15 4v2',
    },
    {
      label: 'Cook Time',
      value: `${recipe.cookTime} min`,
      icon: 'M5 11h14v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2zM3 11h18M9 4v3M15 4v3',
    },
    {
      label: 'Total Time',
      value: `${recipe.prepTime + recipe.cookTime} min`,
      icon: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2',
    },
    {
      label: 'Servings',
      value: recipe.servings,
      icon: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 4a4 4 0 0 1 0 7M18 14a7 7 0 0 1 4 7',
    },
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: recipe.title,
    description: recipe.description,
    recipeCategory: recipe.category,
    prepTime: toDuration(recipe.prepTime),
    cookTime: toDuration(recipe.cookTime),
    totalTime: toDuration(recipe.prepTime + recipe.cookTime),
    recipeYield: `${recipe.servings} servings`,
    keywords: recipe.tags.join(', '),
    recipeIngredient: recipe.ingredients.map(
      (ingredient) =>
        `${ingredient.quantity} ${ingredient.unit} ${ingredient.name}`,
    ),
    recipeInstructions: recipe.instructions.map((text) => ({
      '@type': 'HowToStep',
      text,
    })),
    image: recipe.image?.url ? [recipe.image.url] : undefined,
    author: { '@type': 'Person', name: recipe.owner.name },
    datePublished: recipe.created,
    dateModified: recipe.updated,
  };

  return (
    <article className="bg-background text-foreground py-6 md:py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <h1 className="text-heading text-3xl font-bold md:text-4xl">
          {recipe.title}
        </h1>
      </div>

      <div className="relative mt-4">
        {recipe.image?.url ? (
          <img
            src={recipe.image.url}
            alt={recipe.image.alt || recipe.title}
            className="aspect-4/3 w-full object-cover md:aspect-21/9 md:max-h-125"
          />
        ) : (
          <div className="bg-muted aspect-4/3 w-full md:aspect-21/9"></div>
        )}
      </div>
      <div className="mx-auto max-w-5xl px-4 md:px-8">
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <FavoriteButton recipeId={recipe.id} recipeTitle={recipe.title} />
          <span
            className={`text-foreground rounded-full px-5 py-1 text-sm font-medium lowercase ${difficultyColors[recipe.difficulty.toLowerCase()] ?? 'bg-surface'}`}
          >
            {recipe.difficulty}
          </span>
          <span
            className={`text-foreground-dark rounded-full px-5 py-1 text-sm font-medium lowercase ${categoryColors[recipe.category.toLowerCase()] ?? 'bg-tag-default'}`}
          >
            {recipe.category}
          </span>
        </div>

        <dl className="border-border bg-surface md:bg-surface-dark mt-6 grid grid-cols-2 rounded-xl border text-center md:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="border-border flex flex-col items-center gap-1 px-2 py-4 even:border-l nth-[n+3]:border-t md:border-l md:first:border-l-0 md:nth-[n+3]:border-t-0"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-muted h-7 w-7"
                aria-hidden="true"
              >
                <path d={stat.icon} />
              </svg>
              <dt className="text-sm font-medium">{stat.label}</dt>
              <dd className="text-muted text-sm">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <section className="mt-8">
          <h2 className="text-heading text-xl font-bold">Ingredients</h2>
          <ul className="mt-3 grid grid-cols-1 gap-x-8 gap-y-2 md:grid-cols-2">
            {recipe.ingredients.map((ingredient) => (
              <li key={ingredient.name} className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="bg-primary h-2 w-2 shrink-0 rounded-full"
                />
                {ingredient.quantity} {ingredient.unit} {ingredient.name}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8">
          <h2 className="text-heading text-xl font-bold">Instructions</h2>
          <ol className="mt-3">
            {recipe.instructions.map((step, index) => (
              <li
                key={index}
                className="group relative flex gap-4 pb-5 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="bg-primary absolute top-8 bottom-0 left-4 w-px group-last:hidden"
                />
                <span
                  aria-hidden="true"
                  className="bg-primary text-foreground-dark flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold"
                >
                  {index + 1}
                </span>
                <p className="pt-1">{step}</p>
              </li>
            ))}
          </ol>
        </section>
        <section className="mt-10">
          <h2 className="text-heading text-xl font-bold">
            Reviews ({comments.length})
          </h2>

          <div className="border-border bg-surface md:bg-surface-dark mt-4 flex gap-4 rounded-xl border p-4 md:p-6">
            <div
              aria-hidden="true"
              className="bg-muted text-about hidden h-14 w-14 shrink-0 items-center justify-center rounded-full md:flex"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
                <circle cx="12" cy="8" r="4" />
                <path d="M4 21a8 8 0 0 1 16 0Z" />
              </svg>
            </div>

            <div className="flex flex-1 flex-col">
              <label
                htmlFor="review"
                className="text-heading font-medium md:mt-4"
              >
                Your Review:
              </label>
              <textarea
                id="review"
                rows={4}
                placeholder="Share your love! Tell us what you thought about the recipe in a quick review."
                className="border-muted/50 text-foreground mt-3 w-full resize-none rounded-md border bg-transparent p-3 text-sm"
              />
              <button
                type="button"
                className="bg-primary text-foreground-dark mt-3 w-full rounded-full px-6 py-2 font-medium md:w-auto md:self-end"
              >
                Post Review
              </button>
            </div>
          </div>

          {comments.length === 0 ? (
            <p className="text-muted mt-3">No reviews yet.</p>
          ) : (
            <ul className="mt-3">
              {comments.map((comment) => (
                <li
                  key={comment.id}
                  className="border-border flex gap-4 border-t py-5"
                >
                  <div
                    aria-hidden="true"
                    className="bg-muted text-about flex h-10 w-10 shrink-0 items-center justify-center rounded-full md:h-14 md:w-14"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      className="h-6 w-6"
                    >
                      <circle cx="12" cy="8" r="4" />
                      <path d="M4 21a8 8 0 0 1 16 0Z" />
                    </svg>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-heading font-medium">
                      {comment.author.name}
                    </p>
                    <time
                      dateTime={comment.created}
                      className="text-about text-xs"
                    >
                      {new Date(comment.created).toLocaleDateString('en-GB', {
                        timeZone: 'Europe/Oslo',
                      })}
                    </time>
                    <p className="text-muted mt-2 text-sm wrap-break-word">
                      {comment.text}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </article>
  );
}
