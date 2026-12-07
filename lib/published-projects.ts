import { cache } from "react";
import type { StaticImageData } from "next/image";
import desktop from "@/assets/image/campusnest.webp";
import mobile from "@/assets/image/campusnest-mobile.webp";
import { localPath } from "@/lib/local-path";
import { projectContentSchema, type ProjectContent, type ProjectImage } from "@/lib/project-content";
import seeds from "@/lib/project-seed.json";
import { publicSupabase } from "@/lib/supabase/server";

export type DisplayImage = {
  src: StaticImageData | string;
  mobile?: StaticImageData;
  alt: string;
  caption?: string;
};

export function displayImage(image: ProjectImage, privatePreview = false): DisplayImage {
  if (image.asset.kind === "bundled") {
    return { src: desktop, mobile, alt: image.alt, caption: image.caption };
  }
  const prefix = privatePreview ? "/admin/media/" : "/media/";
  return { src: localPath(`${prefix}${image.asset.path}/`), alt: image.alt, caption: image.caption };
}

export function projectView(slug: string, data: unknown, draft = false) {
  const content = projectContentSchema.parse(data);
  return {
    slug,
    title: content.title,
    tabLabel: content.category || content.title,
    summary: content.summary,
    image: content.cover ? displayImage(content.cover, draft) : undefined,
    screenshots: content.screenshots.map((image) => displayImage(image, draft)),
    mediaNote: content.mediaNote,
    stack: content.technologies,
    story: content.story,
    links: projectLinks(slug, content),
  };
}

function projectLinks(slug: string, content: ProjectContent) {
  return [
    { label: "Try the website", href: content.liveUrl },
    { label: slug === "cybers-studio-advert" ? "Watch advert" : "Watch the video", href: content.videoUrl },
    { label: "View the code", href: content.repositoryUrl },
  ].filter((link) => link.href);
}

export type PublicProject = ReturnType<typeof projectView>;
export type GalleryProject = Pick<PublicProject, "slug" | "title" | "summary" | "tabLabel" | "image" | "mediaNote">;

export async function featuredProjects(): Promise<GalleryProject[]> {
  const client = publicSupabase();
  let projects: PublicProject[];
  if (client) {
    const { data, error } = await client.rpc("portfolio_featured_projects");
    if (error) throw new Error("Could not load featured projects.");
    projects = data.map((row: { slug: string; content: unknown }) => projectView(row.slug, row.content));
  } else {
    projects = seeds.map((entry) => projectView(entry.slug, entry.content));
  }
  return projects.map(({ slug, title, summary, tabLabel, image, mediaNote }) => ({ slug, title, summary, tabLabel, image, mediaNote }));
}

export const publishedProject = cache(async (slug: string) => {
  const client = publicSupabase();
  if (!client) {
    const entry = seeds.find((project) => project.slug === slug);
    return entry ? projectView(entry.slug, entry.content) : null;
  }

  const { data, error } = await client.from("portfolio_published")
    .select("slug, content").eq("slug", slug).maybeSingle();
  if (error) throw new Error("Could not load the published project.");
  return data ? projectView(data.slug, data.content) : null;
});
