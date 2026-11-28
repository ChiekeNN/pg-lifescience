import { LoginForm } from "@/app/admin/login/LoginForm";
import { ensureSeedData } from "@/lib/seed";
import { isAdminConfigured } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminLoginPage() {
  if (!isAdminConfigured()) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-ink-950 px-5 py-16">
        <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/5 p-9">
          <p className="eyebrow-light">PG Life Sciences</p>
          <h1 className="mt-4 font-display text-[2rem] leading-tight text-white">Staff sign-in unavailable</h1>
          <p className="mt-3 text-[0.92rem] text-white/70">
            Staff access is temporarily unavailable. Please contact the site administrator.
          </p>
        </div>
      </div>
    );
  }

  // Makes sure the seeded staff account exists before the first sign-in.
  await ensureSeedData();
  return <LoginForm />;
}
