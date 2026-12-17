'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

export type MobileMenuLink = {
  href: string;
  label: string;
  description: string;
  icon: 'home' | 'recipes' | 'favorites';
};

type Props = {
  links: MobileMenuLink[];
  pathname: string;
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
};

function NavigationIcon({ icon }: { icon: MobileMenuLink['icon'] }) {
  if (icon === 'home') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="m3 10 9-7 9 7" />
        <path d="M5 9v12h14V9M9 21v-7h6v7" />
      </svg>
    );
  }

  if (icon === 'recipes') {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-6 w-6"
      >
        <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 1 4 17.5z" />
        <path d="M4 17.5A2.5 2.5 0 0 1 6.5 15H20M8 7h8M8 10h6" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-6 w-6"
    >
      <path d="M20.8 8.6c0 5.4-8.8 11-8.8 11s-8.8-5.6-8.8-11A4.6 4.6 0 0 1 12 6.1a4.6 4.6 0 0 1 8.8 2.5Z" />
    </svg>
  );
}

export default function MobileMenu({
  links,
  pathname,
  isOpen,
  onToggle,
  onClose,
}: Props) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const desktop = window.matchMedia('(min-width: 48rem)');
    let unlock: (() => void) | undefined;

    function updateScrollLock() {
      if (desktop.matches) {
        unlock?.();
        unlock = undefined;
        onClose();
      } else if (!unlock) {
        const { style } = document.body;
        const properties = [
          'overflow-x',
          'overflow-y',
          'position',
          'top',
          'left',
          'width',
        ];
        const previous = properties.map((property) => ({
          property,
          value: style.getPropertyValue(property),
          priority: style.getPropertyPriority(property),
        }));
        const rootStyle = document.documentElement.style;
        const previousGutter = rootStyle.getPropertyValue('scrollbar-gutter');
        const previousGutterPriority =
          rootStyle.getPropertyPriority('scrollbar-gutter');
        const { scrollX, scrollY } = window;
        const hasScrollbar =
          window.innerWidth > document.documentElement.clientWidth;

        if (hasScrollbar) rootStyle.setProperty('scrollbar-gutter', 'stable');
        style.setProperty('overflow', 'hidden');
        style.setProperty('position', 'fixed');
        style.setProperty('top', `-${scrollY}px`);
        style.setProperty('left', `-${scrollX}px`);
        style.setProperty('width', '100%');

        unlock = () => {
          for (const { property, value, priority } of previous) {
            if (value) style.setProperty(property, value, priority);
            else style.removeProperty(property);
          }
          if (hasScrollbar && previousGutter) {
            rootStyle.setProperty(
              'scrollbar-gutter',
              previousGutter,
              previousGutterPriority,
            );
          } else if (hasScrollbar) {
            rootStyle.removeProperty('scrollbar-gutter');
          }
          window.scrollTo(scrollX, scrollY);
        };
      }
    }

    updateScrollLock();
    desktop.addEventListener('change', updateScrollLock);

    if (!desktop.matches) {
      menuRef.current?.querySelector<HTMLAnchorElement>('a[href]')?.focus();
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        buttonRef.current?.focus({ preventScroll: true });
        return;
      }

      if (event.key !== 'Tab') return;

      const links =
        menuRef.current?.querySelectorAll<HTMLAnchorElement>('a[href]');
      const firstLink = links?.[0];
      const lastLink = links?.[links.length - 1];
      const button = buttonRef.current;

      if (event.shiftKey && document.activeElement === button) {
        event.preventDefault();
        lastLink?.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === lastLink ||
          (!firstLink && document.activeElement === button))
      ) {
        event.preventDefault();
        button?.focus();
      }
    }

    function handleFocusIn(event: FocusEvent) {
      if (
        event.target !== buttonRef.current &&
        event.target instanceof Node &&
        !menuRef.current?.contains(event.target)
      ) {
        const firstLink =
          menuRef.current?.querySelector<HTMLAnchorElement>('a[href]');
        (firstLink ?? buttonRef.current)?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('focusin', handleFocusIn);
    return () => {
      desktop.removeEventListener('change', updateScrollLock);
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('focusin', handleFocusIn);
      unlock?.();
    };
  }, [isOpen, onClose]);

  return (
    <div className="col-start-1 row-start-1 md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation-menu"
        aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
        onClick={onToggle}
        className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border bg-surface text-foreground hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
      >
        {isOpen ? (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="h-6 w-6"
          >
            <path d="m6 6 12 12M18 6 6 18" />
          </svg>
        ) : (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="h-6 w-6"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        )}
      </button>

      <div
        ref={menuRef}
        id="mobile-navigation-menu"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`fixed inset-x-0 bottom-0 top-[4.75rem] z-40 overflow-y-auto bg-background px-5 py-8 text-foreground [transition-duration:250ms,250ms,0ms] [transition-property:opacity,translate,visibility] ease-out motion-reduce:translate-y-0 motion-reduce:transition-none ${
          isOpen
            ? 'visible translate-y-0 opacity-100 [transition-delay:0ms,0ms,0ms]'
            : 'invisible pointer-events-none -translate-y-2 opacity-0 [transition-delay:0ms,0ms,250ms]'
        }`}
      >
        <nav
          aria-labelledby="mobile-navigation-heading"
          className="mx-auto max-w-7xl"
        >
          <h2
            id="mobile-navigation-heading"
            className="mb-6 text-[32px] font-semibold"
          >
            Menu
          </h2>
          <ul className="space-y-2.5">
            {links.map(({ href, label, description, icon }) => {
              const isActive = pathname === href;

              return (
                <li key={href}>
                  <Link
                    href={href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={onClose}
                    className={`flex min-h-[70px] items-center gap-4 rounded-xl border border-border bg-surface px-4 py-3 hover:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground ${isActive ? 'border-primary' : ''}`}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2b211c] text-primary">
                      <NavigationIcon icon={icon} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-lg font-semibold">{label}</span>
                      <span className="mt-1 block text-sm text-about">
                        {description}
                      </span>
                    </span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="h-5 w-5 shrink-0 text-muted"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </div>
  );
}
