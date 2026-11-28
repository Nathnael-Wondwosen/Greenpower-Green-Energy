import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import {
  deleteRfqInquiry,
  isDatabaseConfigured,
  listRfqInquiries,
  updateRfqStatus,
  type RfqStatus,
} from "@/lib/db";
import { isSmtpConfigured } from "@/lib/email";

const VALID_STATUSES: RfqStatus[] = ["new", "quoted", "in_progress", "closed"];

export async function GET() {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const dbConfigured = isDatabaseConfigured();
  const smtpConfigured = isSmtpConfigured();

  if (!dbConfigured) {
    return NextResponse.json({
      dbConfigured,
      smtpConfigured,
      inquiries: [],
    });
  }

  try {
    const inquiries = await listRfqInquiries();
    return NextResponse.json({
      dbConfigured,
      smtpConfigured,
      inquiries,
    });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to load inquiries";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as { id?: number; status?: RfqStatus };
    const id = Number(body.id);
    const status = body.status;

    if (!Number.isInteger(id) || !status || !VALID_STATUSES.includes(status)) {
      return NextResponse.json(
        { error: "Invalid inquiry ID or status." },
        { status: 400 }
      );
    }

    const updated = await updateRfqStatus(id, status);
    if (!updated) {
      return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true, inquiry: updated });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to update status";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));
    if (!Number.isInteger(id)) {
      return NextResponse.json({ error: "Invalid inquiry ID." }, { status: 400 });
    }

    const deleted = await deleteRfqInquiry(id);
    if (!deleted) {
      return NextResponse.json({ error: "Inquiry not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Failed to delete inquiry";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
