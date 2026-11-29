#!/usr/bin/env node
// redaccion/scripts/prepare_draft_docs.mjs
// Convierte cada artículo con status: "draft" en un archivo Markdown limpio y legible
// para revisión editorial en Google Docs (sin corchetes internos ni YAML crudo).

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseFrontmatter, parseArticleSections } from "../lib/markdown.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const ARTICLES_DIR = path.join(ROOT, "content", "articulos");
const OUT_DIR = path.join(ROOT, "exports", "borradores-gdocs");

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  const files = (await fs.readdir(ARTICLES_DIR)).filter((f) => f.endsWith(".md")).sort();
  const manifest = [];

  for (const filename of files) {
    const raw = await fs.readFile(path.join(ARTICLES_DIR, filename), "utf8");
    const { frontmatter: fm, body } = parseFrontmatter(raw);
    if (String(fm.status || "published").toLowerCase() !== "draft") continue;

    const sections = parseArticleSections(body);
    const artId = fm.article_id || fm.slug;

    const lines = [
      `# ${artId} · ${fm.title}`,
      "",
      `| Campo | Detalle |`,
      `| --- | --- |`,
      `| **ID Editorial** | ${artId} |`,
      `| **Estado** | Borrador listo para revisión de Vale |`,
      `| **Fecha sugerida** | ${fm.date} |`,
      `| **Categoría** | ${fm.category} |`,
      `| **Tiempo de lectura** | ${fm.read_time} |`,
      `| **Fuente verificada** | [${fm.source_title}](${fm.source_url}) |`,
      `| **DOI / Identificador** | ${fm.source_doi} |`,
      `| **Estilo Nano Banana Pro** | ${fm.nano_banana_style} |`,
      "",
      `**Resumen editorial:** ${fm.summary}`,
      "",
      "---",
      "",
      `## 1. ${sections.hook?.heading || "Dilema cotidiano"}`,
      "",
      sections.hook?.content || "",
      "",
      `## 2. ${sections.breakdown?.heading || "Qué encontró la investigación, en palabras simples"}`,
      "",
      sections.breakdown?.content || "",
      "",
      `## 3. ${sections.humanistic?.heading || "Mirada humanista y ética"}`,
      "",
      sections.humanistic?.content || "",
      ""
    ];

    if (sections.widget?.content) {
      lines.push("## 4. Widget interactivo sugerido (datos / comparativa)");
      lines.push("");
      lines.push(sections.widget.content);
      lines.push("");
    }

    lines.push("## Nota al pie, transparencia y fuente verificada");
    lines.push("");
    lines.push(sections.transparency?.content || "");
    lines.push("");
    lines.push("---");
    lines.push("");
    lines.push("## Guion de Podcast / Voz para ElevenLabs (~2 minutos)");
    lines.push("");
    lines.push(sections.elevenlabs?.content || "");
    lines.push("");
    lines.push("## Guion de Social Reel (45 segundos · IG / FB / YouTube Shorts)");
    lines.push("");
    lines.push(sections.reel?.content || "");
    lines.push("");
    lines.push("## Prompt sugerido para Nano Banana Pro (Antigravity)");
    lines.push("");
    lines.push("```text");
    lines.push(fm.nano_banana_prompt || "");
    lines.push("```");
    lines.push("");

    const outFile = path.join(OUT_DIR, `${artId}-${fm.slug}.md`);
    await fs.writeFile(outFile, lines.join("\n"), "utf8");
    manifest.push({
      id: artId,
      slug: fm.slug,
      title: `${artId} · ${fm.title}`,
      mdPath: outFile,
      sourceFile: filename
    });
  }

  manifest.sort((a, b) => a.id.localeCompare(b.id));
  await fs.writeFile(path.join(OUT_DIR, "manifest.json"), JSON.stringify(manifest, null, 2), "utf8");
  console.log(`Preparados ${manifest.length} borradores para Google Docs en ${OUT_DIR}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
