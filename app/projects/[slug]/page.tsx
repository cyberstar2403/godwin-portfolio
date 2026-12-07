import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectMedia } from "@/components/project-media";
import { Footer, Header } from "@/components/site-chrome";
import { projects } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  return { title: project.title, description: project.summary };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  if (!project) notFound();

  return (
    <>
      <Header />
      <main className="shell case-page" id="main-content">
        <Link className="back-link" href="/#projects">Back to selected work</Link>
        <article>
          <header className="case-header">
            <div>
              {project.name && <p className="case-project-name">{project.name}</p>}
              <h1>{project.title}</h1>
              <p className="case-summary">{project.summary}</p>
            </div>
            {project.links && (
              <div className="case-actions flex flex-wrap gap-3">
                {project.links.map((link, index) => (
                  <a className={`button ${index === 0 ? "button-primary" : "button-secondary"}`} href={link.href} key={link.href}>
                    {link.label}
                  </a>
                ))}
              </div>
            )}
          </header>

          {project.image && (
            <figure className="case-figure">
              <ProjectMedia image={project.image} caseStudy />
              <figcaption>{project.image.caption}</figcaption>
            </figure>
          )}

          {project.mediaNote && <p className="media-note">{project.mediaNote}</p>}

          {project.story.length > 0 && (
            <div className={`case-content grid${project.stack ? " case-content-with-stack" : ""}`}>
              {project.stack && (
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
                {project.story.map(({ title, body }) => (
                  <section key={title}>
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
