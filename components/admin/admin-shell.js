import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { LogoutForm } from "@/components/admin/logout-form";

export function AdminShell({ title, description, activePath, user, children, compactSidebar = false }) {
  return (
    <div className="min-h-screen bg-brand-light text-slate-900">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-6 p-4 lg:flex-row">
        <AdminSidebar
          activePath={activePath}
          user={user}
          compactDefault={compactSidebar}
          logoutSlot={<LogoutForm compact={compactSidebar} />}
        />

        <main className="min-w-0 flex-1">
          <header className="mb-6 rounded-[1.75rem] border border-slate-200/80 bg-white px-6 py-5 shadow-xs">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-brand-purple">
                  Admin Workspace
                </p>
                <h1 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  {title}
                </h1>
                {description ? (
                  <p className="mt-1 max-w-2xl text-sm text-slate-500">{description}</p>
                ) : null}
              </div>
              <div className="inline-flex items-center gap-2 self-start rounded-full border border-slate-200 bg-slate-50 px-3.5 py-1.5 text-xs font-semibold text-slate-600 md:self-auto">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>{user?.email ?? "admin@engel-akademie.at"}</span>
              </div>
            </div>
          </header>

          <div>{children}</div>
        </main>
      </div>
    </div>
  );
}
