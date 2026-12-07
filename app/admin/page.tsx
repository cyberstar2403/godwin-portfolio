import Link from "next/link";
import { AdminFrame } from "@/components/admin/admin-frame";
import { SignInForm } from "@/components/admin/account-forms";
import { FeaturedEditor } from "@/components/admin/featured-editor";
import { adminProjects } from "@/lib/admin-projects";
import { portfolioAccess } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const access = await portfolioAccess();
  if (access.state === "unconfigured") {
    return (
      <AdminFrame>
        <div className="admin-panel admin-narrow">
          <h1>Connect Supabase</h1>
          <p>Set the Supabase URL and publishable key, apply the portfolio migrations, and designate your owner account to open the dashboard.</p>
        </div>
      </AdminFrame>
    );
  }
  if (access.state !== "owner") {
    return <AdminFrame canSignOut={access.state === "denied"}><SignInForm denied={access.state === "denied"} /></AdminFrame>;
  }

  const { projects, featured, revision } = await adminProjects();
  const candidates = projects.flatMap(({ id, published }) => published ? [{ id, title: published.title }] : []);

  return (
    <AdminFrame canSignOut>
      <div className="admin-page-heading">
        <h1>Projects</h1>
        <Link href="/admin/new/" className="admin-button admin-primary">New project</Link>
      </div>
      <ul className="admin-project-list">
        {projects.map((project) => (
          <li key={project.id} className="admin-panel admin-project-row">
            <div>
              <h2>{project.draft.title}</h2>
              <p className="admin-muted">/projects/{project.slug}/</p>
              <span className="admin-status">{project.status}</span>
            </div>
            <div className="admin-actions">
              {project.published && <Link href={`/projects/${project.slug}/`}>View live</Link>}
              <Link className="admin-button" href={`/admin/projects/${project.id}/`} aria-label={`Edit ${project.draft.title}`}>Edit</Link>
            </div>
          </li>
        ))}
      </ul>
      <section className="admin-panel admin-homepage" aria-labelledby="feature-title">
        <h2 id="feature-title">Homepage gallery</h2>
        <FeaturedEditor candidates={candidates} order={featured} version={revision} />
      </section>
    </AdminFrame>
  );
}
