import Image from "next/image";
import Link from "next/link";
import { Footer, Header } from "@/components/site-chrome";
import { ProjectMedia } from "@/components/project-media";
import { contact, experience, projects, technologies } from "@/lib/projects";
import portrait from "@/assets/image/image-25.jpg";

export default function Home() {
  return (
    <>
      <Header home />
      <main className="shell" id="main-content">
        <section className="hero grid items-center" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 className="hero-title" id="hero-title">Ezekiel<br />{" "}Godwin<span aria-hidden="true">.</span></h1>
            <p className="hero-roles">Web Developer · Pentester · AI Video Creator</p>
            <a className="button button-primary" href="#projects">View work</a>
          </div>
          <div className="hero-portrait">
            <Image className="portrait" src={portrait} alt="Portrait of Ezekiel Godwin" preload decoding="sync" unoptimized />
          </div>
        </section>

        <section className="page-section" id="projects" aria-labelledby="work-title">
          <h2 className="section-title" id="work-title">Selected Work</h2>
          <div className="project-grid grid">
            {projects.map((project) => (
              <article className={`project-card ${project.slug === "campusnest" ? "project-feature" : ""}`} key={project.slug}>
                {project.image && <ProjectMedia image={project.image} />}
                <div className="project-card-copy">
                  <p className="eyebrow">{project.discipline}</p>
                  <h3>{project.title}</h3>
                  <p className="project-summary">{project.summary}</p>
                  {project.mediaNote && <p className="project-media-note">{project.mediaNote}</p>}
                  <Link className="project-link" href={`/projects/${project.slug}/`} aria-label={`View project: ${project.title}`}>View project</Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="page-section split-section grid" id="experience" aria-labelledby="experience-title">
          <h2 className="section-title" id="experience-title">My Experience</h2>
          <ul className="experience-list">
            {experience.map((item) => (
              <li key={item.organization}>
                <h3>{item.organization}</h3>
                <p>{item.role}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="page-section split-section grid" id="skills" aria-labelledby="technologies-title">
          <h2 className="section-title" id="technologies-title">Technologies I Use</h2>
          <dl className="technology-list">
            {technologies.map((item) => (
              <div key={item.group}>
                <dt>{item.group}</dt>
                <dd>{item.tools}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="page-section contact-section" id="contact" aria-labelledby="contact-title">
          <h2 className="section-title" id="contact-title">Contact</h2>
          <p>Have a project in mind? I’d like to hear about it.</p>
          <a className="contact-email" href={`mailto:${contact.email}`}>{contact.email}</a>
        </section>
      </main>
      <Footer />
    </>
  );
}
