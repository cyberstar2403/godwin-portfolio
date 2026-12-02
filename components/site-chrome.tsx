import Link from "next/link";
import { contact } from "@/lib/projects";

export function Header({ home = false }: { home?: boolean }) {
  return (
    <header className="site-header">
      <div className="shell flex items-center justify-between gap-5">
        <Link className="wordmark" href="/" aria-label="Ezekiel Godwin home">
          <span className="monogram" aria-hidden="true">eg.</span>
          <span className="wordmark-name">Ezekiel Godwin</span>
        </Link>
        <nav aria-label="Main navigation" className="flex items-center">
          <Link href={home ? "#projects" : "/#projects"}>Work</Link>
          <Link href={home ? "#experience" : "/#experience"}>Experience</Link>
          <Link className="nav-contact" href={home ? "#contact" : "/#contact"}>Contact</Link>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="shell site-footer flex flex-wrap items-center justify-between gap-4">
      <Link className="wordmark" href="/">
        <span className="monogram" aria-hidden="true">eg.</span>
        <span>Ezekiel Godwin</span>
      </Link>
      <div className="flex items-center gap-5" aria-label="Social links">
        <a href={contact.github}>GitHub</a>
        <a href={contact.social}>X / Twitter</a>
      </div>
    </footer>
  );
}
