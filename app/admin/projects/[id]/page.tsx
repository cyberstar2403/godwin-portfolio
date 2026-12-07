import Link from "next/link";
import { notFound } from "next/navigation";
import { z } from "zod";
import { AdminFrame } from "@/components/admin/admin-frame";
import { ProjectEditor } from "@/components/admin/project-editor";
import { adminProjectById } from "@/lib/admin-projects";
import { requirePortfolioOwner } from "@/lib/supabase/server";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  await requirePortfolioOwner();
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const project = await adminProjectById(id);
  if (!project) notFound();

  return (
    <AdminFrame canSignOut>
      <Link href="/admin/" className="admin-back">Back to projects</Link>
      <ProjectEditor key={id} id={id} draft={project.draft} revision={project.revision} status={project.status}
        published={!!project.published} slug={project.slug} />
    </AdminFrame>
  );
}
