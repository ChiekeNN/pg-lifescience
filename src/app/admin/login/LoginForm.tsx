"use client";

import { useActionState, useState } from "react";
import { loginAction, type LoginState } from "@/app/admin/login-actions";

export function LoginForm() {
  const [state, formAction, pending] = useActionState<LoginState, FormData>(
    loginAction,
    { error: null },
  );
  const [showPassword, setShowPassword] = useState(false);

  return (
    <main className="flex min-h-screen items-center justify-center bg-ink-950 px-5 py-16">
      <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/5 p-9">
        <p className="eyebrow-light">PG Life Sciences</p>
        <h1 className="mt-4 font-display text-[2rem] leading-tight text-white">Staff sign in</h1>
        <p className="mt-3 text-[0.92rem] text-white/60">
          Access enquiries, placements, testimonials and stat values.
        </p>

        <form action={formAction} className="mt-8 space-y-5">
          <div>
            <label
              htmlFor="admin-email"
              className="mb-2 block text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-white/60"
            >
              Email
            </label>
            <input
              id="admin-email"
              name="email"
              type="email"
              autoComplete="username"
              required
              className="w-full rounded-xl border border-white/15 bg-transparent px-4 py-3 text-[0.95rem] text-white outline-none transition-colors focus:border-accent-500"
            />
          </div>

          <div>
            <label
              htmlFor="admin-password"
              className="mb-2 block text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-white/60"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="admin-password"
                name="password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                required
                className="w-full rounded-xl border border-white/15 bg-transparent px-4 py-3 pr-20 text-[0.95rem] text-white outline-none transition-colors focus:border-accent-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword((value) => !value)}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full px-3 py-1 text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-accent-300 transition-colors hover:text-accent-400"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {state.error ? (
            <p className="rounded-xl bg-red-500/15 px-4 py-3 text-[0.85rem] text-red-200" role="alert">
              {state.error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={pending}
            className="w-full rounded-full bg-accent-600 px-6 py-3.5 text-[0.92rem] font-semibold text-white transition-colors duration-300 hover:bg-accent-700 disabled:opacity-60"
          >
            {pending ? "Signing in…" : "Sign in"}
          </button>
        </form>

        <p className="mt-8 border-t border-white/10 pt-6 text-[0.8rem] leading-relaxed text-white/45">
          Seeded credentials are created on first sign-in and can be changed with the{" "}
          <code className="text-accent-300">ADMIN_EMAIL</code> and{" "}
          <code className="text-accent-300">ADMIN_PASSWORD</code> environment variables.
        </p>
      </div>
    </main>
  );
}
