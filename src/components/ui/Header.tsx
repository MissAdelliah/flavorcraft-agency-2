'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';

type NavLink = { href: string; label: string };

// Add authentication links when their pages exist.
const guestLinks: NavLink[] = [];
const authenticatedLinks: NavLink[] = [];

export default function Header() {
  const pathname = usePathname();
  const { user, isLoading } = useAuth();
  const links: NavLink[] = [
    { href: '/', label: 'Home' },
    { href: '/recipes', label: 'All Recipes' },
    { href: '/favorites', label: 'Favorites' },
    ...(!isLoading ? (user ? authenticatedLinks : guestLinks) : []),
  ];

  return (
    <header>
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="text-xl font-semibold">
          FlavorCraft
        </Link>

        <nav aria-label="Main navigation">
          <ul className="flex flex-wrap gap-4">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname === href ? 'page' : undefined}
                  className="relative"
                >
                  {label}
                  {pathname === href && (
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-current"
                    />
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}