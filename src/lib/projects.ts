import "server-only";
import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { imageSize } from "image-size";
import { z } from "zod";

/** A path under public/. Fails if the file is missing, and reads its dimensions for next/image. */
const imageSchema = z.string().startsWith("/").transform((src, context) => {
  try {
    const { width, height } = imageSize(fs.readFileSync(path.join(process.cwd(), "public", src)));
    return { src, width, height };
  } catch {
    context.addIssue(`Could not read public${src}`);
    return z.NEVER;
  }
});

const projectSchema = z.strictObject({
  title: z.string().min(1),
  /** Which page the project is listed on. */
  section: z.enum(["work", "hacking"]),
  summary: z.string().min(1),
  client: z.string().optional(),
  /** Year it started. Newest projects are listed first. */
  year: z.number().int().min(2000).max(2100).optional(),
  /** Lists the project above the rest. */
  featured: z.boolean().default(false),
  tags: z.array(z.string()).default([]),
  /** Combined image, shown in the project list. */
  image: imageSchema.optional(),
  /** Shown full size on the project's own page. */
  screenshots: z.array(z.strictObject({ src: imageSchema, alt: z.string().min(1) })).default([]),
  links: z.array(z.strictObject({ label: z.string(), url: z.url() })).default([]),
});

export type ProjectImage = z.infer<typeof imageSchema>;
export type Section = z.infer<typeof projectSchema>["section"];
export type Project = z.infer<typeof projectSchema> & {
  slug: string;
  /** Markdown write-up. Projects without one don't get their own page. */
  body: string;
};

const directory = path.join(process.cwd(), "content/projects");

function readProject(file: string): Project {
  const { data, content } = matter(fs.readFileSync(path.join(directory, file), "utf8"));
  const result = projectSchema.safeParse(data);
  if (!result.success) {
    throw new Error(`content/projects/${file}:\n${z.prettifyError(result.error)}`);
  }
  return { ...result.data, slug: path.basename(file, ".md"), body: content.trim() };
}

/** Featured first, then newest, with undated projects last. */
export function getProjects(section: Section): Project[] {
  return fs
    .readdirSync(directory)
    .filter((file) => file.endsWith(".md"))
    .map(readProject)
    .filter((project) => project.section === section)
    .sort(
      (a, b) =>
        Number(b.featured) - Number(a.featured) ||
        (b.year ?? 0) - (a.year ?? 0) ||
        a.title.localeCompare(b.title),
    );
}

export function getProjectPage(section: Section, slug: string): Project | undefined {
  return getProjects(section).find((project) => project.slug === slug && project.body);
}

export function getProjectParams(section: Section): { slug: string }[] {
  const params = getProjects(section)
    .filter((project) => project.body)
    .map(({ slug }) => ({ slug }));
  // Next.js needs at least one path to prerender; this one renders as a 404.
  return params.length > 0 ? params : [{ slug: "none" }];
}
