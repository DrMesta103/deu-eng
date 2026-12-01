import { AdminShell } from "@/components/admin/admin-shell";
import { TeachersManager } from "@/components/admin/teachers-manager";
import { requireStaffPageSession } from "@/lib/admin-auth";
import { getAdminTeachersData } from "@/lib/admin-data";

export const dynamic = "force-dynamic";

export default async function AdminTeachersPage() {
  const [session, rows] = await Promise.all([
    requireStaffPageSession(),
    getAdminTeachersData(),
  ]);

  return (
    <AdminShell
      title="Teachers"
      description="Manage native German instructors, profiles, and publication status."
      activePath="/admin/teachers"
      user={session.user}
    >
      <TeachersManager rows={rows} />
    </AdminShell>
  );
}
