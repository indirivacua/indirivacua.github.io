// Fetches Google Scholar metrics through SerpApi and saves them to public/scholar.json.
// Usage: SERPAPI_KEY=... node scripts/scholar.mjs
import { writeFile } from "node:fs/promises";

const USER = process.env.SCHOLAR_USER || "2xtmWagAAAAJ";
const SERPAPI_KEY = process.env.SERPAPI_KEY;
const OUT = new URL("../public/scholar.json", import.meta.url);

async function fromSerpApi() {
  const url = new URL("https://serpapi.com/search.json");
  url.search = new URLSearchParams({
    engine: "google_scholar_author",
    author_id: USER,
    hl: "en",
    num: "1",
    api_key: SERPAPI_KEY,
  });
  const res = await fetch(url);
  const d = await res.json().catch(() => ({}));
  if (!res.ok || d.error) throw new Error(`SerpApi: ${d.error ?? `HTTP ${res.status}`}`);

  // table: [{citations: {all, since_2021}}, {h_index: {...}}, {i10_index: {...}}]
  const t = Object.assign({}, ...(d.cited_by?.table ?? []));
  if (!t.citations || !t.h_index || !t.i10_index) {
    throw new Error("SerpApi did not return the metrics table.");
  }
  const since = (o) => Object.entries(o).find(([k]) => k.startsWith("since_"));
  return {
    citations: t.citations.all,
    citationsSince: since(t.citations)?.[1] ?? null,
    hIndex: t.h_index.all,
    hIndexSince: since(t.h_index)?.[1] ?? null,
    i10: t.i10_index.all,
    i10Since: since(t.i10_index)?.[1] ?? null,
    sinceYear: since(t.citations)?.[0].slice("since_".length) ?? null,
  };
}

try {
  if (!SERPAPI_KEY) throw new Error("SERPAPI_KEY is not set.");
  const stats = await fromSerpApi();
  const data = { user: USER, ...stats, updated: new Date().toISOString() };
  await writeFile(OUT, JSON.stringify(data, null, 2) + "\n");
  console.log("OK", data);
} catch (err) {
  // Fail without touching the existing JSON, so the site keeps showing the last good data.
  console.error("ERROR:", err.message);
  process.exit(1);
}
