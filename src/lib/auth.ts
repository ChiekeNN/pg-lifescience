import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { eq } from "drizzle-orm";
import { getDb, isDatabaseConfigured } from "@/db";
import { users } from "@/db/schema";
import { verifyPassword } from "@/lib/password";
import { getAuthSecret, hasValidAuthSecret } from "@/lib/security-config";

export function isAdminConfigured(): boolean {
  return isDatabaseConfigured() && hasValidAuthSecret(process.env);
}

// NextAuth's configuration is evaluated only when staff authentication is used.
const nextAuth = NextAuth(() => ({
  trustHost: true,
  secret: getAuthSecret(process.env),
  session: { strategy: "jwt", maxAge: 60 * 60 * 8 },
  pages: { signIn: "/admin/login" },
  providers: [
    Credentials({
      name: "Admin credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!isAdminConfigured()) return null;
        const email = String(credentials?.email ?? "").trim().toLowerCase();
        const password = String(credentials?.password ?? "");
        if (!email || !password) return null;

        const rows = await getDb().select().from(users).where(eq(users.email, email)).limit(1);
        const user = rows[0];
        if (!user || !verifyPassword(password, user.passwordHash)) return null;

        return {
          id: user.id,
          name: user.name ?? "PG Life Sciences Admin",
          email: user.email,
          role: user.role ?? "admin",
        };
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.role = (user as { role?: string }).role ?? "admin";
        token.uid = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = (token.uid as string) ?? token.sub ?? "";
        session.user.role = (token.role as string) ?? "admin";
      }
      return session;
    },
  },
}));

export const { handlers, signIn, signOut } = nextAuth;

/** Never accept an admin session until both the database and secret are configured. */
export async function auth() {
  if (!isAdminConfigured()) return null;
  return nextAuth.auth();
}
