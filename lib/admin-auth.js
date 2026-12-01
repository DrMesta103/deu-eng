import { redirect } from "next/navigation";
import { auth } from "@/auth";

const staffRoles = new Set(["ADMIN", "EDITOR"]);

export async function requireStaffPageSession() {
  const session = await auth();

  if (!session?.user?.role || !staffRoles.has(session.user.role)) {
    redirect("/admin/login");
  }

  return session;
}

export async function requireAdminPageSession() {
  const session = await requireStaffPageSession();

  if (session.user.role !== "ADMIN") {
    redirect("/admin");
  }

  return session;
}

export async function requireStaffActionSession() {
  const session = await auth();

  if (!session?.user?.role || !staffRoles.has(session.user.role)) {
    throw new Error("UNAUTHORIZED");
  }

  return session;
}

export async function requireAdminActionSession() {
  const session = await requireStaffActionSession();

  if (session.user.role !== "ADMIN") {
    throw new Error("FORBIDDEN");
  }

  return session;
}
