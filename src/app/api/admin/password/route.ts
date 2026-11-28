import { NextResponse } from "next/server";
import {
  isAdminAuthenticated,
  updateAdminPassword,
  verifyAdminPassword,
} from "@/lib/admin-auth";

export async function POST(request: Request) {
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = (await request.json()) as {
      currentPassword?: string;
      newPassword?: string;
    };
    const currentPassword = body.currentPassword ?? "";
    const newPassword = body.newPassword?.trim() ?? "";

    if (!currentPassword || newPassword.length < 6) {
      return NextResponse.json(
        {
          error:
            "Provide your current password and a new password (at least 6 characters).",
        },
        { status: 400 }
      );
    }

    const { ok } = await verifyAdminPassword(currentPassword);
    if (!ok) {
      return NextResponse.json(
        { error: "Current password is incorrect." },
        { status: 401 }
      );
    }

    await updateAdminPassword(newPassword);
    return NextResponse.json({ ok: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unable to update password.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
