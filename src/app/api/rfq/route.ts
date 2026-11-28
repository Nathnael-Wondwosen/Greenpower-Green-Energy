import { NextResponse } from "next/server";
import {
  insertRfqInquiry,
  isDatabaseConfigured,
  type NewRfqInput,
} from "@/lib/db";
import {
  isSmtpConfigured,
  sendRfqNotificationEmail,
} from "@/lib/email";

interface RfqPayload {
  companyName?: string;
  contactName?: string;
  email?: string;
  phone?: string;
  commodity?: string;
  quantityMt?: string;
  incoterm?: string;
  packaging?: string;
  destinationPort?: string;
  notes?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RfqPayload;

    const contactName = body.contactName?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const commodity = body.commodity?.trim() ?? "";

    if (!contactName || !email || !commodity) {
      return NextResponse.json(
        {
          error:
            "Please provide your name, email address, and target commodity.",
        },
        { status: 400 }
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const referenceId = `GP-${Date.now().toString().slice(-6)}`;

    const rfq: NewRfqInput = {
      referenceId,
      contactName,
      companyName: body.companyName?.trim() || "",
      email,
      phone: body.phone?.trim() || "",
      commodity,
      quantityMt: body.quantityMt?.trim() || "To be confirmed",
      incoterm: body.incoterm?.trim() || "FOB Djibouti",
      packaging: body.packaging?.trim() || "50 kg PP Bags",
      destinationPort: body.destinationPort?.trim() || "",
      notes: body.notes?.trim() || "",
    };

    const dbConfigured = isDatabaseConfigured();
    const smtpConfigured = isSmtpConfigured();

    let savedToDb = false;
    let dbError: string | undefined;
    let emailSent = false;
    let emailError: string | undefined;

    const [dbRes, emailRes] = await Promise.allSettled([
      dbConfigured ? insertRfqInquiry(rfq) : Promise.resolve(null),
      smtpConfigured
        ? sendRfqNotificationEmail(rfq)
        : Promise.resolve({ sent: false, error: "SMTP not configured" }),
    ]);

    if (dbConfigured) {
      if (dbRes.status === "fulfilled" && dbRes.value) {
        savedToDb = true;
      } else if (dbRes.status === "rejected") {
        dbError =
          dbRes.reason instanceof Error
            ? dbRes.reason.message
            : "Database write failed";
        console.error("[RFQ DB Error]", dbError);
      }
    }

    if (smtpConfigured) {
      if (emailRes.status === "fulfilled") {
        emailSent = emailRes.value.sent;
        emailError = emailRes.value.error;
      } else {
        emailError =
          emailRes.reason instanceof Error
            ? emailRes.reason.message
            : "Email delivery failed";
      }
      if (!emailSent && emailError) {
        console.error("[RFQ Email Error]", emailError);
      }
    }

    if ((dbConfigured || smtpConfigured) && !savedToDb && !emailSent) {
      return NextResponse.json(
        {
          error:
            "We could not record your inquiry right now. Please contact us directly via WhatsApp or email.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        receivedAt: new Date().toISOString(),
        savedToDb,
        emailSent,
        summary: {
          companyName: rfq.companyName || "International Buyer",
          contactName: rfq.contactName,
          email: rfq.email,
          phone: rfq.phone,
          commodity: rfq.commodity,
          quantityMt: rfq.quantityMt,
          incoterm: rfq.incoterm,
          packaging: rfq.packaging,
          destinationPort: rfq.destinationPort || "TBD",
        },
      },
      { status: 201 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}
