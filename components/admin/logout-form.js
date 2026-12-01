import { signOut } from "@/auth";

export function LogoutForm({ compact = false }) {
  async function logoutAction() {
    "use server";
    await signOut({ redirectTo: "/admin/login" });
  }

  return (
    <form action={logoutAction}>
      <button
        type="submit"
        title="Log out"
        className={
          compact
            ? "flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
            : "rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
        }
      >
        {compact ? "Out" : "Log out"}
      </button>
    </form>
  );
}
