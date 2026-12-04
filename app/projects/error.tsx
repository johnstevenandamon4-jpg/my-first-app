"use client";

export default function Error({
  error,
  retry,
}: {
  error: Error;
  retry: () => void;
}) {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">Error loading project</h1>
      <p className="mt-2 text-red-600">{error.message}</p>
      <button
        type="button"
        onClick={retry}
        className="mt-4 rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
      >
        Retry
      </button>
    </main>
  );
}