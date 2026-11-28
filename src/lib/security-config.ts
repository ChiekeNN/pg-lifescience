import { z } from "zod";

type Environment = Record<string, string | undefined>;

/** The session signing secret must never fall back to a public value. */
export function getAuthSecret(env: Environment): string {
  const secret = env.AUTH_SECRET;
  if (!secret || secret.trim().length < 32) {
    throw new Error("AUTH_SECRET must be a unique secret of at least 32 characters.");
  }
  return secret;
}

/** Return initial admin credentials only when explicitly and safely configured. */
export function getInitialAdminCredentials(env: Environment): { email: string; password: string } | null {
  const email = env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = env.ADMIN_PASSWORD;

  if (
    !email ||
    !z.email().safeParse(email).success ||
    !password?.trim() ||
    password.length < 12 ||
    password === "PGLS-Admin-2024"
  ) {
    return null;
  }

  return { email, password };
}
