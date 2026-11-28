import { neon } from "@neondatabase/serverless";

export type RfqStatus = "new" | "quoted" | "in_progress" | "closed";

export interface RfqInquiryRow {
  id: number;
  reference_id: string;
  contact_name: string;
  company_name: string;
  email: string;
  phone: string;
  commodity: string;
  quantity_mt: string;
  incoterm: string;
  packaging: string;
  destination_port: string;
  notes: string;
  status: RfqStatus;
  created_at: string;
}

export interface NewRfqInput {
  referenceId: string;
  contactName: string;
  companyName: string;
  email: string;
  phone: string;
  commodity: string;
  quantityMt: string;
  incoterm: string;
  packaging: string;
  destinationPort: string;
  notes: string;
}

let schemaReady: Promise<void> | null = null;

function getSql() {
  const url = process.env.DATABASE_URL;
  if (!url) {
    throw new Error("DATABASE_URL is not configured.");
  }
  return neon(url);
}

export function isDatabaseConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

async function ensureSchema() {
  if (!schemaReady) {
    schemaReady = (async () => {
      const sql = getSql();
      await sql`
        CREATE TABLE IF NOT EXISTS rfq_inquiries (
          id SERIAL PRIMARY KEY,
          reference_id TEXT NOT NULL UNIQUE,
          contact_name TEXT NOT NULL,
          company_name TEXT NOT NULL DEFAULT '',
          email TEXT NOT NULL,
          phone TEXT NOT NULL DEFAULT '',
          commodity TEXT NOT NULL,
          quantity_mt TEXT NOT NULL DEFAULT '',
          incoterm TEXT NOT NULL DEFAULT 'FOB Djibouti',
          packaging TEXT NOT NULL DEFAULT '50 kg PP Bags',
          destination_port TEXT NOT NULL DEFAULT '',
          notes TEXT NOT NULL DEFAULT '',
          status TEXT NOT NULL DEFAULT 'new',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE TABLE IF NOT EXISTS admin_settings (
          key TEXT PRIMARY KEY,
          value TEXT NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
    })().catch((err) => {
      schemaReady = null;
      throw err;
    });
  }
  return schemaReady;
}

export async function insertRfqInquiry(
  input: NewRfqInput
): Promise<RfqInquiryRow> {
  await ensureSchema();
  const sql = getSql();
  const rows = await sql`
    INSERT INTO rfq_inquiries (
      reference_id,
      contact_name,
      company_name,
      email,
      phone,
      commodity,
      quantity_mt,
      incoterm,
      packaging,
      destination_port,
      notes
    )
    VALUES (
      ${input.referenceId},
      ${input.contactName},
      ${input.companyName},
      ${input.email},
      ${input.phone},
      ${input.commodity},
      ${input.quantityMt},
      ${input.incoterm},
      ${input.packaging},
      ${input.destinationPort},
      ${input.notes}
    )
    RETURNING *
  `;
  return rows[0] as RfqInquiryRow;
}

export async function listRfqInquiries(): Promise<RfqInquiryRow[]> {
  await ensureSchema();
  const sql = getSql();
  const rows = await sql`
    SELECT * FROM rfq_inquiries
    ORDER BY created_at DESC
    LIMIT 250
  `;
  return rows as RfqInquiryRow[];
}

export async function updateRfqStatus(
  id: number,
  status: RfqStatus
): Promise<RfqInquiryRow | null> {
  await ensureSchema();
  const sql = getSql();
  const rows = await sql`
    UPDATE rfq_inquiries
    SET status = ${status}
    WHERE id = ${id}
    RETURNING *
  `;
  return (rows[0] as RfqInquiryRow) ?? null;
}

export async function deleteRfqInquiry(id: number): Promise<boolean> {
  await ensureSchema();
  const sql = getSql();
  const rows = await sql`
    DELETE FROM rfq_inquiries
    WHERE id = ${id}
    RETURNING id
  `;
  return rows.length > 0;
}

export async function getAdminSetting(key: string): Promise<string | null> {
  await ensureSchema();
  const sql = getSql();
  const rows = await sql`
    SELECT value FROM admin_settings WHERE key = ${key} LIMIT 1
  `;
  return (rows[0] as { value: string } | undefined)?.value ?? null;
}

export async function setAdminSetting(key: string, value: string): Promise<void> {
  await ensureSchema();
  const sql = getSql();
  await sql`
    INSERT INTO admin_settings (key, value, updated_at)
    VALUES (${key}, ${value}, NOW())
    ON CONFLICT (key)
    DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()
  `;
}
