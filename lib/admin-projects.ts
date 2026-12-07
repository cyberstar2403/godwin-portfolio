import { projectContentSchema } from "@/lib/project-content";
import { requirePortfolioOwner } from "@/lib/supabase/server";

type DraftRow = { id: string; slug: string; draft: unknown; draft_revision: string; updated_at: string };
type PublishedRow = { project_id: string; draft_revision: string; content: unknown };

function adminProject(row: DraftRow, published?: PublishedRow) {
  return {
    id: row.id,
    slug: row.slug,
    draft: projectContentSchema.parse(row.draft),
    revision: row.draft_revision,
    updatedAt: row.updated_at,
    published: published ? projectContentSchema.parse(published.content) : null,
    status: !published ? "Draft" : published.draft_revision === row.draft_revision ? "Published" : "Published with draft changes",
  };
}

export async function adminProjects() {
  const { client } = await requirePortfolioOwner();
  const [drafts, snapshots, homepage] = await Promise.all([
    client.from("portfolio_projects").select("*").order("updated_at", { ascending: false }),
    client.from("portfolio_published").select("project_id, draft_revision, content"),
    client.from("portfolio_homepage").select("featured, revision").single(),
  ]);
  if (drafts.error || snapshots.error || homepage.error) throw new Error("Could not load the project dashboard.");
  const published = new Map((snapshots.data as PublishedRow[]).map((row) => [row.project_id, row]));
  return {
    projects: (drafts.data as DraftRow[]).map((row) => adminProject(row, published.get(row.id))),
    featured: homepage.data.featured as string[],
    revision: homepage.data.revision as number,
  };
}

export async function adminProjectById(id: string) {
  const { client } = await requirePortfolioOwner();
  const [draft, snapshot] = await Promise.all([
    client.from("portfolio_projects").select("*").eq("id", id).maybeSingle(),
    client.from("portfolio_published").select("project_id, draft_revision, content").eq("project_id", id).maybeSingle(),
  ]);
  if (draft.error || snapshot.error) throw new Error("Could not load the requested project.");
  return draft.data ? adminProject(draft.data, snapshot.data ?? undefined) : null;
}
