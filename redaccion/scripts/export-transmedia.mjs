#!/usr/bin/env node
// redaccion/scripts/export-transmedia.mjs
// Exporta los guiones de ElevenLabs (2 min), guiones de Social Reel (45 s) y prompts de Nano Banana Pro
// a Markdown limpio listo para sincronizar con Google Docs mediante `gdocs mutate import-md` o `sync`.

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { validateAllArticles } from "./validate.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const EXPORTS_DIR = path.join(ROOT, "exports");

function buildArticleTransmediaMd(item, config) {
  const fm = item.frontmatter;
  const articleUrl = `${config.site.baseUrl}${config.site.sectionPath}/${fm.slug}/`;

  return [
    `## ${fm.title}`,
    "",
    `| Campo | Detalle |`,
    `| --- | --- |`,
    `| **Fecha de publicación** | ${fm.date} |`,
    `| **Categoría** | ${fm.category} |`,
    `| **Artículo web** | [${articleUrl}](${articleUrl}) |`,
    `| **Fuente verificada** | ${item.matchedSource.name} — [${fm.source_title}](${fm.source_url}) |`,
    `| **DOI / Identificador** | ${item.sourceIdentifier.label} |`,
    `| **Estilo Nano Banana Pro** | ${fm.nano_banana_style} |`,
    "",
    "### Prompt sugerido para Nano Banana Pro (Antigravity)",
    "",
    "```text",
    fm.nano_banana_prompt,
    "```",
    "",
    "### Guion de Podcast / Voz para ElevenLabs (~2 minutos)",
    "",
    item.sections.elevenlabs.content,
    "",
    "### Guion de Social Reel (Instagram / Facebook / YouTube Shorts · 45 segundos)",
    "",
    item.sections.reel.content,
    "",
    "---",
    ""
  ].join("\n");
}

async function main() {
  const { config, results, totalErrors } = await validateAllArticles();
  if (totalErrors > 0) {
    console.error("No se puede exportar el paquete transmedia: hay errores de validación.");
    process.exit(1);
  }

  await fs.mkdir(EXPORTS_DIR, { recursive: true });

  const sorted = [...results].sort((a, b) =>
    String(b.frontmatter.date).localeCompare(String(a.frontmatter.date))
  );

  const bundleHeader = [
    "# ProfeVale.IA · Paquete Transmedia de Artículos IA",
    "",
    "**Autora y dirección editorial:** Valeria Alejandra Bodnar (Profe Vale)  ",
    "**Sitio web:** [https://profevale.com.ar/articulos/](https://profevale.com.ar/articulos/)  ",
    `**Edición generada:** ${new Date().toISOString().slice(0, 10)}  `,
    `**Artículos incluidos:** ${sorted.length} (100% verificados contra la lista blanca académica y de observatorios)`,
    "",
    "Este documento reúne los guiones listos para locución en ElevenLabs (2 minutos con pausas y pronunciación), los guiones de Social Reel de 45 segundos (gancho visual de 3 segundos, b-roll y textos en pantalla) y los prompts de Nano Banana Pro para cada nota publicada.",
    "",
    "---",
    ""
  ].join("\n");

  const bundleSections = sorted.map((item) => buildArticleTransmediaMd(item, config));
  const fullBundle = bundleHeader + bundleSections.join("\n");

  const bundlePath = path.join(EXPORTS_DIR, "transmedia-pack-gdocs.md");
  await fs.writeFile(bundlePath, fullBundle, "utf8");

  for (const item of sorted) {
    const singlePath = path.join(EXPORTS_DIR, `${item.frontmatter.slug}-transmedia.md`);
    const singleMd = `# Guiones Transmedia · ${item.frontmatter.title}\n\n` + buildArticleTransmediaMd(item, config);
    await fs.writeFile(singlePath, singleMd, "utf8");
  }

  console.log(`Paquete transmedia exportado en: ${bundlePath}`);
}

main().catch((err) => {
  console.error("Error exportando transmedia:", err);
  process.exit(1);
});
