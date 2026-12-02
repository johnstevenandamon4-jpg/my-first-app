export type Project = {
  slug: string;
  name: string; 
  description: string;
};

export const projects: Project[] = [
    {slug: "project-1", name: "1st Project: Task Manager", description: "A simple task management app."},
    {slug: "project-2", name: "2nd Portfolio Website", description: "A personal portfolio website."},
    {slug: "project-3", name: "3rd Blog Platform", description: "A minimalist blog platform."},
];

export function getProject(slug: string){
    return projects.find(project => project.slug === slug);
}