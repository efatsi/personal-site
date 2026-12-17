import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "react-markdown";
import { getProjectPage, type Section } from "@/lib/projects";
import { Page } from "./page";
import { ProjectImage } from "./project-image";
import { ProjectLinks } from "./project-links";

export async function ProjectPage({ section, slug }: { section: Section; slug: string }) {
  const project = await getProjectPage(section, slug);
  if (!project) notFound();

  const details = [project.client, project.year, ...project.tags].filter(Boolean).join(", ");

  return (
    <Page title={project.title}>
      {details && <p className="text-sm text-gray-400">{details}</p>}
      {project.image && project.screenshots.length === 0 && (
        <ProjectImage
          image={project.image}
          alt={`Screenshots of ${project.title}`}
          sizes="(min-width: 900px) 860px, 100vw"
          eager
        />
      )}
      <Markdown
        components={{
          h2: ({ children }) => <h2 className="pt-2 text-xl text-foreground">{children}</h2>,
          ul: ({ children }) => (
            <ul className="max-w-prose list-disc space-y-2 pl-5">{children}</ul>
          ),
          strong: ({ children }) => (
            <strong className="font-semibold text-foreground">{children}</strong>
          ),
          a: ({ href, children }) => (
            <a href={href} className="text-link hover:underline">
              {children}
            </a>
          ),
        }}
      >
        {project.body}
      </Markdown>
      {project.screenshots.map(({ src, alt }, index) => (
        <ProjectImage
          key={src.src}
          image={src}
          alt={alt}
          sizes="(min-width: 900px) 860px, 100vw"
          eager={index === 0}
        />
      ))}
      <ProjectLinks project={project} />
      <p className="pt-4">
        <Link href={`/${section}`} className="text-link hover:underline">
          ← All {section} projects
        </Link>
      </p>
    </Page>
  );
}
