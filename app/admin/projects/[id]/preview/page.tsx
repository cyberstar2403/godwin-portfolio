import { notFound } from "next/navigation";
import { z } from "zod";
import { ProjectPage } from "@/components/project-page";
import { adminProjectById } from "@/lib/admin-projects";
import { projectView } from "@/lib/published-projects";
import { requirePortfolioOwner } from "@/lib/supabase/server";

export default async function Preview({ params }: { params: Promise<{ id: string }> }) {
  await requirePortfolioOwner();
  const { id } = await params;
  if (!z.uuid().safeParse(id).success) notFound();
  const entry = await adminProjectById(id);
  if (!entry) notFound();
  return <ProjectPage project={projectView(entry.slug, entry.draft, true)} previewId={id} />;
}
