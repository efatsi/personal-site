import type { Metadata } from "next";
import { Page } from "@/components/page";

export const metadata: Metadata = { title: "Life" };

export default function LifePage() {
  return (
    <Page title="Life">
      <p>Placeholder: everything away from the keyboard.</p>
    </Page>
  );
}
