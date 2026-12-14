import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background text-foreground">
      <div className="mx-auto max-w-7xl px-5 py-10">
        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-3">
            <Link
              href="/"
              className="inline-block text-2xl font-bold hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
            >
              FlavorCraft
            </Link>
            <p className="max-w-xs text-sm text-muted">
              Find your next favorite dish.
            </p>
          </div>

          <nav aria-labelledby="footer-links-heading">
            <h2 id="footer-links-heading" className="font-semibold">
              Quick Links
            </h2>
            <ul className="mt-3 space-y-2 text-sm text-muted">
              <li>
                <Link
                  href="/"
                  className="hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/recipes"
                  className="hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                >
                  All Recipes
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-border pt-5 text-sm text-muted md:flex-row md:justify-between">
          <p>© 2026 FlavorCraft</p>
          <p>Made by students</p>
        </div>
      </div>
    </footer>
  );
}