import { readProjectImage, type ImageRouteProps } from "@/lib/project-media-server";
import { portfolioAccess } from "@/lib/supabase/server";

export async function GET(_request: Request, { params }: ImageRouteProps) {
  const access = await portfolioAccess();
  if (access.state !== "owner") {
    return new Response(null, { status: 404, headers: { "Cache-Control": "private, no-store" } });
  }
  return readProjectImage(access.client, await params);
}
