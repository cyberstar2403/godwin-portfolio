import Link from "next/link";
import { AdminFrame } from "@/components/admin/admin-frame";
import { NewProjectForm } from "@/components/admin/account-forms";
import { requirePortfolioOwner } from "@/lib/supabase/server";

export default async function Page() {
  await requirePortfolioOwner();
  return (
    <AdminFrame canSignOut>
      <Link href="/admin/" className="admin-back">Back to projects</Link>
      <NewProjectForm />
    </AdminFrame>
  );
}
