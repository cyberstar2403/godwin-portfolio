import type { SupabaseClient } from "@supabase/supabase-js";
import { mediaBucket, uploadPathPattern } from "@/lib/project-content";

export const imageTypes = {
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
  gif: "image/gif",
} as const;

type Extension = keyof typeof imageTypes;

export function imageExtension(bytes: Uint8Array): Extension | undefined {
  const startsWith = (signature: number[]) => signature.every((value, index) => bytes[index] === value);
  const text = new TextDecoder().decode(bytes.subarray(0, 12));
  if (startsWith([0xff, 0xd8, 0xff])) return "jpg";
  if (startsWith([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) return "png";
  if (text.startsWith("RIFF") && text.slice(8, 12) === "WEBP") return "webp";
  if (/^GIF8[79]a/.test(text)) return "gif";
}

export type ImageRouteProps = { params: Promise<{ projectId: string; file: string }> };

export async function readProjectImage(client: SupabaseClient, { projectId, file }: Awaited<ImageRouteProps["params"]>) {
  const path = `${projectId}/${file}`;
  const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
  if (!uploadPathPattern.test(path)) return new Response(null, { status: 404, headers });
  const { data, error } = await client.storage.from(mediaBucket).download(path);
  if (error || !data) return new Response(null, { status: 404, headers });
  const kind = file.split(".").at(-1) as Extension;
  return new Response(data, { headers: { ...headers, "Content-Type": imageTypes[kind] } });
}
