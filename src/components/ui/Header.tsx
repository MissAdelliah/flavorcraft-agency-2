import Link from 'next/link';

export default function Header() {
  return (
    <header>
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 md:flex-row md:items-center md:justify-between">
        <Link href="/" className="text-xl font-semibold">
          FlavorCraft
        </Link>

        <nav aria-label="Main navigation">
          <ul className="flex flex-wrap gap-4">
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <Link href="/recipes">All Recipes</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}