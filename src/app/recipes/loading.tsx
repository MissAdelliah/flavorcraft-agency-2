export default function LoaderPage() {
  return (
    <div
      role="status"
      className="flex min-h-[60vh] flex-col items-center justify-center gap-4"
    >
      <div
        aria-hidden="true"
        className="h-12 w-12 animate-spin rounded-full border-4 border-gray-200 border-t-orange-500"
      />
      <p className="text-gray-600">Loading recipes...</p>
    </div>
  );
}
