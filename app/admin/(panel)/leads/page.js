import { AdminShell } from "@/components/admin/admin-shell";
import { LeadsManager } from "@/components/admin/leads-manager";
import { requireStaffPageSession } from "@/lib/admin-auth";
import { getAdminLeadsData } from "@/lib/admin-data";

export const dynamic = "force-dynamic";

export default async function AdminLeadsPage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const [session, data] = await Promise.all([
    requireStaffPageSession(),
    getAdminLeadsData(resolvedSearchParams),
  ]);

  return (
    <AdminShell
      title="Leads"
      description="Review contact inquiries and placement test requests from the public website."
      activePath="/admin/leads"
      user={session.user}
    >
      <LeadsManager data={data} />
    </AdminShell>
  );
}
