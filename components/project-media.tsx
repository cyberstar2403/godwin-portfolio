import Image from "next/image";
import type { Project } from "@/lib/projects";

export function ProjectMedia({
  image,
  caseStudy = false,
}: {
  image: NonNullable<Project["image"]>;
  caseStudy?: boolean;
}) {
  const { src, mobile, alt } = image;
  return (
    <div className="project-media">
      <picture className="block w-full">
        {caseStudy && mobile && (
          <source media="(max-width: 700px)" srcSet={mobile.src} width={mobile.width} height={mobile.height} />
        )}
        <Image className="project-image" src={src} alt={alt} loading={caseStudy ? "eager" : "lazy"} unoptimized />
      </picture>
    </div>
  );
}
