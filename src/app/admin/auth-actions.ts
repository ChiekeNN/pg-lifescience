"use server";

import { redirect } from "next/navigation";
import { isAdminConfigured, signOut } from "@/lib/auth";

export async function signOutAction() {
  if (!isAdminConfigured()) redirect("/admin/login");
  await signOut({ redirectTo: "/admin/login" });
}
