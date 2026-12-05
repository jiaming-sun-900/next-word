// Anonymous like counter for Guess the Next Word.
// Stores one number. No IPs, cookies or identities are kept.
// GET  -> {"n": total}
// POST {"add": k} -> adds k (clamped to 1..50, so one request cannot jump the total) -> {"n": total}
const ORIGINS = ["https://jiaming-sun-900.github.io", "http://127.0.0.1:8765", "http://localhost:8765"];
const ID = "next-word";

export default {
  async fetch(req, env) {
    const origin = req.headers.get("Origin") || "";
    const cors = {
      "Access-Control-Allow-Origin": ORIGINS.includes(origin) ? origin : ORIGINS[0],
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin",
    };
    const json = (obj, status = 200) =>
      new Response(JSON.stringify(obj), { status, headers: { ...cors, "Content-Type": "application/json", "Cache-Control": "no-store" } });

    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (req.method === "GET") {
      const row = await env.DB.prepare("SELECT n FROM likes WHERE id = ?").bind(ID).first();
      return json({ n: row ? row.n : 0 });
    }
    if (req.method === "POST") {
      if (!ORIGINS.includes(origin)) return json({ error: "origin" }, 403);
      let add = 1;
      try { add = Number(JSON.parse(await req.text()).add); } catch (e) {}
      add = Math.max(1, Math.min(50, Math.floor(add) || 1));
      const row = await env.DB.prepare(
        "INSERT INTO likes (id, n) VALUES (?1, ?2) ON CONFLICT(id) DO UPDATE SET n = n + ?2 RETURNING n"
      ).bind(ID, add).first();
      return json({ n: row.n });
    }
    return json({ error: "method" }, 405);
  },
};
