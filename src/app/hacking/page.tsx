import type { Metadata } from "next";
import { Page } from "@/components/page";

export const metadata: Metadata = { title: "Hacking" };

export default function HackingPage() {
  return (
    <Page title="Hacking">
      <p>Placeholder: side projects, experiments and things you have built.</p>
    </Page>
  );
}
