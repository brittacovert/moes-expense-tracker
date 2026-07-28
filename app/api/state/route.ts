import { env } from "cloudflare:workers";

const seed = {
  weekStartsOn: 1, selectedWeek: "2026-07-27", cash: 2305, income: 1138.75,
  bills: [], purchases: [], goals: []
};

async function ensureTable() {
  await env.DB.prepare(`CREATE TABLE IF NOT EXISTS app_state (
    id INTEGER PRIMARY KEY,
    value TEXT NOT NULL,
    updated_at TEXT NOT NULL
  )`).run();
}

export async function GET() {
  await ensureTable();
  const row = await env.DB.prepare("SELECT value FROM app_state WHERE id = 1").first<{ value: string }>();
  return Response.json({ state: row ? JSON.parse(row.value) : seed });
}

export async function POST(request: Request) {
  const body = await request.json() as { state?: unknown };
  if (!body.state) return Response.json({ error: "state is required" }, { status: 400 });
  await ensureTable();
  await env.DB.prepare(`INSERT INTO app_state (id, value, updated_at) VALUES (1, ?, ?)
    ON CONFLICT(id) DO UPDATE SET value = excluded.value, updated_at = excluded.updated_at`)
    .bind(JSON.stringify(body.state), new Date().toISOString()).run();
  return Response.json({ ok: true });
}
