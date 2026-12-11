'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const isAllRecipes = pathname === '/recipes';

  return (
    <header>
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="text-xl font-semibold">
          FlavorCraft
        </Link>

        <nav aria-label="Main navigation">
          <ul className="flex flex-wrap gap-4">
            <li>
              <Link
                href="/"
                aria-current={isHome ? 'page' : undefined}
                className="relative"
              >
                Home
                {isHome && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-current"
                  />
                )}
              </Link>
            </li>
            <li>
              <Link
                href="/recipes"
                aria-current={isAllRecipes ? 'page' : undefined}
                className="relative"
              >
                All Recipes
                {isAllRecipes && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-current"
                  />
                )}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}