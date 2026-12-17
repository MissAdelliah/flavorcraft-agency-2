import Link from 'next/link';

export default function Logo({
  className = '',
  onClick,
}: {
  className?: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={`inline-flex min-h-11 items-center text-2xl font-semibold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground md:inline-block md:min-h-0 ${className}`}
    >
      <span className="text-foreground group-hover:text-primary">Flavor</span>
      <span className="text-primary">Craft</span>
    </Link>
  );
}
