#!/usr/bin/env node
// redaccion/scripts/validate.mjs
// Guardián editorial y de fuentes: bloquea la publicación si falta validación de lista blanca,
// DOI/informe verificado, estructura pedagógica de 6 bloques, división Parte 1/2 (>450 palabras),
// badges de transparencia obligatorios o paquetes transmedia.

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { parseFrontmatter, parseArticleSections, countWords, extractJsonFence } from "../lib/markdown.mjs";
import { matchWhitelistedSource, validateSourceIdentifier } from "../lib/sources.mjs";
import { EXTRA_LANGS, computeArticleSourceHash } from "../lib/i18n.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const CONFIG_PATH = path.join(ROOT, "config", "newsroom.config.json");
const ARTICLES_DIR = path.join(ROOT, "content", "articulos");
const TRANSLATIONS_DIR = path.join(ROOT, "content", "translations");

const REQUIRED_FRONTMATTER = [
  "title",
  "slug",
  "date",
  "category",
  "tags",
  "read_time",
  "summary",
  "source_url",
  "source_doi",
  "source_title",
  "source_citation",
  "image",
  "image_alt",
  "nano_banana_style",
  "nano_banana_prompt"
];

const REQUIRED_SECTIONS = [
  "hook",
  "breakdown",
  "humanistic",
  "transparency",
  "elevenlabs",
  "reel"
];

export async function validateAllArticles() {
  const config = JSON.parse(await fs.readFile(CONFIG_PATH, "utf8"));
  const files = (await fs.readdir(ARTICLES_DIR)).filter((f) => f.endsWith(".md")).sort();

  if (files.length === 0) {
    throw new Error("No se encontraron artículos en redaccion/content/articulos/.");
  }

  const validCategoryIds = new Set(config.editorialRules.categories.map((c) => c.id));
  const seenSlugs = new Set();
  const results = [];
  let totalErrors = 0;

  for (const filename of files) {
    const filePath = path.join(ARTICLES_DIR, filename);
    const raw = await fs.readFile(filePath, "utf8");
    const errors = [];
    const warnings = [];

    let frontmatter;
    let body;
    try {
      ({ frontmatter, body } = parseFrontmatter(raw));
    } catch (err) {
      results.push({ filename, errors: [err.message], warnings: [] });
      totalErrors++;
      continue;
    }

    // 1. Campos obligatorios de frontmatter
    for (const field of REQUIRED_FRONTMATTER) {
      const val = frontmatter[field];
      if (val === undefined || val === null || val === "" || (Array.isArray(val) && val.length === 0)) {
        errors.push(`Falta campo obligatorio en frontmatter: "${field}".`);
      }
    }

    // 2. Unicidad y formato de slug
    if (frontmatter.slug) {
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(frontmatter.slug)) {
        errors.push(`El slug "${frontmatter.slug}" debe usar solo minúsculas, números y guiones.`);
      }
      if (seenSlugs.has(frontmatter.slug)) {
        errors.push(`Slug duplicado: "${frontmatter.slug}".`);
      }
      seenSlugs.add(frontmatter.slug);
    }

    // 3. Categoría válida
    if (frontmatter.category && !validCategoryIds.has(frontmatter.category)) {
      errors.push(`Categoría desconocida "${frontmatter.category}". Permitidas: ${[...validCategoryIds].join(", ")}.`);
    }

    // 4. Validación ESTRICTA de lista blanca de fuentes
    const matchedSource = matchWhitelistedSource(frontmatter.source_url, config);
    if (!matchedSource) {
      errors.push(
        `FUENTE RECHAZADA: "${frontmatter.source_url}" no pertenece a ninguna de las 7 fuentes en lista blanca (AlgorithmWatch, Ada Lovelace Institute, UNESCO, arXiv, ACM FAccT, Stanford HAI, AI Ethics Lab).`
      );
    }

    // 5. Validación de DOI / Identificador verificado
    const idCheck = validateSourceIdentifier(frontmatter.source_doi, matchedSource);
    if (!idCheck.valid) {
      errors.push(idCheck.reason);
    }

    // 6. Estilo Nano Banana Pro permitido
    if (
      frontmatter.nano_banana_style &&
      !config.editorialRules.allowedVisualStyles.includes(frontmatter.nano_banana_style)
    ) {
      errors.push(
        `nano_banana_style debe ser uno de: ${config.editorialRules.allowedVisualStyles.join(", ")}.`
      );
    }

    // 7. Secciones obligatorias
    const sections = parseArticleSections(body);
    for (const sec of REQUIRED_SECTIONS) {
      if (!sections[sec] || !sections[sec].content) {
        errors.push(`Falta la sección obligatoria "## [${sec}] ...".`);
      }
    }

    // 8. Regla pedagógica de extensión del desglose (división Parte 1 / Parte 2 si supera 450 palabras)
    let breakdownWords = 0;
    if (sections.breakdown) {
      breakdownWords = countWords(sections.breakdown.content);
      const maxSingle = config.editorialRules.maxBreakdownWordsSinglePart;
      if (breakdownWords > maxSingle) {
        const hasPart1 = /^###\s+Parte\s*1/im.test(sections.breakdown.content);
        const hasPart2 = /^###\s+Parte\s*2/im.test(sections.breakdown.content);
        if (!hasPart1 || !hasPart2) {
          errors.push(
            `El desglose en lenguaje claro tiene ${breakdownWords} palabras (supera ${maxSingle}). Debe dividirse en "### Parte 1" y "### Parte 2".`
          );
        }
      }
    }

    // 9. Badges obligatorios de transparencia
    if (sections.transparency) {
      for (const badge of config.editorialRules.requiredTransparencyBadges) {
        if (!sections.transparency.content.includes(badge)) {
          errors.push(`Falta la leyenda obligatoria de transparencia: "${badge}"`);
        }
      }
      if (frontmatter.source_url && !sections.transparency.content.includes(frontmatter.source_url)) {
        errors.push("La sección [transparency] debe incluir un hipervínculo directo al paper o informe original (source_url).");
      }
    }

    // 10. Validación estricta de widget interactivo si está declarado
    let widgetData = null;
    const SUPPORTED_WIDGET_TYPES = new Set(["chartjs", "interactive-matrix", "bar-comparison"]);
    if (sections.widget) {
      try {
        widgetData = extractJsonFence(sections.widget.content);
        if (!widgetData || !widgetData.type) {
          errors.push("La sección [widget] está presente pero no contiene un bloque ```json válido con propiedad 'type'.");
        } else if (!SUPPORTED_WIDGET_TYPES.has(widgetData.type)) {
          errors.push(`Tipo de widget no soportado: "${widgetData.type}". Permitidos: ${[...SUPPORTED_WIDGET_TYPES].join(", ")}.`);
        } else if (widgetData.type === "chartjs") {
          const labels = widgetData.chart?.data?.labels;
          const datasets = widgetData.chart?.data?.datasets;
          if (!widgetData.chart?.type || !Array.isArray(labels) || labels.length === 0 || !Array.isArray(datasets) || datasets.length === 0) {
            errors.push("El widget 'chartjs' debe incluir chart.type, chart.data.labels y chart.data.datasets con datos reales.");
          }
        } else if (widgetData.type === "interactive-matrix" || widgetData.type === "bar-comparison") {
          if (!Array.isArray(widgetData.items) || widgetData.items.length === 0) {
            errors.push(`El widget '${widgetData.type}' debe incluir una lista no vacía en 'items'.`);
          }
        }
      } catch (err) {
        errors.push(`JSON inválido en sección [widget]: ${err.message}`);
      }
    } else if (frontmatter.has_widget === true) {
      errors.push("frontmatter indica has_widget: true pero falta la sección ## [widget].");
    }

    // 10b. Coherencia de promesas visuales: no anunciar "gráfico interactivo" sin chartjs real
    const allCopyText = [
      frontmatter.title || "",
      frontmatter.summary || "",
      sections.hook?.content || "",
      sections.breakdown?.content || "",
      sections.humanistic?.content || "",
      sections.elevenlabs?.content || "",
      sections.reel?.content || ""
    ]
      .join(" ")
      .toLowerCase();
    if (/gr[áa]fico\s+interactivo/.test(allCopyText) && widgetData?.type !== "chartjs") {
      errors.push('El artículo o sus guiones mencionan "gráfico interactivo", pero no incluye un widget tipo "chartjs".');
    }

    // 10c. Verificar existencia de imagen en artículos publicados o programados para la nube
    const articleStatus = String(frontmatter.status || "published").toLowerCase();
    if ((articleStatus === "published" || articleStatus === "publicado" || articleStatus === "scheduled") && frontmatter.image) {
      const imgAbsPath = path.resolve(ROOT, "..", "articulos", frontmatter.image);
      try {
        await fs.access(imgAbsPath);
      } catch {
        errors.push(`Imagen de portada inexistente para artículo (${articleStatus}): "${frontmatter.image}".`);
      }
    }

    // 11. Control anti-clickbait / anti-sensacionalismo
    const lowerText = `${frontmatter.title || ""} ${sections.hook?.content || ""} ${sections.breakdown?.content || ""}`.toLowerCase();
    for (const pattern of config.editorialRules.blockedClickbaitPatterns) {
      if (lowerText.includes(pattern)) {
        errors.push(`Lenguaje sensacionalista / clickbait detectado: "${pattern}".`);
      }
    }

    // 12. Validación de guion ElevenLabs (pausas y pronunciación) y guion Reel (gancho 3s + overlays)
    if (sections.elevenlabs && !/\[pausa/i.test(sections.elevenlabs.content)) {
      warnings.push("El guion de ElevenLabs no incluye marcadores explícitos de pausa ([pausa ...]).");
    }
    if (sections.reel) {
      const reelLower = sections.reel.content.toLowerCase();
      if (!reelLower.includes("0-3") && !reelLower.includes("gancho")) {
        warnings.push("El guion de Reel debería especificar claramente el gancho de los primeros 3 segundos.");
      }
    }

    // 13. Verificar frescura de traducciones estáticas (EN, IT, FR) para notas publicadas o programadas
    const sourceHash = computeArticleSourceHash(frontmatter, sections, widgetData);
    if (frontmatter.slug && (articleStatus === "published" || articleStatus === "publicado" || articleStatus === "scheduled")) {
      for (const lang of EXTRA_LANGS) {
        const trPath = path.join(TRANSLATIONS_DIR, lang, `${frontmatter.slug}.json`);
        try {
          const tr = JSON.parse(await fs.readFile(trPath, "utf8"));
          if (tr.source_hash && tr.source_hash !== sourceHash) {
            warnings.push(`Traducción [${lang}] desactualizada respecto al español (${frontmatter.slug}.json).`);
          }
        } catch {
          warnings.push(`Falta traducción [${lang}] para "${frontmatter.slug}" en redaccion/content/translations/${lang}/.`);
        }
      }
    }

    totalErrors += errors.length;
    results.push({
      filename,
      frontmatter,
      sections,
      widgetData,
      sourceHash,
      matchedSource,
      sourceIdentifier: idCheck,
      breakdownWords,
      errors,
      warnings
    });
  }

  return { config, results, totalErrors };
}

// Ejecución directa por CLI
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { results, totalErrors } = await validateAllArticles();
  for (const r of results) {
    const status = r.errors.length === 0 ? "OK" : "ERROR";
    console.log(`[${status}] ${r.filename} (${r.breakdownWords || 0} palabras en desglose | fuente: ${r.matchedSource?.name || "NO VÁLIDA"})`);
    for (const e of r.errors) console.error(`   ✗ ${e}`);
    for (const w of r.warnings) console.warn(`   ⚠ ${w}`);
  }
  if (totalErrors > 0) {
    console.error(`\nValidación fallida con ${totalErrors} error(es). Publicación bloqueada.`);
    process.exit(1);
  }
  console.log(`\nTodos los artículos (${results.length}) aprobaron la validación estricta de fuentes y pedagogía.`);
}
