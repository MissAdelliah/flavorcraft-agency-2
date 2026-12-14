import Link from 'next/link';

export default function Logo({ className = '' }: { className?: string }) {
  return (
    <Link
      href="/"
      className={`inline-block text-2xl font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground ${className}`}
    >
      <span className="text-foreground group-hover:text-primary">Flavor</span>
      <span className="text-primary">Craft</span>
    </Link>
  );
}
