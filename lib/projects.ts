export type Project = {
  slug: string;
  name: string; 
  description: string;
};

export const projects: Project[] = [
  {
    slug: "student-task-manager",
    name: "Student Task Manager",
    description: "A simple app for organizing assignments, deadlines, and study tasks.",
  },
  {
    slug: "personal-portfolio",
    name: "Personal Portfolio",
    description: "A portfolio website introducing me and showcasing my work.",
  },
  {
    slug: "campus-blog",
    name: "Campus Blog",
    description: "A minimalist blog for sharing news and stories from campus.",
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
