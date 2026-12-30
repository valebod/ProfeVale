#!/usr/bin/env node
// redaccion/scripts/publish-scheduled.mjs
// Publicador automático en la nube (cero dependencias npm) para GitHub Actions + Cloudflare Pages.
//
// Dos modos automáticos:
// 1. Con GOOGLE_SERVICE_ACCOUNT_JSON: lee "Calendario Editorial" desde Google Sheets en vivo,
//    respeta Autorizado / Pausar / Revisar / Archivar, prioridad Inmediata > Atemporal y tope diario,
//    y con --sync-sheets-only marca Estado="Publicado" y "URL publicada" tras el git push.
// 2. Sin GOOGLE_SERVICE_ACCOUNT_JSON (cero configuración): publica artículos locales con
//    status: "scheduled" cuya fecha/hora (publish_at o date 09:00 AR/UY) ya se cumplió
//    y cuya imagen realista ya existe en articulos/img/.

import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { parseFrontmatter } from "../lib/markdown.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REDACCION_ROOT = path.resolve(__dirname, "..");
const SITE_ROOT = path.resolve(REDACCION_ROOT, "..");
const CONFIG_PATH = path.join(REDACCION_ROOT, "config", "newsroom.config.json");
const ARTICLES_DIR = path.join(REDACCION_ROOT, "content", "articulos");
const ARTICULOS_OUT_DIR = path.join(SITE_ROOT, "articulos");

const AR_OFFSET_MS = -3 * 60 * 60 * 1000; // America/Argentina/Buenos_Aires (UTC-3, sin DST)

function parseArgs(argv) {
  const opts = {
    dryRun: false,
    force: false,
    maxPerRun: Number(process.env.MAX_PER_RUN || "1") || 1,
    reportPath: null,
    syncSheetsOnly: null
  };
  for (const arg of argv) {
    if (arg === "--dry-run") opts.dryRun = true;
    else if (arg === "--force") opts.force = true;
    else if (arg.startsWith("--max-per-run=")) {
      const n = Number(arg.split("=")[1]);
      if (Number.isFinite(n) && n > 0) opts.maxPerRun = Math.floor(n);
    } else if (arg.startsWith("--report=")) {
      opts.reportPath = arg.slice("--report=".length);
    } else if (arg.startsWith("--sync-sheets-only=")) {
      opts.syncSheetsOnly = arg.slice("--sync-sheets-only=".length);
    }
  }
  return opts;
}

function getNowAr() {
  const shifted = new Date(Date.now() + AR_OFFSET_MS);
  const y = shifted.getUTCFullYear();
  const m = String(shifted.getUTCMonth() + 1).padStart(2, "0");
  const d = String(shifted.getUTCDate()).padStart(2, "0");
  const hh = String(shifted.getUTCHours()).padStart(2, "0");
  const mm = String(shifted.getUTCMinutes()).padStart(2, "0");
  return {
    dateStr: `${y}-${m}-${d}`,
    timeStr: `${hh}:${mm}`,
    isoKey: `${y}-${m}-${d} ${hh}:${mm}`,
    hour: shifted.getUTCHours()
  };
}

function normalizeDateTimeKey(dateStr, timeStr = "09:00") {
  const d = String(dateStr || "").trim();
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d)) return null;
  let t = String(timeStr || "09:00").trim();
  const m = t.match(/^(\d{1,2}):(\d{2})/);
  t = m ? `${m[1].padStart(2, "0")}:${m[2]}` : "09:00";
  return `${d} ${t}`;
}

function normalizePublishAt(fm) {
  if (fm.publish_at) {
    const raw = String(fm.publish_at).trim().replace("T", " ");
    const m = raw.match(/^(\d{4}-\d{2}-\d{2})(?:\s+(\d{1,2}:\d{2}))?/);
    if (m) return normalizeDateTimeKey(m[1], m[2] || "09:00");
  }
  return normalizeDateTimeKey(fm.date, fm.publish_hour || "09:00");
}

function base64Url(input) {
  const buf = Buffer.isBuffer(input) ? input : Buffer.from(input, "utf8");
  return buf.toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");
}

async function getGoogleAccessToken(serviceAccountJson) {
  const sa = typeof serviceAccountJson === "string" ? JSON.parse(serviceAccountJson) : serviceAccountJson;
  const nowSec = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const payload = base64Url(
    JSON.stringify({
      iss: sa.client_email,
      scope: "https://www.googleapis.com/auth/spreadsheets",
      aud: sa.token_uri || "https://oauth2.googleapis.com/token",
      exp: nowSec + 3600,
      iat: nowSec
    })
  );
  const unsigned = `${header}.${payload}`;
  const signer = crypto.createSign("RSA-SHA256");
  signer.update(unsigned);
  signer.end();
  const signature = base64Url(signer.sign(sa.private_key));
  const assertion = `${unsigned}.${signature}`;

  const res = await fetch(sa.token_uri || "https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion
    })
  });
  if (!res.ok) {
    throw new Error(`Error autenticando con Google OAuth2 (${res.status}): ${await res.text()}`);
  }
  const data = await res.json();
  return data.access_token;
}

function colIndexToLetter(idx) {
  let n = idx + 1;
  let out = "";
  while (n > 0) {
    const rem = (n - 1) % 26;
    out = String.fromCharCode(65 + rem) + out;
    n = Math.floor((n - 1) / 26);
  }
  return out;
}

async function readControlSheetFromApi(sheetId, accessToken) {
  const range = encodeURIComponent("'Calendario Editorial'!A1:Z300");
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values/${range}?valueRenderOption=FORMATTED_VALUE`;
  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${accessToken}` }
  });
  if (!res.ok) {
    throw new Error(`Error leyendo Google Sheets (${res.status}): ${await res.text()}`);
  }
  const data = await res.json();
  const values = data.values || [];
  if (values.length < 2) return { headers: [], rows: [] };
  const headers = values[0].map((h) => String(h || "").trim());
  const rows = values.slice(1).map((arr, idx) => {
    const obj = {};
    headers.forEach((h, colIdx) => {
      if (h) obj[h] = String(arr[colIdx] ?? "").trim();
    });
    return { rowNumber: idx + 2, data: obj };
  });
  return { headers, rows };
}

async function updateControlSheetRows(sheetId, accessToken, headers, updates) {
  if (!updates.length) return;
  const estadoColIdx = headers.indexOf("Estado");
  const urlColIdx = headers.indexOf("URL publicada");
  if (estadoColIdx === -1 || urlColIdx === -1) {
    throw new Error("No se encontraron las columnas 'Estado' y 'URL publicada' en Google Sheets.");
  }
  const estadoCol = colIndexToLetter(estadoColIdx);
  const urlCol = colIndexToLetter(urlColIdx);

  const data = [];
  for (const u of updates) {
    if (!u.sheet_row) continue;
    data.push({
      range: `'Calendario Editorial'!${estadoCol}${u.sheet_row}`,
      values: [["Publicado"]]
    });
    data.push({
      range: `'Calendario Editorial'!${urlCol}${u.sheet_row}`,
      values: [[u.url]]
    });
  }
  if (!data.length) return;

  const url = `https://sheets.googleapis.com/v4/spreadsheets/${sheetId}/values:batchUpdate`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      valueInputOption: "USER_ENTERED",
      data
    })
  });
  if (!res.ok) {
    throw new Error(`Error actualizando Google Sheets (${res.status}): ${await res.text()}`);
  }
  console.log(`Google Sheets actualizado en su lugar (${updates.length} fila(s) marcadas como Publicado).`);
}

async function fileExists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

async function loadLocalArticles() {
  const files = (await fs.readdir(ARTICLES_DIR)).filter((f) => f.endsWith(".md")).sort();
  const articles = [];
  for (const filename of files) {
    const fullPath = path.join(ARTICLES_DIR, filename);
    const raw = await fs.readFile(fullPath, "utf8");
    const { frontmatter } = parseFrontmatter(raw);
    const imgPath = frontmatter.image ? path.resolve(ARTICULOS_OUT_DIR, frontmatter.image) : "";
    const hasImage = imgPath ? await fileExists(imgPath) : false;
    articles.push({
      filename,
      fullPath,
      raw,
      frontmatter,
      status: String(frontmatter.status || "published").toLowerCase(),
      hasImage
    });
  }
  return articles;
}

function setFrontmatterStatusPublished(raw) {
  const match = raw.match(/^(---\r?\n)([\s\S]*?)(\r?\n---)/);
  if (!match) {
    throw new Error("Frontmatter inválido al actualizar status.");
  }
  const [, open, yamlBlock, close] = match;
  const rest = raw.slice(match[0].length);
  let nextYaml;
  if (/^status:\s*.*$/m.test(yamlBlock)) {
    nextYaml = yamlBlock.replace(/^status:\s*.*$/m, 'status: "published"');
  } else {
    nextYaml = `status: "published"\n${yamlBlock}`;
  }
  return `${open}${nextYaml}${close}${rest}`;
}

async function syncSheetsFromReport(reportPath, config) {
  const saJson = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  if (!saJson || !saJson.trim()) {
    console.log("GOOGLE_SERVICE_ACCOUNT_JSON no configurado; se omite sincronización con Google Sheets.");
    return;
  }
  const report = JSON.parse(await fs.readFile(reportPath, "utf8"));
  const published = (report.published || []).filter((p) => p.sheet_row);
  if (!published.length) {
    console.log("Sin filas de Google Sheets pendientes de marcar como Publicado.");
    return;
  }
  const token = await getGoogleAccessToken(saJson);
  const sheetId = config.googleWorkspace.controlSheetId;
  const { headers } = await readControlSheetFromApi(sheetId, token);
  await updateControlSheetRows(sheetId, token, headers, published);
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const config = JSON.parse(await fs.readFile(CONFIG_PATH, "utf8"));

  if (opts.syncSheetsOnly) {
    await syncSheetsFromReport(opts.syncSheetsOnly, config);
    return;
  }

  const nowAr = getNowAr();
  const win = {
    startHour: 8,
    endHour: 20,
    normalPerDay: 2,
    maxPerDay: 4,
    backlogThreshold: 50,
    urgentOverflowTrigger: 2,
    ...(config.googleWorkspace?.publishWindow || {})
  };
  const saJson = (process.env.GOOGLE_SERVICE_ACCOUNT_JSON || "").trim();
  const mode = saJson ? "google-sheets" : "local-scheduled";

  console.log(
    `[publish-scheduled] Hora AR/UY: ${nowAr.isoKey} | Modo: ${mode} | Ventana: ${win.startHour}:00-${win.endHour}:00 | Ritmo normal: ${win.normalPerDay}/día (hasta ${win.maxPerDay}/día) | Max por corrida: ${opts.maxPerRun}${opts.dryRun ? " (DRY RUN)" : ""}`
  );

  const report = {
    checked_at_ar_uy: nowAr.isoKey,
    mode,
    dry_run: opts.dryRun,
    published: [],
    archived: [],
    skipped: []
  };

  if (!opts.force && (nowAr.hour < win.startHour || nowAr.hour > win.endHour)) {
    console.log(`Fuera de la ventana horaria (${win.startHour}:00-${win.endHour}:00 AR/UY). No se publica.`);
    if (opts.reportPath) await fs.writeFile(opts.reportPath, JSON.stringify(report, null, 2), "utf8");
    return;
  }

  const localArticles = await loadLocalArticles();
  const byId = new Map();
  const bySlug = new Map();
  for (const a of localArticles) {
    if (a.frontmatter.article_id) byId.set(String(a.frontmatter.article_id).trim(), a);
    if (a.frontmatter.slug) bySlug.set(String(a.frontmatter.slug).trim(), a);
  }

  let candidates = [];
  let publishedToday = 0;
  let pendingAuthorizedTotal = 0;
  let urgentPublishedToday = 0;
  let urgentDueCount = 0;

  if (mode === "google-sheets") {
    const token = await getGoogleAccessToken(saJson);
    const { rows } = await readControlSheetFromApi(config.googleWorkspace.controlSheetId, token);

    const publishedTodayRows = rows.filter(
      ({ data }) =>
        data.Estado?.toLowerCase() === "publicado" &&
        normalizeDateTimeKey(data.Fecha)?.startsWith(nowAr.dateStr)
    );
    publishedToday = publishedTodayRows.length;
    urgentPublishedToday = publishedTodayRows.filter(
      ({ data }) => data.Tipo?.toLowerCase() === "inmediata"
    ).length;
    pendingAuthorizedTotal = rows.filter(
      ({ data }) => data.Estado?.toLowerCase() === "autorizado"
    ).length;

    // 1. Procesar filas marcadas como Archivar
    for (const { data } of rows) {
      if (data.Estado?.toLowerCase() !== "archivar") continue;
      const art = byId.get(data.ID) || bySlug.get(data.Slug);
      if (art) {
        if (opts.dryRun) {
          console.log(`[DRY RUN] Archivaría: ${art.frontmatter.slug} (${data.ID || "sin ID"})`);
        } else {
          execFileSync("node", [path.join(__dirname, "archive.mjs"), art.frontmatter.slug], {
            stdio: "inherit"
          });
        }
        report.archived.push({ article_id: data.ID || null, slug: art.frontmatter.slug });
      }
    }

    // 2. Recolectar filas Autorizadas con fecha/hora <= ahora
    const dueRows = rows
      .filter(({ data }) => {
        if (data.Estado?.toLowerCase() !== "autorizado") return false;
        const dtKey = normalizeDateTimeKey(data.Fecha, data["Hora (AR/UY)"] || "08:00");
        return Boolean(dtKey && dtKey <= nowAr.isoKey);
      })
      .sort((a, b) => {
        const pa = a.data.Tipo?.toLowerCase() === "inmediata" ? 0 : 1;
        const pb = b.data.Tipo?.toLowerCase() === "inmediata" ? 0 : 1;
        if (pa !== pb) return pa - pb;
        const dta = normalizeDateTimeKey(a.data.Fecha, a.data["Hora (AR/UY)"] || "23:59") || "9999-12-31 23:59";
        const dtb = normalizeDateTimeKey(b.data.Fecha, b.data["Hora (AR/UY)"] || "23:59") || "9999-12-31 23:59";
        return dta.localeCompare(dtb);
      });

    urgentDueCount = dueRows.filter(
      ({ data }) => data.Tipo?.toLowerCase() === "inmediata"
    ).length;

    for (const { rowNumber, data } of dueRows) {
      const art = byId.get(data.ID) || bySlug.get(data.Slug);
      if (!art) {
        report.skipped.push({ id: data.ID, reason: "No se encontró archivo Markdown local." });
        continue;
      }
      if (art.status === "published" || art.status === "publicado") {
        report.skipped.push({ id: data.ID, slug: art.frontmatter.slug, reason: "Ya estaba en status: published." });
        continue;
      }
      if (!art.hasImage) {
        report.skipped.push({
          id: data.ID,
          slug: art.frontmatter.slug,
          reason: `Falta imagen realista en articulos/${art.frontmatter.image}.`
        });
        continue;
      }
      candidates.push({ article: art, sheetRow: rowNumber });
    }
  } else {
    // Modo local-scheduled: solo artículos explícitamente en status: "scheduled" con imagen realista lista
    const publishedTodayArticles = localArticles.filter(
      (a) => (a.status === "published" || a.status === "publicado") && a.frontmatter.date === nowAr.dateStr
    );
    publishedToday = publishedTodayArticles.length;
    urgentPublishedToday = publishedTodayArticles.filter(
      (a) => String(a.frontmatter.publish_priority || "").toLowerCase() === "inmediata"
    ).length;
    pendingAuthorizedTotal = localArticles.filter((a) => a.status === "scheduled").length;

    const scheduled = localArticles
      .filter((a) => a.status === "scheduled")
      .map((a) => ({ article: a, dtKey: normalizePublishAt(a.frontmatter) }))
      .filter((x) => x.dtKey && x.dtKey <= nowAr.isoKey)
      .sort((a, b) => {
        const pa = String(a.article.frontmatter.publish_priority || "").toLowerCase() === "inmediata" ? 0 : 1;
        const pb = String(b.article.frontmatter.publish_priority || "").toLowerCase() === "inmediata" ? 0 : 1;
        if (pa !== pb) return pa - pb;
        return a.dtKey.localeCompare(b.dtKey);
      });

    urgentDueCount = scheduled.filter(
      ({ article }) => String(article.frontmatter.publish_priority || "").toLowerCase() === "inmediata"
    ).length;

    for (const { article } of scheduled) {
      if (!article.hasImage) {
        report.skipped.push({
          id: article.frontmatter.article_id || null,
          slug: article.frontmatter.slug,
          reason: `Falta imagen realista en articulos/${article.frontmatter.image}.`
        });
        continue;
      }
      candidates.push({ article, sheetRow: null });
    }
  }

  const urgentTotalToday = urgentPublishedToday + urgentDueCount;
  let effectiveDailyCap = win.normalPerDay;
  let dailyCapReason = `ritmo normal (${win.normalPerDay}/día)`;
  if (pendingAuthorizedTotal > win.backlogThreshold) {
    effectiveDailyCap = win.maxPerDay;
    dailyCapReason = `acumulados (${pendingAuthorizedTotal}) > ${win.backlogThreshold}`;
  } else if (urgentTotalToday >= win.urgentOverflowTrigger) {
    effectiveDailyCap = win.maxPerDay;
    dailyCapReason = `múltiples urgentes Inmediata (${urgentTotalToday})`;
  }

  const remainingCap = Math.max(0, effectiveDailyCap - publishedToday);
  const allowedNow = Math.min(remainingCap, opts.maxPerRun);
  console.log(
    `Publicados hoy: ${publishedToday}/${effectiveDailyCap} (${dailyCapReason}) | Acumulados Autorizados: ${pendingAuthorizedTotal} | Urgentes hoy: ${urgentTotalToday} | Cupo disponible en esta corrida: ${allowedNow} | Candidatos listos: ${candidates.length}`
  );

  for (const s of report.skipped) {
    console.log(`  - Omitido (${s.id || s.slug || "?"}): ${s.reason}`);
  }

  const toPublish = candidates.slice(0, allowedNow);
  for (const { article, sheetRow } of toPublish) {
    const fm = article.frontmatter;
    const url = `${config.site.baseUrl}${config.site.sectionPath}/${fm.slug}/`;
    if (opts.dryRun) {
      console.log(`[DRY RUN] Publicaría: ${fm.article_id || fm.slug} — "${fm.title}" (${url})`);
    } else {
      const updated = setFrontmatterStatusPublished(article.raw);
      await fs.writeFile(article.fullPath, updated, "utf8");
      console.log(`✓ Marcado como published: ${article.filename} (${fm.article_id || fm.slug})`);
    }
    report.published.push({
      article_id: fm.article_id || null,
      slug: fm.slug,
      title: fm.title,
      url,
      sheet_row: sheetRow
    });
  }

  if (opts.reportPath) {
    await fs.writeFile(opts.reportPath, JSON.stringify(report, null, 2), "utf8");
  }
}

main().catch((err) => {
  console.error("Error en publish-scheduled.mjs:", err);
  process.exit(1);
});
