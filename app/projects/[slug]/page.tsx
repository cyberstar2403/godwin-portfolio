import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectPage } from "@/components/project-page";
import { publishedProject } from "@/lib/published-projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await publishedProject(slug);
  if (!project) notFound();
  return { title: project.title, description: project.summary };
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  const project = await publishedProject(slug);
  if (!project) notFound();
  return <ProjectPage project={project} />;
}
