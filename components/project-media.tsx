import Image from "next/image";
import type { DisplayImage } from "@/lib/published-projects";

export function ProjectMedia({ image, caseStudy = false }: { image: DisplayImage; caseStudy?: boolean }) {
  const { src, mobile, alt } = image;
  const loading = caseStudy ? "eager" : "lazy";

  return (
    <div className="project-media">
      <picture className="block w-full">
        {caseStudy && mobile && (
          <source media="(max-width: 700px)" srcSet={mobile.src} width={mobile.width} height={mobile.height} />
        )}
        {typeof src === "string" ? (
          <img className="project-image" src={src} alt={alt} loading={loading} decoding="async" />
        ) : (
          <Image className="project-image" src={src} alt={alt} loading={loading} unoptimized />
        )}
      </picture>
    </div>
  );
}
