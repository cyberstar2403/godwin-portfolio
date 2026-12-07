"use server";

import { randomUUID } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { projectContentSchema, textToWriteUp, type ProjectContent } from "@/lib/project-content";
import { requirePortfolioOwner, sessionSupabase } from "@/lib/supabase/server";

export type ActionState = {
  error?: string;
  message?: string;
  revision?: string;
  status?: string;
  orderVersion?: number;
};

function field(form: FormData, key: string) {
  const value = form.get(key);
  return typeof value === "string" ? value.trim() : "";
}

function parseJson(value: string): unknown {
  try { return JSON.parse(value); } catch { return undefined; }
}

function writeError(error: { code?: string; message: string }): ActionState {
  if (error.code === "40001" || error.code === "22023" || error.code === "P0002") return { error: error.message };
  return { error: "The change could not be saved. Try again." };
}

function refreshPublicProjects() {
  revalidatePath("/");
  revalidatePath("/projects/[slug]", "page");
}

export async function signIn(_last: ActionState, form: FormData): Promise<ActionState> {
  const client = await sessionSupabase();
  if (!client) return { error: "Supabase is not configured." };
  const email = field(form, "email");
  const password = form.get("password");
  if (!email || typeof password !== "string" || !password) return { error: "Enter your email and password." };

  const { error } = await client.auth.signInWithPassword({ email, password });
  if (error) return { error: "Sign-in failed. Check your credentials and try again." };
  const { data, error: ownershipError } = await client.rpc("portfolio_is_owner");
  if (data !== true || ownershipError) {
    await client.auth.signOut({ scope: "local" });
    return { error: "This account does not have access to the dashboard." };
  }
  redirect("/admin/");
}

export async function signOut() {
  const client = await sessionSupabase();
  if (client) await client.auth.signOut({ scope: "local" });
  redirect("/admin/");
}

export async function createProject(_last: ActionState, form: FormData): Promise<ActionState> {
  const { client } = await requirePortfolioOwner();
  const title = z.string().min(1).max(100).safeParse(field(form, "title"));
  if (!title.success) return { error: "Enter a project title of 1 to 100 characters." };
  const content: ProjectContent = {
    title: title.data, category: "", summary: "", story: [], technologies: [],
    cover: null, screenshots: [], videoUrl: "", liveUrl: "", repositoryUrl: "", mediaNote: "",
  };
  const stem = title.data.normalize("NFKD").toLowerCase().replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80).replace(/-$/, "") || "project";
  let response = await client.rpc("portfolio_create_project", { p_slug: stem, p_content: content });
  if (response.error?.code === "23505") {
    response = await client.rpc("portfolio_create_project", {
      p_slug: `${stem}-${randomUUID().slice(0, 8)}`, p_content: content,
    });
  }
  if (response.error || typeof response.data !== "string") return { error: "Could not create the project. Try again." };
  revalidatePath("/admin");
  redirect(`/admin/projects/${response.data}/`);
}

export async function saveProject(id: string, _last: ActionState, form: FormData): Promise<ActionState> {
  const { client } = await requirePortfolioOwner();
  const revision = z.uuid().safeParse(field(form, "revision"));
  if (!revision.success || !z.uuid().safeParse(id).success) return { error: "Reload the editor and try again." };

  const mode = field(form, "intent");
  if (mode === "unpublish") {
    const { error } = await client.rpc("portfolio_unpublish_project", { p_id: id, p_expected_revision: revision.data });
    if (error) return writeError(error);
    refreshPublicProjects();
    revalidatePath("/admin");
    return { message: "Unpublished. Your saved draft is still available.", revision: revision.data, status: "Draft" };
  }

  if (!["save", "preview", "publish"].includes(mode)) return { error: "Choose a save action." };
  const content = projectContentSchema.safeParse({
    title: field(form, "title"),
    category: field(form, "category"),
    summary: field(form, "summary"),
    story: textToWriteUp(field(form, "writeUp")),
    technologies: [...new Set(field(form, "technologies").split(/[\n,]/).map((entry) => entry.trim()).filter(Boolean))],
    cover: parseJson(field(form, "cover")),
    screenshots: parseJson(field(form, "screenshots")),
    videoUrl: field(form, "videoUrl"),
    liveUrl: field(form, "liveUrl"),
    repositoryUrl: field(form, "repositoryUrl"),
    mediaNote: field(form, "mediaNote"),
  });
  if (!content.success) {
    const issue = content.error.issues[0];
    return { error: `${String(issue.path[0] ?? "Project")}: ${issue.message}` };
  }

  const { data, error } = await client.rpc("portfolio_write_project", {
    p_id: id, p_expected_revision: revision.data, p_content: content.data, p_publish: mode === "publish",
  });
  if (error) return writeError(error);
  if (typeof data !== "string") return { error: "The server did not return a saved revision. Reload the editor." };
  revalidatePath("/admin");

  if (mode === "preview") redirect(`/admin/projects/${id}/preview/`);
  if (mode === "publish") {
    refreshPublicProjects();
    return { message: "Published. The live project and featured gallery are up to date.", revision: data, status: "Published" };
  }

  const snapshot = await client.from("portfolio_published").select("draft_revision")
    .eq("project_id", id).maybeSingle();
  const status = snapshot.error ? undefined : !snapshot.data ? "Draft" :
    snapshot.data.draft_revision === data ? "Published" : "Published with draft changes";
  return { message: "Draft saved.", revision: data, status };
}

export async function saveFeatured(_last: ActionState, form: FormData): Promise<ActionState> {
  const { client } = await requirePortfolioOwner();
  const selected = z.array(z.uuid()).max(3).safeParse(parseJson(field(form, "featured")));
  const revision = z.number().int().nonnegative().safeParse(Number(field(form, "orderVersion")));
  if (!selected.success || !revision.success) return { error: "Choose up to three published projects and try again." };
  const { data, error } = await client.rpc("portfolio_set_featured", {
    p_ids: selected.data, p_expected_revision: revision.data,
  });
  if (error) return writeError(error);
  if (typeof data !== "number") return { error: "The server did not return a saved order. Reload the dashboard." };
  revalidatePath("/admin");
  revalidatePath("/");
  return { message: "Homepage order saved.", orderVersion: data };
}
