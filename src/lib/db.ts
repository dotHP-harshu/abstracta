import { createClient, type Client } from "@libsql/client";
import "dotenv/config";

let client: Client | null = null;
let schemaReady = false;

function getClient(): Client {
  if (!client) {
    const url = process.env.TURSO_DATABASE_URL || "file:local.db";
    const authToken = process.env.TURSO_AUTH_TOKEN;
    client = createClient(
      authToken ? { url, authToken } : { url },
    );
  }
  return client;
}

async function ensureSchema(): Promise<Client> {
  const db = getClient();
  if (schemaReady) return db;

  await db.execute(`
    CREATE TABLE IF NOT EXISTS entries (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      difficulty TEXT NOT NULL,
      estimated_time TEXT NOT NULL,
      drawing_rule TEXT NOT NULL,
      steps TEXT NOT NULL,
      image_prompt TEXT NOT NULL,
      negative_prompt TEXT,
      style_preset TEXT,
      reference_image_url TEXT,
      user_image_url TEXT,
      notes TEXT,
      rating INTEGER,
      duration_spent INTEGER,
      completed_at TEXT NOT NULL,
      created_at TEXT NOT NULL
    );
  `);

  schemaReady = true;
  return db;
}

export interface EntryRow {
  id: string;
  title: string;
  difficulty: string;
  estimated_time: string;
  drawing_rule: string;
  steps: string; // JSON-stringified string[]
  image_prompt: string;
  negative_prompt?: string | null;
  style_preset?: string | null;
  reference_image_url?: string | null;
  user_image_url?: string | null;
  notes?: string | null;
  rating?: number | null;
  duration_spent?: number | null;
  completed_at: string;
  created_at: string;
}

export async function listEntries(): Promise<EntryRow[]> {
  const db = await ensureSchema();
  const result = await db.execute(
    "SELECT * FROM entries ORDER BY completed_at DESC, created_at DESC",
  );
  return result.rows as unknown as EntryRow[];
}

export async function insertEntry(row: EntryRow): Promise<void> {
  const db = await ensureSchema();
  await db.execute({
    sql: `INSERT INTO entries (
            id, title, difficulty, estimated_time, drawing_rule, steps,
            image_prompt, negative_prompt, style_preset,
            reference_image_url, user_image_url, notes, rating,
            duration_spent, completed_at, created_at
          ) VALUES (
            ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?
          )`,
    args: [
      row.id,
      row.title,
      row.difficulty,
      row.estimated_time,
      row.drawing_rule,
      row.steps,
      row.image_prompt,
      row.negative_prompt ?? null,
      row.style_preset ?? null,
      row.reference_image_url ?? null,
      row.user_image_url ?? null,
      row.notes ?? null,
      row.rating ?? null,
      row.duration_spent ?? null,
      row.completed_at,
      row.created_at,
    ],
  });
}

export async function deleteEntry(id: string): Promise<void> {
  const db = await ensureSchema();
  await db.execute({ sql: "DELETE FROM entries WHERE id = ?", args: [id] });
}

export async function getEntry(id: string): Promise<EntryRow | null> {
  const db = await ensureSchema();
  const result = await db.execute({
    sql: "SELECT * FROM entries WHERE id = ?",
    args: [id],
  });
  const row = result.rows[0] as unknown as EntryRow | undefined;
  return row ?? null;
}
