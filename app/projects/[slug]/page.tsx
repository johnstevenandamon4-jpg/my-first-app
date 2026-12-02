import { getProject, projects } from '@/lib/projects';
import Link from 'next/link';   

export const instant = false;

export function generateStaticParams(){
    return projects.map((project) => ({slug: project.slug}));
}

export default async function ProjectPage({ 
    params, 
}: PageProps<"/projects/[slug]">) {
    const { slug } = await params;
    const project = getProject(slug);

    return(
        <main className="p-8">
            <h1 className="text-3xl font-bold">{project?.name}</h1>
            <p className="mt-2">{project?.description}</p>
            <Link href="/projects" className="underline">
                Back to Projects
            </Link>
        </main>
    )
}
