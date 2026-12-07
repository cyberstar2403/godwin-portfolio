import { readProjectImage, type ImageRouteProps } from "@/lib/project-media-server";
import { publicSupabase } from "@/lib/supabase/server";

export async function GET(_request: Request, { params }: ImageRouteProps) {
  const client = publicSupabase();
  if (!client) return new Response(null, { status: 404 });
  return readProjectImage(client, await params);
}
