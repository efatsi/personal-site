import type { Project } from "@/lib/projects";

export function ProjectLinks({ project }: { project: Project }) {
  if (project.links.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-x-4 gap-y-1">
      {project.links.map(({ label, url }) => (
        <li key={url}>
          <a href={url} className="text-link hover:underline">
            {label}
            <span className="sr-only"> for {project.title}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
