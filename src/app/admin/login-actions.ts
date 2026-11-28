"use server";

import { AuthError } from "next-auth";
import { isAdminConfigured, signIn } from "@/lib/auth";
import { ensureSeedData } from "@/lib/seed";

export type LoginState = { error: string | null };

export async function loginAction(
  _prevState: LoginState,
  formData: FormData,
): Promise<LoginState> {
  if (!isAdminConfigured()) {
    return { error: "Staff sign-in is temporarily unavailable." };
  }
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) {
    return { error: "Please enter your email address and password." };
  }

  try {
    await ensureSeedData();
    await signIn("credentials", { email, password, redirectTo: "/admin" });
    return { error: null };
  } catch (error) {
    if (error instanceof AuthError) {
      return { error: "Those credentials were not recognised. Please try again." };
    }
    throw error;
  }
}
