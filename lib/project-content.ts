import { z } from "zod";

export const mediaBucket = "portfolio-media";
export const maxImageBytes = 6 * 1024 * 1024;
export const uploadPathPattern = /^[0-9a-f-]{36}\/[0-9a-f-]{36}\.(jpg|png|webp|gif)$/;

const webLink = z.string().trim().max(2000).refine((value) => {
  if (!value) return true;
  try {
    const url = new URL(value);
    return /^https?:\/\//i.test(value) && !url.username && !url.password;
  } catch {
    return false;
  }
}, "Enter a complete http or https link.");

const image = z.object({
  asset: z.discriminatedUnion("kind", [
    z.object({ kind: z.literal("bundled"), key: z.literal("campusnest") }),
    z.object({ kind: z.literal("upload"), path: z.string().regex(uploadPathPattern) }),
  ]),
  alt: z.string().trim().min(1, "Add alt text for each image.").max(300),
  caption: z.string().max(300).optional(),
});

export const projectContentSchema = z.object({
  title: z.string().trim().min(1, "Enter a project title.").max(100),
  category: z.string().trim().max(60),
  summary: z.string().trim().max(220),
  story: z.array(z.object({
    title: z.string().trim().min(1).max(120),
    body: z.string().trim().min(1).max(18000),
  })).max(20),
  technologies: z.array(z.string().trim().min(1).max(70)).max(30),
  cover: image.nullable(),
  screenshots: z.array(image).max(8),
  videoUrl: webLink,
  liveUrl: webLink,
  repositoryUrl: webLink,
  mediaNote: z.string().trim().max(300),
});

export type ProjectContent = z.infer<typeof projectContentSchema>;
export type ProjectImage = z.infer<typeof image>;

export function writeUpToText(story: ProjectContent["story"]) {
  return story.map(({ title, body }) => `## ${title}\n${body}`).join("\n\n");
}

export function textToWriteUp(text: string) {
  const parts = text.trim().split(/^##[ \t]+/m);
  return parts.flatMap((part, index) => {
    if (!part.trim()) return [];
    if (index === 0) return [{ title: "About this project", body: part.trim() }];
    const newline = part.indexOf("\n");
    if (newline === -1) return [{ title: part.trim(), body: "" }];
    return [{ title: part.slice(0, newline).trim(), body: part.slice(newline + 1).trim() }];
  });
}
