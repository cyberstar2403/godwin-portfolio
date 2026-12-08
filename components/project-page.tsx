import Link from "next/link";
import { ProjectMedia } from "@/components/project-media";
import { Footer, Header } from "@/components/site-chrome";
import type { PublicProject } from "@/lib/published-projects";

export function ProjectPage({ project, previewId }: { project: PublicProject; previewId?: string }) {
  return (
    <>
      <Header />
      <main className="shell case-page" id="main-content">
        {previewId ? (
          <div className="draft-preview-bar">
            <span>Private draft preview</span>
            <Link href={`/admin/projects/${previewId}/`}>Back to editor</Link>
          </div>
        ) : <Link className="back-link" href="/#projects">Back to selected work</Link>}
        <article>
          <header className="case-header">
            <div>
              <h1>{project.title}</h1>
              <p className="case-summary">{project.summary}</p>
            </div>
            {project.links.length > 0 && (
              <div className="case-actions flex flex-wrap gap-3">
                {project.links.map((link, index) => (
                  <a className={`button ${index === 0 ? "button-primary" : "button-secondary"}`} href={link.href} key={link.label}>
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </header>

          {project.image && (
            <figure className="case-figure">
              <ProjectMedia image={project.image} caseStudy />
              {project.image.caption && <figcaption>{project.image.caption}</figcaption>}
            </figure>
          )}

          {project.screenshots.length > 0 && (
            <section className="case-screenshots" aria-labelledby="screenshots-title">
              <h2 id="screenshots-title">Screenshots</h2>
              {project.screenshots.map((image, index) => (
                <figure key={index}>
                  <ProjectMedia image={image} />
                  {image.caption && <figcaption>{image.caption}</figcaption>}
                </figure>
              ))}
            </section>
          )}

          {project.mediaNote && <p className="media-note">{project.mediaNote}</p>}

          {(project.story.length > 0 || project.stack.length > 0) && (
            <div className={`case-content grid${project.stack.length > 0 ? " case-content-with-stack" : ""}`}>
              {project.stack.length > 0 && (
                <aside className="case-stack" aria-labelledby="stack-title">
                  <details className="tool-details">
                    <summary id="stack-title">Tools I used</summary>
                    <ul className="flex flex-wrap gap-2">
                      {project.stack.map((technology) => <li key={technology}>{technology}</li>)}
                    </ul>
                  </details>
                </aside>
              )}
              <div className="case-story">
                {project.story.map(({ title, body }, index) => (
                  <section key={index}>
                    <h2>{title}</h2>
                    <p>{body}</p>
                  </section>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>
      <Footer />
    </>
  );
}
