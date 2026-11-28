import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";

/** Server-side guard for every admin route and server action. */
export async function requireAdmin() {
  const session = await auth();
  if (!session?.user) {
    redirect("/admin/login");
  }
  return session.user;
}
