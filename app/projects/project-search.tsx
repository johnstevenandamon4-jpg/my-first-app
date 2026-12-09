"use client";

import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/lib/projects";

export default function ProjectSearch({ projects }: { projects: Project[] }) {
  const [query, setQuery] = useState("");
  const normalizedQuery = query.trim().toLowerCase();
  const matches = projects.filter((project) =>
    `${project.name} ${project.description}`
      .toLowerCase()
      .includes(normalizedQuery),
  );

  return (
    <>
      <label htmlFor="project-search" className="mt-4 block">
        Search projects
      </label>
      <input
        id="project-search"
        type="search"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        className="mt-1 block w-full max-w-sm rounded border border-gray-300 px-3 py-2"
        placeholder="Type a project name"
      />

      {matches.length === 0 ? (
        <p className="mt-4">No projects found.</p>
      ) : (
        <ul className="mt-4 space-y-2">
          {matches.map((project) => (
            <li key={project.slug}>
              <Link href={`/projects/${project.slug}`} className="underline">
                {project.name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
