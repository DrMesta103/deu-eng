import { AdminShell } from "@/components/admin/admin-shell";
import { CoursesManager } from "@/components/admin/courses-manager";
import { requireStaffPageSession } from "@/lib/admin-auth";
import { getAdminCoursesData } from "@/lib/admin-data";

export const dynamic = "force-dynamic";

export default async function AdminCoursesPage() {
  const [session, rows] = await Promise.all([
    requireStaffPageSession(),
    getAdminCoursesData(),
  ]);

  return (
    <AdminShell
      title="Courses"
      description="Create, edit, and publish bilingual German courses for the public site and student portal."
      activePath="/admin/courses"
      user={session.user}
    >
      <CoursesManager rows={rows} />
    </AdminShell>
  );
}
