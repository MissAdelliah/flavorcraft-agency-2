'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCallback, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import Logo from './Logo';
import MobileMenu, { type MobileMenuLink } from './MobileMenu';

type NavLink = MobileMenuLink;

// Add authentication links when their pages exist.
const guestLinks: NavLink[] = [];
const authenticatedLinks: NavLink[] = [];

export default function Header() {
  const pathname = usePathname();
  const { user, isLoading } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setIsMenuOpen(false), []);
  const links: NavLink[] = [
    {
      href: '/',
      label: 'Home',
      description: 'Back to the FlavorCraft kitchen',
      icon: 'home',
    },
    {
      href: '/recipes',
      label: 'All Recipes',
      description: 'Browse the recipe collection',
      icon: 'recipes',
    },
    {
      href: '/favorites',
      label: 'Favorites',
      description: 'Find your saved recipes',
      icon: 'favorites',
    },
    ...(!isLoading ? (user ? authenticatedLinks : guestLinks) : []),
  ];

  return (
    <header
      className={`bg-background text-foreground ${isMenuOpen ? 'h-[4.75rem] md:h-auto' : ''}`}
    >
      <div
        className={`shadow-[inset_0_-1px_var(--color-border)] md:shadow-none ${
          isMenuOpen ? 'fixed inset-x-0 top-0 z-50 bg-background md:static' : ''
        }`}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-[1fr_auto_1fr] items-center gap-y-4 px-5 py-4 md:grid-cols-[1fr_auto_1fr] md:gap-4">
          <MobileMenu
            links={links}
            pathname={pathname}
            isOpen={isMenuOpen}
            onToggle={() => setIsMenuOpen((open) => !open)}
            onClose={closeMenu}
          />
          <Logo
            className="col-start-2 row-start-1 justify-self-center md:col-start-1 md:justify-self-start"
            onClick={closeMenu}
          />

          <nav
            aria-label="Main navigation"
            className="col-start-2 row-start-1 hidden md:block"
          >
            <ul className="flex flex-wrap gap-x-6 md:gap-y-4">
              {links.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={pathname === href ? 'page' : undefined}
                    className={`relative inline-flex min-h-11 items-center hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground md:inline md:min-h-0 ${pathname === href ? 'text-primary' : ''}`}
                  >
                    {label}
                    {pathname === href && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-current md:-bottom-2"
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}