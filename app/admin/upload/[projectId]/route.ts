import { randomUUID } from "node:crypto";
import { z } from "zod";
import { maxImageBytes, mediaBucket } from "@/lib/project-content";
import { imageExtension, imageTypes } from "@/lib/project-media-server";
import { portfolioAccess } from "@/lib/supabase/server";

export async function POST(request: Request, { params }: { params: Promise<{ projectId: string }> }) {
  const access = await portfolioAccess();
  if (access.state !== "owner") {
    return Response.json({ error: "Owner access is required." }, { status: access.state === "signed-out" ? 401 : 403 });
  }
  const fetchSite = request.headers.get("sec-fetch-site");
  if (fetchSite && fetchSite !== "same-origin") {
    return Response.json({ error: "Open the dashboard to upload an image." }, { status: 403 });
  }
  const { projectId } = await params;
  if (!z.uuid().safeParse(projectId).success) return Response.json({ error: "Project not found." }, { status: 404 });
  if (Number(request.headers.get("content-length")) > maxImageBytes + 65536) {
    return Response.json({ error: "Images must be 6 MB or smaller." }, { status: 413 });
  }

  const { data, error } = await access.client.from("portfolio_projects").select("id").eq("id", projectId).maybeSingle();
  if (error) return Response.json({ error: "Could not check the project." }, { status: 500 });
  if (!data) return Response.json({ error: "Project not found." }, { status: 404 });

  const form = await request.formData().catch(() => null);
  const file = form?.get("image");
  if (!(file instanceof File) || !file.size || file.size > maxImageBytes) {
    return Response.json({ error: "Choose a JPEG, PNG, WebP, or GIF image up to 6 MB." }, { status: 400 });
  }
  const bytes = new Uint8Array(await file.arrayBuffer());
  const extension = imageExtension(bytes);
  if (!extension) return Response.json({ error: "Choose a JPEG, PNG, WebP, or GIF image." }, { status: 415 });

  const path = `${projectId}/${randomUUID()}.${extension}`;
  const uploaded = await access.client.storage.from(mediaBucket).upload(path, bytes, {
    upsert: false,
    contentType: imageTypes[extension],
  });
  if (uploaded.error) return Response.json({ error: "Could not upload the image. Try again." }, { status: 500 });
  return Response.json({ asset: { kind: "upload", path } }, { status: 201 });
}
