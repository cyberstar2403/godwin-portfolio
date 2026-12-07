"use client";

import { useActionState, useState } from "react";
import { createProject, signIn } from "@/app/admin/actions";
import { AdminFeedback } from "@/components/admin/feedback";

export function SignInForm({ denied }: { denied: boolean }) {
  const [state, action, pending] = useActionState(signIn, {});
  const [email, setEmail] = useState("");

  return (
    <form className="admin-panel admin-form admin-narrow" action={action}>
      <h1>Owner sign-in</h1>
      <p>Use the email and password for your designated Supabase account.</p>
      <AdminFeedback error={state.error ?? (denied ? "This account does not have access to the dashboard." : undefined)} />
      <label>Email <input name="email" type="email" value={email} onChange={(event) => setEmail(event.target.value)} autoComplete="username" required /></label>
      <label>Password <input name="password" type="password" autoComplete="current-password" required /></label>
      <button className="admin-button admin-primary" type="submit" disabled={pending}>{pending ? "Signing in…" : "Sign in"}</button>
    </form>
  );
}

export function NewProjectForm() {
  const [state, action, pending] = useActionState(createProject, {});
  const [title, setTitle] = useState("");

  return (
    <form className="admin-panel admin-form admin-narrow" action={action}>
      <h1>New project</h1>
      <p>The title sets the project URL. You can change the title later and keep that URL.</p>
      <label>Project title <input name="title" value={title} onChange={(event) => setTitle(event.target.value)} maxLength={100} required /></label>
      <AdminFeedback error={state.error} />
      <button className="admin-button admin-primary" type="submit" disabled={pending}>{pending ? "Creating…" : "Create draft"}</button>
    </form>
  );
}
