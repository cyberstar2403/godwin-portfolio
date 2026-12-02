import Image from "next/image";
import type { Project } from "@/lib/projects";

export function ProjectMedia({
  project,
  caseStudy = false,
}: {
  project: Project;
  caseStudy?: boolean;
}) {
  if (project.image) {
    const { src, mobile, alt } = project.image;
    return (
      <div className="project-media campus-media">
        <picture className="block w-full">
          {caseStudy && mobile && (
            <source media="(max-width: 700px)" srcSet={mobile.src} width={mobile.width} height={mobile.height} />
          )}
          <Image className="campus-capture" src={src} alt={alt} loading={caseStudy ? "eager" : "lazy"} unoptimized />
        </picture>
      </div>
    );
  }

  const isLab = project.slug === "sql-injection-training-lab";

  return (
    <div className={`project-media abstract-media ${isLab ? "lab-media" : "studio-media"}`} aria-hidden="true">
      {isLab ? (
        <span className="lab-mark"><span>[</span>SQL<span>]</span></span>
      ) : (
        <span className="studio-mark"><span className="studio-play" />Cyber’s<br />Studio</span>
      )}
    </div>
  );
}
