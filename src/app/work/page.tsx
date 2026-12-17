import type { Metadata } from "next";
import { Page } from "@/components/page";
import { ProjectList } from "@/components/project-list";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <Page title="Work">
      <p>Client work, products and startups.</p>
      <ProjectList section="work" />
    </Page>
  );
}
