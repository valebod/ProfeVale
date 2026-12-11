#!/usr/bin/env node
// redaccion/scripts/archive.mjs
// Archiva o restaura un artículo publicado sin perder el archivo fuente y evitando errores 404 en Cloudflare Pages.
// Uso:
//   node redaccion/scripts/archive.mjs <slug>
//   node redaccion/scripts/archive.mjs --restore <slug>

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REDACCION_ROOT = path.resolve(__dirname, "..");
const SITE_ROOT = path.resolve(REDACCION_ROOT, "..");
const ARTICLES_DIR = path.join(REDACCION_ROOT, "content", "articulos");
const ARCHIVE_DIR = path.join(REDACCION_ROOT, "archivo");
const OUT_DIR = path.join(SITE_ROOT, "articulos");
const REDIRECTS_PATH = path.join(SITE_ROOT, "_redirects");

async function findFileBySlug(dir, slug) {
  try {
    const files = await fs.readdir(dir);
    for (const f of files) {
      if (!f.endsWith(".md")) continue;
      const raw = await fs.readFile(path.join(dir, f), "utf8");
      const m = raw.match(/^slug:\s*["']?([^"'\n]+)["']?/m);
      if (m && m[1].trim() === slug) return f;
    }
  } catch {
    return null;
  }
  return null;
}

async function syncArchiveRedirects(slug, action) {
  let content = "";
  try {
    content = await fs.readFile(REDIRECTS_PATH, "utf8");
  } catch {
    content = "# Cloudflare Pages redirects\n# ARCHIVED_START\n# ARCHIVED_END\n";
  }

  const ruleLines = [
    `/articulos/${slug} /articulos/ 301`,
    `/articulos/${slug}/ /articulos/ 301`,
    `/articulos/en/${slug} /articulos/en/ 301`,
    `/articulos/en/${slug}/ /articulos/en/ 301`,
    `/articulos/it/${slug} /articulos/it/ 301`,
    `/articulos/it/${slug}/ /articulos/it/ 301`,
    `/articulos/fr/${slug} /articulos/fr/ 301`,
    `/articulos/fr/${slug}/ /articulos/fr/ 301`
  ];
  const ruleSet = new Set(ruleLines);
  const startMarker = "# ARCHIVED_START";
  const endMarker = "# ARCHIVED_END";

  const startIdx = content.indexOf(startMarker);
  const endIdx = content.indexOf(endMarker);
  if (startIdx === -1 || endIdx === -1) return;

  const existingBlock = content
    .slice(startIdx + startMarker.length, endIdx)
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const filtered = existingBlock.filter((l) => !ruleSet.has(l));
  if (action === "archive") {
    filtered.push(...ruleLines);
  }

  const updated =
    content.slice(0, startIdx + startMarker.length) +
    "\n" +
    (filtered.length ? filtered.join("\n") + "\n" : "") +
    content.slice(endIdx);

  await fs.writeFile(REDIRECTS_PATH, updated, "utf8");
}

async function main() {
  const args = process.argv.slice(2);
  const isRestore = args[0] === "--restore";
  const slug = isRestore ? args[1] : args[0];

  if (!slug) {
    console.error("Uso: node redaccion/scripts/archive.mjs [--restore] <slug>");
    process.exit(1);
  }

  await fs.mkdir(ARCHIVE_DIR, { recursive: true });

  if (isRestore) {
    const file = await findFileBySlug(ARCHIVE_DIR, slug);
    if (!file) {
      console.error(`No se encontró un artículo archivado con slug "${slug}".`);
      process.exit(1);
    }
    await fs.rename(path.join(ARCHIVE_DIR, file), path.join(ARTICLES_DIR, file));
    await syncArchiveRedirects(slug, "restore");
    console.log(`Artículo restaurado: ${file}`);
  } else {
    const file = await findFileBySlug(ARTICLES_DIR, slug);
    if (!file) {
      console.error(`No se encontró un artículo activo con slug "${slug}".`);
      process.exit(1);
    }
    await fs.rename(path.join(ARTICLES_DIR, file), path.join(ARCHIVE_DIR, file));
    await fs.rm(path.join(OUT_DIR, slug), { recursive: true, force: true });
    for (const lang of ["en", "it", "fr"]) {
      await fs.rm(path.join(OUT_DIR, lang, slug), { recursive: true, force: true });
    }
    await syncArchiveRedirects(slug, "archive");
    console.log(`Artículo archivado en redaccion/archivo/${file} y redirigido 301 en _redirects.`);
  }

  // Recompilar el sitio para actualizar portada, RSS, JSON y sitemap.xml
  execFileSync("node", [path.join(__dirname, "build.mjs")], { stdio: "inherit" });
}

main().catch((err) => {
  console.error("Error al archivar/restaurar:", err);
  process.exit(1);
});
