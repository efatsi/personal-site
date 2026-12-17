import Link from "next/link";
import { site } from "@/lib/site";

export default function HomePage() {
  return (
    <>
      <h1 className="text-2xl">
        Hi, I’m {site.name}.
      </h1>
      <p className="mt-4 max-w-prose text-muted">
        Placeholder: a sentence or two on who you are and what you do.
      </p>
      <Link
        href="/contact"
        className="mt-4 inline-block text-link hover:underline"
      >
        Get in touch
      </Link>
    </>
  );
}
