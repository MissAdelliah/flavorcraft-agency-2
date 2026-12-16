'use client';

import { useFavorites } from '@/context/FavoritesContext';

type Props = {
  recipeId: string | number;
  recipeTitle: string;
  className?: string;
};

export default function FavoriteButton({
  recipeId,
  recipeTitle,
  className = '',
}: Props) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const saved = isFavorite(recipeId);
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(recipeId);
      }}
      aria-pressed={saved}
      aria-label={`Save ${recipeTitle} to favorites`}
      className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-gray-600 shadow-md ${className}`}
    >
      <svg
        viewBox="0 0 20 20"
        className={`h-5 w-5 ${saved ? 'fill-current' : 'fill-none'}`}
        stroke="currentColor"
        strokeWidth="1.66667"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M15.8332 11.6667C17.0748 10.45 18.3332 8.99167 18.3332 7.08333C18.3332 5.86776 17.8503 4.70197 16.9907 3.84243C16.1312 2.98289 14.9654 2.5 13.7498 2.5C12.2832 2.5 11.2498 2.91667 9.99984 4.16667C8.74984 2.91667 7.7165 2.5 6.24984 2.5C5.03426 2.5 3.86847 2.98289 3.00893 3.84243C2.14939 4.70197 1.6665 5.86776 1.6665 7.08333C1.6665 9 2.9165 10.4583 4.1665 11.6667L9.99984 17.5L15.8332 11.6667Z" />
      </svg>
    </button>
  );
}
