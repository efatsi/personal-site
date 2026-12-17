import type { Metadata } from "next";
import { ProjectPage } from "@/components/project-page";
import { getProjectPage, getProjectParams } from "@/lib/projects";

// Fully static, so unknown projects get a real 404 status instead of a streamed 200.
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return getProjectParams("hacking");
}

export async function generateMetadata({ params }: PageProps<"/hacking/[slug]">): Promise<Metadata> {
  const project = getProjectPage("hacking", (await params).slug);
  return { title: project?.title, description: project?.summary };
}

export default async function HackingProjectPage({ params }: PageProps<"/hacking/[slug]">) {
  return <ProjectPage section="hacking" slug={(await params).slug} />;
}
