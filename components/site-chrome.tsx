import Link from "next/link";
import { SiteNavigation } from "@/components/site-navigation";
import { contact } from "@/lib/projects";

export function Header({ home = false }: { home?: boolean }) {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="wordmark" href="/" aria-label="Ezekiel home">Ezekiel</Link>
        <SiteNavigation home={home} />
      </div>
    </header>
  );
}

export function Footer({ home = false }: { home?: boolean }) {
  return (
    <footer className="shell site-footer flex flex-wrap items-center justify-between gap-4">
      <Link className="wordmark" href="/">Ezekiel</Link>
      {home ? <a href="#home">Back to top</a> : (
        <div className="flex items-center gap-5" aria-label="Social links">
          {contact.profiles.map((profile) => <a href={profile.href} key={profile.id}>{profile.name}</a>)}
        </div>
      )}
    </footer>
  );
}
