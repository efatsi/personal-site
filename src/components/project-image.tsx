import Image, { type StaticImageData } from "next/image";

type Props = { image: StaticImageData; alt: string; sizes: string; eager?: boolean };

export function ProjectImage({ image, alt, sizes, eager }: Props) {
  return (
    <Image
      src={image}
      alt={alt}
      sizes={sizes}
      loading={eager ? "eager" : "lazy"}
      className="h-auto w-full rounded-md"
    />
  );
}
