import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold text-red-500">Project Not Found</h1>
      <p className="mt-2">
        That project is not in the projects list.
      </p>
      <Link href="/" className="mt-4 inline-block underline">
        Back home
      </Link>
    </main>
  );
}