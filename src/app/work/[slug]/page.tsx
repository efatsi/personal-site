import type { Metadata } from "next";
import { ProjectPage } from "@/components/project-page";
import { getProjectPage, getProjectParams } from "@/lib/projects";

// Fully static, so unknown projects get a real 404 status instead of a streamed 200.
export const ensureStatic = "navigation";

// The whole page depends on the slug, so there is no shared shell to prefetch.
export const instant = false;

export function generateStaticParams() {
  return getProjectParams("work");
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const project = await getProjectPage("work", (await params).slug);
  return { title: project?.title, description: project?.summary };
}

export default async function WorkProjectPage({ params }: PageProps<"/work/[slug]">) {
  return <ProjectPage section="work" slug={(await params).slug} />;
}
