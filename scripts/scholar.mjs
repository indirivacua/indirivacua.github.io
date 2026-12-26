// Lee las métricas de Google Scholar y las guarda en public/scholar.json.
// Uso: node scripts/scholar.mjs            (vía SerpApi si hay SERPAPI_KEY; si no, Scholar directo)
//      node scripts/scholar.mjs archivo.html  (parsea un HTML guardado, para probar)
// Scholar bloquea las IPs de GitHub Actions (HTTP 403), por eso en el workflow se usa SerpApi.
import { readFile, writeFile } from "node:fs/promises";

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
    throw new Error("SerpApi no devolvió la tabla de métricas.");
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

async function getHtml() {
  const local = process.argv[2];
  if (local) return readFile(local, "utf8");

  const url = `https://scholar.google.com/citations?user=${USER}&hl=en`;
  const res = await fetch(url, {
    headers: {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36",
      "Accept-Language": "en-US,en;q=0.9",
    },
  });
  if (!res.ok) throw new Error(`Scholar respondió HTTP ${res.status}`);
  return res.text();
}

export function parse(html) {
  // Tabla "Cited by": [citas total, citas desde X, h total, h desde X, i10 total, i10 desde X]
  const n = [...html.matchAll(/class="gsc_rsb_std"[^>]*>(\d+)</g)].map((m) => Number(m[1]));
  if (n.length < 6) {
    throw new Error("No encontré la tabla de métricas (¿captcha o cambió el HTML?).");
  }
  return {
    citations: n[0],
    citationsSince: n[1],
    hIndex: n[2],
    hIndexSince: n[3],
    i10: n[4],
    i10Since: n[5],
    sinceYear: html.match(/Since (\d{4})/)?.[1] ?? null,
  };
}

try {
  const stats =
    SERPAPI_KEY && !process.argv[2] ? await fromSerpApi() : parse(await getHtml());
  const data = { user: USER, ...stats, updated: new Date().toISOString() };
  await writeFile(OUT, JSON.stringify(data, null, 2) + "\n");
  console.log("OK", data);
} catch (err) {
  // Falla sin tocar el JSON anterior: la página sigue mostrando los últimos datos buenos.
  console.error("ERROR:", err.message);
  process.exit(1);
}
