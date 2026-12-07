import { getProject, projects } from '@/lib/projects';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import FavoriteButton from './favorite-button';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  // Demo delay: keep the loading screen visible for 2 seconds.
  await new Promise((resolve) => setTimeout(resolve, 2000));

  if (slug === 'broken' || slug === 'error') {
    throw new Error(
      'Demo error: This project failed to load. Please try again.',
    );
  }

  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <main className="p-8">
      <h1 className="text-3xl font-bold">{project.name}</h1>
      <p className="mt-2">{project.description}</p>
      <FavoriteButton />
      <Link href="/projects" className="mt-4 inline-block underline">
        Back to Projects
      </Link>
    </main>
  );
}
