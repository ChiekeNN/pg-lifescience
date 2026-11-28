import { LoginForm } from "@/app/admin/login/LoginForm";
import { ensureSeedData } from "@/lib/seed";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  // Makes sure the seeded staff account exists before the first sign-in.
  await ensureSeedData();
  return <LoginForm />;
}
