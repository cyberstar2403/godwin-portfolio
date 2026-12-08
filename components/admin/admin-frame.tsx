import Link from "next/link";
import type { ReactNode } from "react";
import { signOut } from "@/app/admin/actions";

export function AdminFrame({ children, canSignOut = false }: { children: ReactNode; canSignOut?: boolean }) {
  return (
    <div className="admin-shell">
      <header className="admin-header admin-width">
        <Link className="admin-brand" href="/admin/">Project dashboard</Link>
        <nav aria-label="Dashboard navigation">
          <Link href="/">View portfolio</Link>
          {canSignOut && <form action={signOut}><button className="admin-button" type="submit">Sign out</button></form>}
        </nav>
      </header>
      <main className="admin-width admin-main" id="main-content">{children}</main>
    </div>
  );
}
