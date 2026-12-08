import Image from "next/image";
import { ContactIcons } from "@/components/contact-icons";
import { HeroName } from "@/components/hero-name";
import { Footer, Header } from "@/components/site-chrome";
import { ProjectGallery } from "@/components/project-gallery";
import { ScrollReveal } from "@/components/scroll-reveal";
import { contact, experience, technologies } from "@/lib/projects";
import { featuredProjects } from "@/lib/published-projects";
import portrait from "@/assets/image/image-25.jpg";

export const dynamic = "force-dynamic";

export default async function Home() {
  const projects = await featuredProjects();
  return (
    <>
      <Header home />
      <ScrollReveal />
      <main className="shell portfolio-main" id="main-content">
        <section className="hero grid items-center" id="home" aria-labelledby="hero-title">
          <div className="hero-portrait">
            <Image className="portrait" src={portrait} alt="Portrait of Ezekiel" preload decoding="sync" unoptimized />
          </div>
          <div className="hero-copy">
            <HeroName />
            <p className="hero-roles">Web Developer · Pentester · AI Video Creator</p>
            <p className="hero-description">I build web applications, test their security, and make videos with AI.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View projects</a>
              <a className="button button-secondary" href="#contact">Get in touch</a>
            </div>
          </div>
        </section>

        <section className="page-section about-section" id="about" aria-labelledby="about-title">
          <h2 className="section-title" id="about-title" data-reveal>About me</h2>
          <p className="about-copy" data-reveal="delayed">I’m a web developer who likes making complicated tasks feel simple. I pay attention to where people get stuck and how their information is protected. When I make short adverts with AI, I start with the message and build the visuals around it.</p>
        </section>

        <section className="page-section" id="skills" aria-labelledby="technologies-title">
          <h2 className="section-title" id="technologies-title" data-reveal>Service</h2>
          <dl className="technology-list" data-reveal="delayed">
            {technologies.map((item) => (
              <div key={item.group}>
                <dt>{item.group}</dt>
                <dd>
                  <p className="service-summary">{item.description}</p>
                  <details className="tool-details">
                    <summary>Tools I use</summary>
                    <ul className="technology-tools">
                      {item.tools.map((tool) => <li key={tool}>{tool}</li>)}
                    </ul>
                  </details>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="page-section" id="experience" aria-labelledby="experience-title">
          <h2 className="section-title" id="experience-title" data-reveal>Work Experience</h2>
          <ul className="experience-list" data-reveal="delayed">
            {experience.map((item) => (
              <li key={item.organization}>
                <h3>{item.organization}</h3>
                <p>{item.role}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="page-section work-section" id="projects" aria-labelledby="work-title">
          {projects.length > 0 ? <ProjectGallery key={projects.map(({ slug }) => slug).join("/")} projects={projects} /> : (
            <>
              <h2 className="section-title" id="work-title">Selected Work</h2>
              <p className="media-note">No projects are featured right now.</p>
            </>
          )}
        </section>

        <section className="page-section contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-intro" data-reveal>
            <h2 className="section-title" id="contact-title">Let’s get in touch</h2>
            <p>Have a project in mind? I’d like to hear about it.</p>
            <ContactIcons />
          </div>
          <ul className="contact-profiles" data-reveal="delayed">
            {contact.profiles.map((profile) => (
              <li key={profile.id}>
                <a className="profile-card" href={profile.href}>
                  <span className={`profile-mark profile-mark-${profile.id}`} aria-hidden="true">
                    {profile.id === "github" ? "GH" : profile.id === "facebook" ? "f" : "▶"}
                  </span>
                  <div className="profile-details">
                    <h3>{profile.name}</h3>
                    <span className="profile-handle">{profile.handle}</span>
                  </div>
                  <span className="profile-action">{profile.action}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer home />
    </>
  );
}
