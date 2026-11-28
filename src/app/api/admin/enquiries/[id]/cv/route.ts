import { NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { getDb } from "@/db";
import { enquiries } from "@/db/schema";
import { auth } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const session = await auth();
  if (!session?.user) {
    return new NextResponse("Unauthorized", { status: 401 });
  }

  const { id } = await params;
  const numericId = Number(id);
  if (!numericId) return new NextResponse("Not found", { status: 404 });

  const rows = await getDb().select().from(enquiries).where(eq(enquiries.id, numericId)).limit(1);
  const row = rows[0];

  if (!row || !row.cvData || !row.cvName) {
    return new NextResponse("Not found", { status: 404 });
  }

  const data = Buffer.isBuffer(row.cvData)
    ? row.cvData
    : Buffer.from(row.cvData as unknown as ArrayBuffer);

  return new NextResponse(new Uint8Array(data), {
    headers: {
      "Content-Type": row.cvType ?? "application/octet-stream",
      "Content-Disposition": `attachment; filename="${row.cvName.replace(/"/g, "")}"`,
      "Content-Length": String(data.length),
      "Cache-Control": "no-store",
    },
  });
}
