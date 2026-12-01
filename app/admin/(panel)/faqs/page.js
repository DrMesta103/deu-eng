import { AdminShell } from "@/components/admin/admin-shell";
import { FaqsManager } from "@/components/admin/faqs-manager";
import { requireStaffPageSession } from "@/lib/admin-auth";
import { getAdminFaqsData } from "@/lib/admin-data";

export const dynamic = "force-dynamic";

export default async function AdminFaqsPage() {
  const [session, rows] = await Promise.all([
    requireStaffPageSession(),
    getAdminFaqsData(),
  ]);

  return (
    <AdminShell
      title="FAQ"
      description="Manage frequently asked questions displayed on the landing page and FAQ page."
      activePath="/admin/faqs"
      user={session.user}
    >
      <FaqsManager rows={rows} />
    </AdminShell>
  );
}
