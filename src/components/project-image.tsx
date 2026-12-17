import Image from "next/image";
import type { ProjectImage as ImageData } from "@/lib/projects";

type Props = { image: ImageData; alt: string; sizes: string; eager?: boolean };

export function ProjectImage({ image, alt, sizes, eager }: Props) {
  return (
    <Image
      src={image.src}
      width={image.width}
      height={image.height}
      alt={alt}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className="h-auto w-full rounded-md"
    />
  );
}
