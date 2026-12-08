import { NextResponse } from "next/server";
import ExcelJS from "exceljs";
import { getVerifiedAdminContext } from "@/lib/auth/admin-auth";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import { sanitizeCsvCell } from "@/lib/utils";

export async function GET(request: Request) {
  const adminCtx = await getVerifiedAdminContext();
  if (!adminCtx) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createAdminSupabaseClient();
  if (!supabase) {
    return NextResponse.json({ error: "Database unavailable" }, { status: 503 });
  }

  const { searchParams } = new URL(request.url);
  const format = searchParams.get("format") === "xlsx" ? "xlsx" : "csv";
  const status = searchParams.get("status")?.trim() || "";
  const source = searchParams.get("source")?.trim() || "";

  let query = supabase
    .from("leads")
    .select(
      "id, full_name, email, phone_or_whatsapp, company_name, designation, role_category, primary_source, status, pilot_interested, is_qualified, communication_consented, tags, next_follow_up_at, utm_source, created_at"
    )
    .order("created_at", { ascending: false })
    .limit(5000);

  if (status) query = query.eq("status", status);
  if (source) query = query.eq("primary_source", source);

  const { data: leads, error } = await query;
  if (error) {
    return NextResponse.json({ error: "Export query failed" }, { status: 500 });
  }

  const rows = leads || [];

  if (format === "xlsx") {
    const workbook = new ExcelJS.Workbook();
    workbook.creator = "Pre-Launch Admin CRM";
    workbook.created = new Date();
    const sheet = workbook.addWorksheet("Leads");

    sheet.columns = [
      { header: "Lead ID", key: "id", width: 36 },
      { header: "Full Name", key: "full_name", width: 24 },
      { header: "Email", key: "email", width: 28 },
      { header: "Phone / WhatsApp", key: "phone_or_whatsapp", width: 20 },
      { header: "Company", key: "company_name", width: 24 },
      { header: "Role / Designation", key: "role_category", width: 22 },
      { header: "Source", key: "primary_source", width: 16 },
      { header: "Status", key: "status", width: 22 },
      { header: "Pilot Interest", key: "pilot_interested", width: 14 },
      { header: "Qualified", key: "is_qualified", width: 12 },
      { header: "Consent", key: "communication_consented", width: 12 },
      { header: "Tags", key: "tags", width: 28 },
      { header: "Next Follow-up", key: "next_follow_up_at", width: 20 },
      { header: "UTM Source", key: "utm_source", width: 16 },
      { header: "Created At", key: "created_at", width: 22 },
    ];

    for (const lead of rows) {
      sheet.addRow({
        ...lead,
        role_category: lead.role_category || lead.designation || "",
        tags: Array.isArray(lead.tags) ? lead.tags.join(", ") : "",
      });
    }

    sheet.getRow(1).font = { bold: true };
    const buffer = await workbook.xlsx.writeBuffer();

    return new NextResponse(Buffer.from(buffer), {
      status: 200,
      headers: {
        "Content-Type":
          "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        "Content-Disposition": `attachment; filename="prelaunch-leads-${new Date().toISOString().slice(0, 10)}.xlsx"`,
      },
    });
  }

  const headers = [
    "ID",
    "Full Name",
    "Email",
    "Phone / WhatsApp",
    "Company",
    "Role / Designation",
    "Source",
    "Status",
    "Pilot Interested",
    "Qualified",
    "Communication Consented",
    "Tags",
    "Next Follow-up",
    "UTM Source",
    "Created At",
  ];

  const csvLines = [
    headers.map(sanitizeCsvCell).join(","),
    ...rows.map((r) =>
      [
        r.id,
        r.full_name,
        r.email,
        r.phone_or_whatsapp,
        r.company_name,
        r.role_category || r.designation,
        r.primary_source,
        r.status,
        r.pilot_interested ? "Yes" : "No",
        r.is_qualified ? "Yes" : "No",
        r.communication_consented ? "Yes" : "No",
        Array.isArray(r.tags) ? r.tags.join("; ") : "",
        r.next_follow_up_at,
        r.utm_source,
        r.created_at,
      ]
        .map(sanitizeCsvCell)
        .join(",")
    ),
  ];

  return new NextResponse(csvLines.join("\r\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="prelaunch-leads-${new Date().toISOString().slice(0, 10)}.csv"`,
    },
  });
}
