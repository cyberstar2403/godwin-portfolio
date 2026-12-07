import Image from "next/image";
import { ContactIcons } from "@/components/contact-icons";
import { HeroName } from "@/components/hero-name";
import { Footer, Header } from "@/components/site-chrome";
import { ProjectGallery } from "@/components/project-gallery";
import { ReplayIntro } from "@/components/replay-intro";
import { ScrollReveal } from "@/components/scroll-reveal";
import { contact, experience, projects, technologies } from "@/lib/projects";
import portrait from "@/assets/image/image-25.jpg";

export default function Home() {
  return (
    <>
      <Header home />
      <ScrollReveal />
      <main className="shell portfolio-main" id="main-content">
        <section className="hero grid items-center" id="home" aria-labelledby="hero-title">
          <div className="hero-portrait">
            <Image className="portrait" src={portrait} alt="Portrait of Ezekiel" preload decoding="sync" unoptimized />
            <ReplayIntro />
          </div>
          <div className="hero-copy">
            <HeroName />
            <p className="hero-roles">Websites, security testing, and AI video</p>
            <p className="hero-description">I built a website to help students at Federal University Wukari find a room near campus.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">View projects</a>
              <a className="button button-secondary" href="#contact">Get in touch</a>
            </div>
          </div>
        </section>

        <section className="page-section work-section" id="projects" aria-labelledby="work-title">
          <ProjectGallery projects={projects} />
        </section>

        <section className="page-section background-section" id="experience" aria-labelledby="experience-title">
          <h2 className="section-title" id="experience-title" data-reveal>Where I’ve learned</h2>
          <ul className="experience-list" data-reveal="delayed">
            {experience.map((item) => (
              <li key={item.organization}>
                <h3>{item.organization}</h3>
                <p>{item.role}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="page-section background-section" id="skills" aria-labelledby="technologies-title">
          <h2 className="section-title" id="technologies-title" data-reveal>What I can help with</h2>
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
