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
    <header className="bg-background text-foreground">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-4 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center">
        <Link
          href="/"
          className="self-start text-2xl font-bold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground md:justify-self-start"
        >
          FlavorCraft
        </Link>

        <nav aria-label="Main navigation">
          <ul className="flex flex-wrap gap-x-6 gap-y-4">
            {links.map(({ href, label }) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname === href ? 'page' : undefined}
                  className={`relative hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground ${pathname === href ? 'text-primary' : ''}`}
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