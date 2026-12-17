import Link from "next/link";
import { getProjects, type Section } from "@/lib/projects";
import { ProjectLinks } from "./project-links";

export function ProjectList({ section }: { section: Section }) {
  return (
    <ul className="divide-y divide-gray-800 border-t border-gray-700 text-sm">
      {getProjects(section).map((project) => (
        <li key={project.slug} className="grid gap-x-6 gap-y-2 py-4 sm:grid-cols-[14rem_1fr]">
          <div>
            <h2 className="font-medium text-white">
              {project.body ? (
                <Link href={`/${section}/${project.slug}`} className="hover:underline">
                  {project.title}
                </Link>
              ) : (
                project.title
              )}
            </h2>
            <p className="text-gray-400">
              {[project.client, project.year].filter(Boolean).join(", ")}
            </p>
          </div>
          <div className="space-y-2">
            <p>{project.summary}</p>
            {project.tags.length > 0 && (
              <p className="text-gray-400">{project.tags.join(", ")}</p>
            )}
            <div className="flex flex-wrap gap-x-4 gap-y-1 empty:hidden">
              {project.body && (
                <Link href={`/${section}/${project.slug}`} className="text-link hover:underline">
                  Read more<span className="sr-only"> about {project.title}</span>
                </Link>
              )}
              <ProjectLinks project={project} />
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
