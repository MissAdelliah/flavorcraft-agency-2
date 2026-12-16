'use client';

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div role="alert" className="p-8 text-center">
      <h2 className="text-2xl font-bold">Something went wrong</h2>
      <p>We could not load your favorite recipes.</p>
      <button
        type="button"
        onClick={reset}
        className="cursor-pointer underline"
      >
        Try again
      </button>
    </div>
  );
}
