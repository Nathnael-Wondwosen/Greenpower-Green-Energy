import { NextResponse } from "next/server";

interface RfqPayload {
  companyName?: string;
  contactName?: string;
  email?: string;
  phone?: string;
  country?: string;
  commodity?: string;
  quantityMt?: string;
  incoterm?: string;
  packaging?: string;
  destinationPort?: string;
  notes?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as RfqPayload;

    const contactName = body.contactName?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const commodity = body.commodity?.trim() ?? "";
    const quantityMt = body.quantityMt?.trim() ?? "";

    if (!contactName || !email || !commodity) {
      return NextResponse.json(
        {
          error:
            "Please provide your name, email address, and target commodity.",
        },
        { status: 400 }
      );
    }

    const referenceId = `GP-${Date.now().toString().slice(-6)}`;

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        receivedAt: new Date().toISOString(),
        summary: {
          companyName: body.companyName?.trim() || "International Buyer",
          contactName,
          email,
          phone: body.phone?.trim() || "",
          country: body.country?.trim() || "",
          commodity,
          quantityMt: quantityMt || "To be confirmed",
          incoterm: body.incoterm?.trim() || "FOB Djibouti",
          packaging: body.packaging?.trim() || "50 kg PP Bags",
          destinationPort: body.destinationPort?.trim() || "TBD",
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
