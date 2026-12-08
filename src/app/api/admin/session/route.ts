import { NextResponse } from "next/server";
import { getVerifiedAdminContext } from "@/lib/auth/admin-auth";

export async function GET() {
  const adminCtx = await getVerifiedAdminContext();
  if (!adminCtx) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  return NextResponse.json({
    admin: adminCtx.adminAccount,
  });
}
