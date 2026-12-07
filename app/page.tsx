import Image from "next/image";
import { Footer, Header } from "@/components/site-chrome";
import { ProjectGallery } from "@/components/project-gallery";
import { ScrollReveal } from "@/components/scroll-reveal";
import { contact, experience, projects, technologies } from "@/lib/projects";
import portrait from "@/assets/image/image-25.jpg";

export default function Home() {
  return (
    <>
      <Header home />
      <ScrollReveal />
      <main className="shell" id="main-content">
        <section className="hero grid items-center" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <h1 className="hero-title" id="hero-title">Ezekiel<br />{" "}Godwin<span aria-hidden="true">.</span></h1>
            <p className="hero-roles">Web Developer · Pentester · AI Video Creator</p>
            <a className="button button-primary" href="#projects">View projects</a>
          </div>
          <div className="hero-portrait">
            <Image className="portrait" src={portrait} alt="Portrait of Ezekiel Godwin" preload decoding="sync" unoptimized />
          </div>
        </section>

        <section className="page-section" id="projects" aria-labelledby="work-title">
          <h2 className="section-title" id="work-title" data-reveal>Selected Work</h2>
          <div data-reveal="delayed">
            <ProjectGallery projects={projects} />
          </div>
        </section>

        <section className="page-section split-section grid" id="experience" aria-labelledby="experience-title">
          <h2 className="section-title" id="experience-title" data-reveal>My Experience</h2>
          <ul className="experience-list" data-reveal="delayed">
            {experience.map((item) => (
              <li key={item.organization}>
                <h3>{item.organization}</h3>
                <p>{item.role}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="page-section split-section grid" id="skills" aria-labelledby="technologies-title">
          <h2 className="section-title" id="technologies-title" data-reveal>Technologies I Use</h2>
          <dl className="technology-list" data-reveal="delayed">
            {technologies.map((item) => (
              <div key={item.group}>
                <dt>{item.group}</dt>
                <dd>{item.tools}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="page-section contact-section" id="contact" aria-labelledby="contact-title">
          <h2 className="section-title" id="contact-title" data-reveal>Contact</h2>
          <p data-reveal="delayed">Have a project in mind? I’d like to hear about it.</p>
          <a className="contact-email" href={`mailto:${contact.email}`} data-reveal="delayed">{contact.email}</a>
        </section>
      </main>
      <Footer />
    </>
  );
}
