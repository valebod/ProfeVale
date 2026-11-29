#!/usr/bin/env node
// redaccion/scripts/curate.mjs
// Motor de curaduría automatizada: ingesta SOLO desde la lista blanca de 7 fuentes validadas,
// puntúa candidatos según los 6 ejes temáticos de Profe Vale y genera una cola editorial verificada.

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { matchWhitelistedSource } from "../lib/sources.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CONFIG_PATH = path.join(ROOT, "config", "newsroom.config.json");
const QUEUE_DIR = path.join(ROOT, "queue");
const ARTICLES_DIR = path.join(ROOT, "content", "articulos");

const THEME_KEYWORDS = {
  "sesgos-y-derechos": ["bias", "fairness", "discrimination", "rights", "accountability", "audit", "transparency", "sesgo", "derechos"],
  "trabajo-y-dignidad": ["work", "labor", "labour", "worker", "employment", "hiring", "management", "union", "wage", "job", "dignity"],
  "infancias-y-educacion": ["child", "children", "youth", "school", "education", "teacher", "student", "classroom", "age", "teen", "niñez"],
  "vigilancia-y-privacidad": ["surveillance", "privacy", "biometric", "tracking", "monitoring", "facial", "data protection", "vigilancia"],
  "filosofia-y-sociedad": ["ethics", "human", "autonomy", "agency", "democracy", "public trust", "society", "governance", "dignidad"]
};

function decodeXmlEntities(str = "") {
  return str
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseRssOrAtom(xml, source) {
  const items = [];
  const itemRegex = /<(item|entry)\b[^>]*>([\s\S]*?)<\/\1>/gi;
  for (const m of xml.matchAll(itemRegex)) {
    const block = m[2];
    const title = decodeXmlEntities((block.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i) || [])[1] || "");
    const linkAttr = (block.match(/<link\b[^>]*href=["']([^"']+)["'][^>]*\/?>/i) || [])[1];
    const linkTag = (block.match(/<link\b[^>]*>([\s\S]*?)<\/link>/i) || [])[1];
    const url = decodeXmlEntities(linkAttr || linkTag || "");
    const summary = decodeXmlEntities(
      (block.match(/<(description|summary)\b[^>]*>([\s\S]*?)<\/\1>/i) || [])[2] || ""
    );
    const published = decodeXmlEntities(
      (block.match(/<(pubDate|published|updated)\b[^>]*>([\s\S]*?)<\/\1>/i) || [])[2] || ""
    );
    const arxivIdMatch = url.match(/arxiv\.org\/abs\/([0-9]+\.[0-9]+(?:v\d+)?)/i);
    const doiMatch = block.match(/10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+/);

    if (!title || !url) continue;
    items.push({
      title,
      url,
      summary: summary.slice(0, 420),
      published,
      source_id: source.id,
      source_name: source.name,
      source_type: source.type,
      detected_doi: doiMatch ? doiMatch[0] : arxivIdMatch ? `arXiv:${arxivIdMatch[1]}` : null
    });
  }
  return items;
}

function parseCrossrefJson(json, source) {
  const works = json?.message?.items || [];
  return works
    .map((w) => {
      const title = Array.isArray(w.title) ? w.title[0] : "";
      const doi = w.DOI || null;
      const url = w.URL || (doi ? `https://dl.acm.org/doi/${doi}` : "");
      const year = w.issued?.["date-parts"]?.[0]?.[0] || "";
      return {
        title,
        url,
        summary: (w.abstract || "").replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim().slice(0, 420),
        published: String(year),
        source_id: source.id,
        source_name: source.name,
        source_type: source.type,
        detected_doi: doi
      };
    })
    .filter((x) => x.title && x.url);
}

function scoreCandidate(item) {
  const haystack = `${item.title} ${item.summary}`.toLowerCase();
  const matchedThemes = [];
  let score = item.detected_doi ? 3 : 1;

  for (const [theme, words] of Object.entries(THEME_KEYWORDS)) {
    const hits = words.filter((w) => haystack.includes(w));
    if (hits.length > 0) {
      matchedThemes.push({ theme, hits });
      score += Math.min(hits.length * 2, 6);
    }
  }

  return {
    ...item,
    score,
    suggested_category: matchedThemes[0]?.theme || "filosofia-y-sociedad",
    matched_themes: matchedThemes.map((t) => t.theme)
  };
}

async function getPublishedUrls() {
  const urls = new Set();
  try {
    const files = await fs.readdir(ARTICLES_DIR);
    for (const f of files) {
      if (!f.endsWith(".md")) continue;
      const raw = await fs.readFile(path.join(ARTICLES_DIR, f), "utf8");
      const m = raw.match(/^source_url:\s*["']?([^"'\n]+)["']?/m);
      if (m) urls.add(m[1].trim());
    }
  } catch {
    // Sin artículos aún
  }
  return urls;
}

async function main() {
  const config = JSON.parse(await fs.readFile(CONFIG_PATH, "utf8"));
  const publishedUrls = await getPublishedUrls();
  const candidates = [];
  const fetchReport = [];

  for (const source of config.whitelistedSources) {
    for (const feed of source.feeds) {
      if (feed.format === "html-index") {
        fetchReport.push({
          source: source.name,
          url: feed.url,
          status: "manual-index",
          note: "Revisar publicaciones oficiales en UNESDOC / UNESCO AI Ethics."
        });
        continue;
      }

      try {
        const res = await fetch(feed.url, {
          headers: { "User-Agent": "ProfeVale-Newsroom-Curator/1.0 (+https://profevale.com.ar/notas)" },
          signal: AbortSignal.timeout(12000)
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        let parsed = [];
        if (feed.format === "crossref-json") {
          parsed = parseCrossrefJson(await res.json(), source);
        } else {
          parsed = parseRssOrAtom(await res.text(), source);
        }

        // Doble verificación estricta contra la lista blanca de dominios
        const verified = parsed.filter((item) => {
          if (publishedUrls.has(item.url)) return false;
          // Crossref devuelve doi.org para ACM FAccT (prefijo 10.1145 -> dl.acm.org)
          if (source.id === "acm-facct" && item.detected_doi?.startsWith("10.1145/")) {
            item.url = `https://dl.acm.org/doi/${item.detected_doi}`;
          }
          return Boolean(matchWhitelistedSource(item.url, config));
        });

        candidates.push(...verified.map(scoreCandidate));
        fetchReport.push({ source: source.name, url: feed.url, status: "ok", items: verified.length });
      } catch (err) {
        fetchReport.push({ source: source.name, url: feed.url, status: "error", error: err.message });
      }
    }
  }

  candidates.sort((a, b) => b.score - a.score);
  const topCandidates = candidates.slice(0, 20);

  await fs.mkdir(QUEUE_DIR, { recursive: true });
  const queuePayload = {
    generated_at: new Date().toISOString(),
    whitelist_count: config.whitelistedSources.length,
    fetch_report: fetchReport,
    candidates: topCandidates
  };

  await fs.writeFile(path.join(QUEUE_DIR, "candidates.json"), JSON.stringify(queuePayload, null, 2), "utf8");

  const briefLines = [
    "# Mesa de Curaduría · ProfeVale.IA",
    "",
    `Generado: ${queuePayload.generated_at}`,
    `Candidatos verificados (solo lista blanca): ${topCandidates.length}`,
    "",
    "## Top candidatos sugeridos para síntesis pedagógica",
    ""
  ];

  for (const [idx, c] of topCandidates.slice(0, 10).entries()) {
    briefLines.push(`### ${idx + 1}. ${c.title}`);
    briefLines.push(`- **Fuente verificada:** ${c.source_name} (${c.source_type})`);
    briefLines.push(`- **Enlace canónico:** ${c.url}`);
    briefLines.push(`- **DOI / ID:** ${c.detected_doi || "Verificar identificador del informe"}`);
    briefLines.push(`- **Categoría sugerida:** \`${c.suggested_category}\` (puntaje: ${c.score})`);
    if (c.summary) briefLines.push(`- **Resumen fuente:** ${c.summary}`);
    briefLines.push("");
  }

  await fs.writeFile(path.join(QUEUE_DIR, "editorial-brief.md"), briefLines.join("\n"), "utf8");
  console.log(`Curaduría completada: ${topCandidates.length} candidatos verificados en redaccion/queue/candidates.json`);
}

main().catch((err) => {
  console.error("Error en curaduría:", err);
  process.exit(1);
});
