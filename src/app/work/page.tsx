import type { Metadata } from "next";
import { Page } from "@/components/page";

export const metadata: Metadata = { title: "Work" };

export default function WorkPage() {
  return (
    <Page title="Work">
      <p>Placeholder: jobs, clients and professional projects.</p>
    </Page>
  );
}
