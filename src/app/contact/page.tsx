import type { Metadata } from "next";
import { Page } from "@/components/page";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  return (
    <Page title="Contact">
      <p>Send me a message and I’ll reply by email.</p>
      <ContactForm />
    </Page>
  );
}
