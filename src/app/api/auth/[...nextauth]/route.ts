import type { NextRequest } from "next/server";
import { handlers, isAdminConfigured } from "@/lib/auth";

function unavailable() {
  return Response.json({ error: "Staff sign-in is temporarily unavailable." }, { status: 503 });
}

export async function GET(request: NextRequest) {
  return isAdminConfigured() ? handlers.GET(request) : unavailable();
}

export async function POST(request: NextRequest) {
  return isAdminConfigured() ? handlers.POST(request) : unavailable();
}
