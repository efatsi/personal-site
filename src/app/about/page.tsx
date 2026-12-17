import type { Metadata } from "next";
import { Page } from "@/components/page";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <Page title="About">
      <p>Placeholder: your background and what you care about.</p>
    </Page>
  );
}
