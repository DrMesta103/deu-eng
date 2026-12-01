import { AdminShell } from "@/components/admin/admin-shell";
import { PostsManager } from "@/components/admin/posts-manager";
import { requireStaffPageSession } from "@/lib/admin-auth";
import { getAdminPostsData } from "@/lib/admin-data";

export const dynamic = "force-dynamic";

export default async function AdminPostsPage() {
  const [session, rows] = await Promise.all([
    requireStaffPageSession(),
    getAdminPostsData(),
  ]);

  return (
    <AdminShell
      title="Blog Posts"
      description="Write and publish bilingual study tips, Austria guides, and exam articles."
      activePath="/admin/posts"
      user={session.user}
    >
      <PostsManager rows={rows} />
    </AdminShell>
  );
}
