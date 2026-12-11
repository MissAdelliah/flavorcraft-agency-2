import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-7xl px-5 py-8">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <Link href="/" className="inline-block text-xl font-semibold">
              FlavorCraft
            </Link>
            <p className="max-w-xs text-sm">Find your next favorite dish.</p>
          </div>

          <nav aria-labelledby="footer-links-heading">
            <h2 id="footer-links-heading" className="font-semibold">
              Quick Links
            </h2>
            <ul className="mt-2 space-y-2 text-sm">
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/recipes">All Recipes</Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t pt-4 text-sm sm:flex-row sm:justify-between">
          <p>© 2026 FlavorCraft</p>
          <p>Made by students</p>
        </div>
      </div>
    </footer>
  );
}