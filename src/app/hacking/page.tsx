import type { Metadata } from "next";
import { Page } from "@/components/page";
import { ProjectList } from "@/components/project-list";

export const metadata: Metadata = { title: "Hacking" };

export default function HackingPage() {
  return (
    <Page title="Hacking">
      <p>Side projects, experiments and things with wires.</p>
      <ProjectList section="hacking" />
    </Page>
  );
}
