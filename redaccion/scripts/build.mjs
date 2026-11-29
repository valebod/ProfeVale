#!/usr/bin/env node
// redaccion/scripts/build.mjs
// Generador de sitio estático modular (cero dependencias npm) listo para Cloudflare Pages.
// Compila artículos validados en Markdown -> HTML5 accesible + RSS 2.0 + JSON API + sitemap.xml.

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { escapeHtml, renderMarkdown } from "../lib/markdown.mjs";
import { renderInteractiveWidget } from "../lib/widgets.mjs";
import { validateAllArticles } from "./validate.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REDACCION_ROOT = path.resolve(__dirname, "..");
const SITE_ROOT = path.resolve(REDACCION_ROOT, "..");
const OUT_DIR = path.join(SITE_ROOT, "articulos");

const LOGO_SVG = `<svg class="site-logo-svg" xmlns="http://www.w3.org/2000/svg" viewBox="10 30 226 180" aria-hidden="true">
  <defs>
    <mask id="pv-cel" maskUnits="userSpaceOnUse" x="0" y="0" width="260" height="260">
      <rect width="260" height="260" fill="#fff"/>
      <path d="M101 123V135L88 148V152" fill="none" stroke="#000" stroke-width="5"/>
      <circle cx="88" cy="159" r="6.5" fill="none" stroke="#000" stroke-width="5"/>
      <path d="M72 123V131" fill="none" stroke="#000" stroke-width="5"/>
      <circle cx="72" cy="136.5" r="3.6" fill="#000"/>
    </mask>
    <mask id="pv-up" maskUnits="userSpaceOnUse" x="0" y="0" width="260" height="260">
      <rect width="260" height="260" fill="#fff"/>
      <path d="M176 65.5L187.3 72L187.3 85L176 91.5L164.7 85L164.7 72Z" fill="#000"/>
      <line x1="176" y1="65.5" x2="124" y2="35.5" stroke="#000" stroke-width="5"/>
      <line x1="187.3" y1="72" x2="187.3" y2="12" stroke="#000" stroke-width="5"/>
      <line x1="187.3" y1="85" x2="239.2" y2="55" stroke="#000" stroke-width="5"/>
      <line x1="176" y1="91.5" x2="228" y2="121.5" stroke="#000" stroke-width="5"/>
      <line x1="164.7" y1="85" x2="164.7" y2="145" stroke="#000" stroke-width="5"/>
      <line x1="164.7" y1="72" x2="112.8" y2="102" stroke="#000" stroke-width="5"/>
    </mask>
    <mask id="pv-low" maskUnits="userSpaceOnUse" x="0" y="0" width="260" height="260">
      <rect width="260" height="260" fill="#fff"/>
      <path d="M112 192C148 160 182 140 214 128C186 146 156 166 120 196Z" fill="#000"/>
    </mask>
  </defs>
  <path d="M20 40H62L88 101.2 114 40H156L123.3 117H52.7Z" fill="#005388"/>
  <path d="M55.3 123H120.7L88 200Z" fill="#23AEDD" mask="url(#pv-cel)"/>
  <path d="M162 40H182A38.5 38.5 0 0 1 182 117H129.3Z" fill="#EE6E0B" mask="url(#pv-up)"/>
  <path d="M126.7 123H226C220 164 206 200 168 200H94Z" fill="#75A90F" mask="url(#pv-low)"/>
</svg>`;

function formatDateEsAr(isoDate) {
  const [y, m, d] = String(isoDate).split("-").map(Number);
  const months = [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
  ];
  if (!y || !m || !d) return isoDate;
  return `${d} de ${months[m - 1]} de ${y}`;
}

function getCategoryMeta(categoryId, config) {
  return (
    config.editorialRules.categories.find((c) => c.id === categoryId) || {
      id: categoryId,
      label: categoryId,
      accent: "azul"
    }
  );
}

function renderHeader({ assetPrefix, homeHref, currentPage }) {
  return `<header class="site-header">
  <div class="header-inner">
    <a class="site-logo" href="${homeHref}">
      ${LOGO_SVG}
      <span class="site-logo-text">
        <span class="site-logo-brand">ProfeVale.IA</span>
        <span class="site-logo-sub">Artículos IA · Ética y Sociedad</span>
      </span>
    </a>

    <nav class="site-nav" aria-label="Principal">
      <button
        class="menu-button"
        type="button"
        popovertarget="site-menu"
        popovertargetaction="toggle"
        aria-controls="site-menu"
      >
        <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round">
          <path d="M4 6h16M4 12h16M4 18h16"/>
        </svg>
        <span>Menú</span>
      </button>

      <ul id="site-menu" class="site-menu" popover="auto">
        <li><a href="${assetPrefix}../index.html">ProfeVale.IA</a></li>
        <li><a href="${homeHref}"${currentPage === "index" ? ' aria-current="page"' : ""}>Artículos IA</a></li>
        <li><a href="${homeHref}#fuentes-verificadas">Fuentes verificadas</a></li>
        <li><a href="${homeHref}feed.xml">RSS</a></li>
      </ul>
    </nav>
  </div>
</header>`;
}

function renderFooter(config, homeHref, assetPrefix) {
  return `<footer class="site-footer">
  <div class="container footer-grid">
    <div>
      <p class="footer-brand">ProfeVale.IA · Artículos IA</p>
      <p class="footer-desc">
        Artículos respaldados por fuentes verificadas, para comprender la inteligencia artificial sin jerga y fortalecer nuestro pensamiento crítico. Cada publicación enlaza directamente a investigaciones revisadas por pares u observatorios independientes.
      </p>
    </div>
    <nav class="footer-nav" aria-label="Enlaces institucionales">
      <ul>
        <li><a href="${assetPrefix}../index.html">Inicio ProfeVale.IA</a></li>
        <li><a href="${homeHref}">Portada de Artículos IA</a></li>
        <li><a href="${homeHref}#fuentes-verificadas">Carta de Fuentes Verificadas</a></li>
        <li><a href="${homeHref}feed.xml">Suscribirse por RSS</a></li>
        <li><a href="mailto:${escapeHtml(config.site.author.email)}">Contacto editorial</a></li>
      </ul>
    </nav>
  </div>
  <div class="container footer-bottom">
    <p>© ${new Date().getFullYear()} ${escapeHtml(config.site.author.name)} · Esquel / Montevideo · Inteligencia artificial con mirada humana.</p>
  </div>
</footer>`;
}

function renderArticlePage(item, allItems, config) {
  const fm = item.frontmatter;
  const cat = getCategoryMeta(fm.category, config);
  const canonicalUrl = `${config.site.baseUrl}${config.site.sectionPath}/${fm.slug}/`;
  const imageUrl = `${config.site.baseUrl}${config.site.sectionPath}/${fm.image}`;
  const hasChartJs = item.widgetData?.type === "chartjs";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: fm.title,
    description: fm.summary,
    datePublished: fm.date,
    dateModified: fm.date,
    inLanguage: "es-AR",
    mainEntityOfPage: canonicalUrl,
    image: [imageUrl],
    author: {
      "@type": "Person",
      name: config.site.author.name,
      alternateName: "Profe Vale",
      url: `${config.site.baseUrl}/`
    },
    publisher: {
      "@type": "Organization",
      name: "ProfeVale.IA",
      logo: {
        "@type": "ImageObject",
        url: `${config.site.baseUrl}/LogoProfeVale.png`
      }
    },
    citation: {
      "@type": "ScholarlyArticle",
      name: fm.source_title,
      url: fm.source_url,
      identifier: fm.source_doi
    }
  };

  const related = allItems.filter((x) => x.frontmatter.slug !== fm.slug).slice(0, 2);

  const widgetHtml = item.widgetData ? renderInteractiveWidget(item.widgetData, fm.slug) : "";

  const doiChipHtml = item.sourceIdentifier.href
    ? `<a class="meta-doi" href="${escapeHtml(item.sourceIdentifier.href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.sourceIdentifier.label)}</a>`
    : `<span class="meta-doi">${escapeHtml(item.sourceIdentifier.label)}</span>`;

  const tagsHtml = (fm.tags || [])
    .map((t) => `<li class="tag-chip">#${escapeHtml(t)}</li>`)
    .join("");

  const relatedHtml = related
    .map((rel) => {
      const rfm = rel.frontmatter;
      const rcat = getCategoryMeta(rfm.category, config);
      return `<article class="related-card">
        <a href="../${escapeHtml(rfm.slug)}/">
          <span class="cat-badge cat-badge--${escapeHtml(rcat.accent)}">${escapeHtml(rcat.label)}</span>
          <h3>${escapeHtml(rfm.title)}</h3>
          <p>${escapeHtml(rfm.summary)}</p>
          <span class="related-meta">${escapeHtml(rfm.read_time)} · ${escapeHtml(rel.matchedSource.name)}</span>
        </a>
      </article>`;
    })
    .join("\n");

  return `<!DOCTYPE html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(fm.title)} | Artículos IA · ProfeVale.IA</title>
  <meta name="description" content="${escapeHtml(fm.summary)}">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  <meta name="author" content="${escapeHtml(config.site.author.name)}">
  <meta name="theme-color" content="#005388">
  <link rel="icon" type="image/svg+xml" href="../../favicon.svg">
  <link rel="icon" type="image/png" href="../../LogoProfeVale.png">
  <link rel="alternate" type="application/rss+xml" title="Artículos IA · ProfeVale.IA" href="../feed.xml">
  <meta property="og:type" content="article">
  <meta property="og:locale" content="es_AR">
  <meta property="og:site_name" content="ProfeVale.IA · Artículos IA">
  <meta property="og:title" content="${escapeHtml(fm.title)}">
  <meta property="og:description" content="${escapeHtml(fm.summary)}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:image" content="${escapeHtml(imageUrl)}">
  <meta property="og:image:width" content="1376">
  <meta property="og:image:height" content="768">
  <meta property="og:image:alt" content="${escapeHtml(fm.image_alt)}">
  <meta name="twitter:card" content="summary_large_image">
  <script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Montserrat:wght@500;600;700;800&family=Playfair+Display:ital,wght@0,600;1,500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../assets/redaccion.css">
  ${hasChartJs ? '<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.8/dist/chart.umd.min.js" defer></script>' : ""}
  <script type="module" src="../assets/redaccion.js"></script>
</head>
<body class="page-article">
  <div id="reading-progress" class="reading-progress"></div>
  <a href="#contenido-principal" class="skip-link visually-hidden">Saltar al contenido principal</a>

  ${renderHeader({ assetPrefix: "../", homeHref: "../index.html", currentPage: "article" })}

  <main class="article-main">
    <article class="article-shell">
      <header class="article-hero container">
        <nav class="breadcrumb" aria-label="Ruta de navegación">
          <ol>
            <li><a href="../../index.html">Inicio</a></li>
            <li><a href="../index.html">Artículos IA</a></li>
            <li aria-current="page">${escapeHtml(cat.label)}</li>
          </ol>
        </nav>

        <div class="article-meta-top">
          <span class="cat-badge cat-badge--${escapeHtml(cat.accent)}">${escapeHtml(cat.label)}</span>
          <span class="source-pill">
            <svg class="icon-xs" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="9"/></svg>
            Fuente verificada: ${escapeHtml(item.matchedSource.name)}
          </span>
          <time datetime="${escapeHtml(fm.date)}">${escapeHtml(formatDateEsAr(fm.date))}</time>
          <span class="read-time">Lectura: ${escapeHtml(fm.read_time)}</span>
        </div>

        <h1 id="contenido-principal" tabindex="-1">${escapeHtml(fm.title)}</h1>
        <p class="article-summary">${escapeHtml(fm.summary)}</p>

        <div class="article-toolbar">
          <div class="author-byline">
            <span>Por <strong>Profe Vale (Vale Bodnar)</strong></span>
            ${doiChipHtml}
          </div>

          <div class="reader-tools" role="group" aria-label="Herramientas de lectura y producción">
            <button type="button" class="tool-btn" data-font-scale="toggle" aria-pressed="false">
              <span aria-hidden="true">A+</span> Letra cómoda
            </button>
            <button
              type="button"
              class="tool-btn tool-btn--warm"
              command="show-modal"
              commandfor="transmedia-dialog"
              data-open-dialog="transmedia-dialog"
            >
              <svg class="icon-xs" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/></svg>
              Kit Transmedia (Podcast + Reel)
            </button>
          </div>
        </div>

        <figure class="article-cover">
          <img
            src="../${escapeHtml(fm.image)}"
            alt="${escapeHtml(fm.image_alt)}"
            width="1376"
            height="768"
            fetchpriority="high"
            decoding="async"
          >
          <figcaption>
            Imagen ilustrativa generada con Nano Banana Pro en Antigravity (estilo: ${fm.nano_banana_style === "soft-claymation" ? "plastilina artesanal / soft claymation" : "fotorrealismo editorial 35 mm"}).
          </figcaption>
        </figure>
      </header>

      <div class="article-body container">
        <section class="prose-block prose-block--hook" aria-labelledby="sec-hook">
          <h2 id="sec-hook" class="section-kicker-heading">${escapeHtml(item.sections.hook.heading || "El dilema cotidiano")}</h2>
          ${renderMarkdown(item.sections.hook.content)}
        </section>

        <section class="prose-block" aria-labelledby="sec-breakdown">
          <h2 id="sec-breakdown">${escapeHtml(item.sections.breakdown.heading || "Qué encontró la investigación, en palabras simples")}</h2>
          ${renderMarkdown(item.sections.breakdown.content)}
        </section>

        ${widgetHtml}

        <section class="prose-block prose-block--humanistic" aria-labelledby="sec-humanistic">
          <span class="humanistic-label">Mirada humanista y ética</span>
          <h2 id="sec-humanistic">${escapeHtml(item.sections.humanistic.heading || "Dignidad, autonomía y comunidad")}</h2>
          ${renderMarkdown(item.sections.humanistic.content)}
        </section>

        <aside class="transparency-box" aria-labelledby="sec-transparency">
          <h2 id="sec-transparency">
            <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
            Nota al pie, transparencia y fuente verificada
          </h2>
          <div class="transparency-badges">
            <span class="t-badge">Nota elaborada con asistencia de Inteligencia Artificial.</span>
            <span class="t-badge">Imagen ilustrativa generada con Nano Banana Pro en Antigravity.</span>
          </div>
          <div class="transparency-citation">
            ${renderMarkdown(item.sections.transparency.content)}
          </div>
          <p class="source-direct-cta">
            <a class="btn-outline" href="${escapeHtml(fm.source_url)}" target="_blank" rel="noopener noreferrer">
              Leer documento original en ${escapeHtml(item.matchedSource.name)}
              <span class="visually-hidden"> (se abre en una pestaña nueva)</span>
            </a>
          </p>
        </aside>

        <ul class="tag-list" role="list" aria-label="Etiquetas de la nota">
          ${tagsHtml}
        </ul>
      </div>
    </article>

    ${
      related.length
        ? `<section class="related-section" aria-labelledby="related-heading">
      <div class="container">
        <h2 id="related-heading">Seguí leyendo en la Redacción</h2>
        <div class="related-grid">${relatedHtml}</div>
      </div>
    </section>`
        : ""
    }
  </main>

  <dialog id="transmedia-dialog" class="transmedia-dialog" closedby="any" aria-labelledby="transmedia-dialog-title">
    <div class="dialog-header">
      <div>
        <span class="dialog-kicker">Paquete Transmedia · Listo para producir</span>
        <h1 id="transmedia-dialog-title">${escapeHtml(fm.title)}</h1>
      </div>
      <form method="dialog">
        <button class="dialog-close" value="close" autofocus aria-label="Cerrar kit transmedia">
          <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          <span>Cerrar</span>
        </button>
      </form>
    </div>

    <div class="dialog-body">
      <details class="script-accordion" name="transmedia-kit" open>
        <summary>1. Guion de Podcast / Voz para ElevenLabs (2 minutos)</summary>
        <div class="script-content">
          <div class="script-actions">
            <button type="button" class="copy-btn" data-copy-target="script-elevenlabs">Copiar guion ElevenLabs</button>
          </div>
          <div id="script-elevenlabs" class="script-prose">${renderMarkdown(item.sections.elevenlabs.content)}</div>
        </div>
      </details>

      <details class="script-accordion" name="transmedia-kit">
        <summary>2. Guion de Social Reel (45 segundos · IG / FB / Shorts)</summary>
        <div class="script-content">
          <div class="script-actions">
            <button type="button" class="copy-btn" data-copy-target="script-reel">Copiar guion de Reel</button>
          </div>
          <div id="script-reel" class="script-prose">${renderMarkdown(item.sections.reel.content)}</div>
        </div>
      </details>

      <details class="script-accordion" name="transmedia-kit">
        <summary>3. Prompt visual para Nano Banana Pro (${escapeHtml(fm.nano_banana_style)})</summary>
        <div class="script-content">
          <div class="script-actions">
            <button type="button" class="copy-btn" data-copy-target="script-nano-prompt">Copiar prompt visual</button>
          </div>
          <pre id="script-nano-prompt" class="prompt-pre" role="region" aria-label="Prompt para Nano Banana Pro" tabindex="0"><code>${escapeHtml(fm.nano_banana_prompt)}</code></pre>
        </div>
      </details>
    </div>
  </dialog>

  <div id="live-announcer" class="visually-hidden" aria-live="polite" aria-atomic="true"></div>

  ${renderFooter(config, "../index.html", "../")}
</body>
</html>`;
}

function renderIndexPage(sortedItems, config) {
  const canonicalUrl = `${config.site.baseUrl}${config.site.sectionPath}/`;
  const lead = sortedItems[0];
  const rest = sortedItems.slice(1);

  const categoryButtons = [
    `<button type="button" class="filter-chip is-active" data-filter-category="all" aria-pressed="true">Todas (${sortedItems.length})</button>`,
    ...config.editorialRules.categories.map((c) => {
      const count = sortedItems.filter((x) => x.frontmatter.category === c.id).length;
      if (count === 0) return "";
      return `<button type="button" class="filter-chip" data-filter-category="${escapeHtml(c.id)}" aria-pressed="false">${escapeHtml(c.label)} (${count})</button>`;
    })
  ]
    .filter(Boolean)
    .join("\n");

  const renderCard = (item, isLead = false) => {
    const fm = item.frontmatter;
    const cat = getCategoryMeta(fm.category, config);
    const searchBlob = `${fm.title} ${fm.summary} ${(fm.tags || []).join(" ")} ${item.matchedSource.name} ${cat.label}`.toLowerCase();

    return `<article
      class="news-card${isLead ? " news-card--lead" : ""}"
      data-category="${escapeHtml(fm.category)}"
      data-search="${escapeHtml(searchBlob)}"
    >
      <a class="news-card-media" href="./${escapeHtml(fm.slug)}/">
        <img
          src="./${escapeHtml(fm.image)}"
          alt="${escapeHtml(fm.image_alt)}"
          width="1376"
          height="768"
          ${isLead ? 'fetchpriority="high"' : 'loading="lazy"'}
          decoding="async"
        >
      </a>
      <div class="news-card-body">
        <div class="news-card-meta">
          <span class="cat-badge cat-badge--${escapeHtml(cat.accent)}">${escapeHtml(cat.label)}</span>
          <span class="source-tag">${escapeHtml(item.matchedSource.name)}</span>
          ${item.widgetData ? '<span class="widget-pill">Con gráfico interactivo</span>' : ""}
        </div>
        <h3><a href="./${escapeHtml(fm.slug)}/">${escapeHtml(fm.title)}</a></h3>
        <p>${escapeHtml(fm.summary)}</p>
        <div class="news-card-foot">
          <span>${escapeHtml(formatDateEsAr(fm.date))} · ${escapeHtml(fm.read_time)}</span>
          <span class="card-cta" aria-hidden="true">Leer nota →</span>
        </div>
      </div>
    </article>`;
  };

  const whitelistItemsHtml = config.whitelistedSources
    .map(
      (s) => `<li class="whitelist-item">
        <strong>${escapeHtml(s.name)}</strong>
        <span>${escapeHtml(s.domains[0])}</span>
      </li>`
    )
    .join("\n");

  return `<!DOCTYPE html>
<html lang="es-AR">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Artículos IA | ProfeVale.IA</title>
  <meta name="description" content="Artículos respaldados por fuentes verificadas, para comprender la inteligencia artificial sin jerga y fortalecer nuestro pensamiento crítico. Por Profe Vale.">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  <meta name="author" content="${escapeHtml(config.site.author.name)}">
  <meta name="theme-color" content="#005388">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <link rel="icon" type="image/png" href="../LogoProfeVale.png">
  <link rel="alternate" type="application/rss+xml" title="Artículos IA · ProfeVale.IA" href="./feed.xml">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="es_AR">
  <meta property="og:site_name" content="ProfeVale.IA">
  <meta property="og:title" content="Artículos IA | ProfeVale.IA">
  <meta property="og:description" content="Artículos respaldados por fuentes verificadas, para comprender la inteligencia artificial sin jerga y fortalecer nuestro pensamiento crítico.">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:image" content="${escapeHtml(config.site.baseUrl)}/og-profevale.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Montserrat:wght@500;600;700;800&family=Playfair+Display:ital,wght@0,600;1,500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="./assets/redaccion.css">
  <script type="module" src="./assets/redaccion.js"></script>
</head>
<body class="page-index">
  <a href="#contenido-principal" class="skip-link visually-hidden">Saltar al contenido principal</a>

  ${renderHeader({ assetPrefix: "./", homeHref: "./index.html", currentPage: "index" })}

  <main>
    <section class="newsroom-hero">
      <div class="container">
        <div class="hero-kicker-row">
          <span class="kicker">Artículos IA · ProfeVale.IA</span>
          <button type="button" class="tool-btn" data-font-scale="toggle" aria-pressed="false">
            <span aria-hidden="true">A+</span> Letra cómoda
          </button>
        </div>
        <h1 id="contenido-principal" tabindex="-1">
          Mis artículos sobre IA, <span class="accent-hand">con mirada humana</span>
        </h1>
        <p class="hero-lead">
          Artículos respaldados por fuentes verificadas, para comprender la inteligencia artificial sin jerga y fortalecer nuestro pensamiento crítico en el trabajo, la escuela y la vida cotidiana.
        </p>

        <search class="filter-bar">
          <div class="search-field">
            <label for="notas-search">Buscar por tema, fuente o palabra clave</label>
            <input id="notas-search" type="search" placeholder="Ej.: UNESCO, trabajo, sesgos, escuela..." autocomplete="off">
          </div>
          <div class="filter-chips" role="group" aria-label="Filtrar notas por eje temático">
            ${categoryButtons}
          </div>
        </search>
        <p id="filter-status" class="filter-status" aria-live="polite">
          Mostrando ${sortedItems.length} notas verificadas.
        </p>
      </div>
    </section>

    <section class="newsroom-feed" aria-labelledby="feed-heading">
      <div class="container">
        <h2 id="feed-heading" class="visually-hidden">Artículos publicados</h2>
        <div class="news-grid" id="news-grid">
          ${renderCard(lead, true)}
          ${rest.map((item) => renderCard(item, false)).join("\n")}
        </div>
        <p id="empty-state" class="empty-state" hidden>
          No encontramos notas con ese filtro. Probá borrando la búsqueda o eligiendo “Todas”.
        </p>
      </div>
    </section>

    <section id="fuentes-verificadas" class="charter-section" aria-labelledby="charter-heading">
      <div class="container charter-layout">
        <div class="charter-intro">
          <span class="kicker">Compromiso editorial y verificación estricta</span>
          <h2 id="charter-heading">Solo publicamos a partir de 7 fuentes validadas</h2>
          <p>
            Nuestro motor editorial bloquea automáticamente cualquier borrador que no enlace a una investigación revisada por pares o a un observatorio reconocido. Cada nota incluye su cita completa, DOI o informe verificable, y un paquete transmedia para radio/podcast y redes.
          </p>
          <p class="charter-note">
            <strong>Transparencia total:</strong> Todas las piezas se elaboran con asistencia de Inteligencia Artificial bajo curaduría humana de Profe Vale y llevan sus leyendas visibles al pie.
          </p>
        </div>

        <ul class="whitelist-grid" role="list" aria-label="Lista blanca de fuentes verificadas">
          ${whitelistItemsHtml}
        </ul>
      </div>
    </section>
  </main>

  <div id="live-announcer" class="visually-hidden" aria-live="polite" aria-atomic="true"></div>

  ${renderFooter(config, "./index.html", "./")}
</body>
</html>`;
}

function renderRssFeed(sortedItems, config) {
  const base = `${config.site.baseUrl}${config.site.sectionPath}`;
  const itemsXml = sortedItems
    .map((item) => {
      const fm = item.frontmatter;
      const url = `${base}/${fm.slug}/`;
      return `    <item>
      <title>${escapeHtml(fm.title)}</title>
      <link>${escapeHtml(url)}</link>
      <guid isPermaLink="true">${escapeHtml(url)}</guid>
      <pubDate>${new Date(`${fm.date}T12:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeHtml(fm.summary)} — Fuente verificada: ${escapeHtml(item.matchedSource.name)} (${escapeHtml(fm.source_doi)}).</description>
      <category>${escapeHtml(fm.category)}</category>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeHtml(config.site.name)}</title>
    <link>${escapeHtml(base)}/</link>
    <atom:link href="${escapeHtml(base)}/feed.xml" rel="self" type="application/rss+xml"/>
    <description>Divulgación crítica y pedagógica sobre ética en Inteligencia Artificial, derechos digitales y sociedad por Profe Vale.</description>
    <language>es-ar</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${itemsXml}
  </channel>
</rss>
`;
}

async function updateSitemap(sortedItems, config) {
  const sitemapPath = path.join(SITE_ROOT, "sitemap.xml");
  const today = new Date().toISOString().slice(0, 10);
  const base = config.site.baseUrl;

  const urls = [
    { loc: `${base}/`, lastmod: "2026-11-26", changefreq: "weekly", priority: "1.0" },
    { loc: `${base}/cooperacion`, lastmod: "2026-11-28", changefreq: "monthly", priority: "0.9" },
    { loc: `${base}/articulos/`, lastmod: today, changefreq: "daily", priority: "0.95" },
    ...sortedItems.map((item) => ({
      loc: `${base}/articulos/${item.frontmatter.slug}/`,
      lastmod: item.frontmatter.date,
      changefreq: "monthly",
      priority: "0.85"
    }))
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) =>
      `  <url><loc>${escapeHtml(u.loc)}</loc><lastmod>${escapeHtml(u.lastmod)}</lastmod><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`
  )
  .join("\n")}
</urlset>
`;
  await fs.writeFile(sitemapPath, xml, "utf8");
}

async function main() {
  const { config, results, totalErrors } = await validateAllArticles();
  if (totalErrors > 0) {
    console.error(`Compilación abortada: se detectaron ${totalErrors} error(es) de validación.`);
    process.exit(1);
  }

  const active = results.filter((item) => {
    const st = String(item.frontmatter.status || "published").toLowerCase();
    return st === "published" || st === "publicado";
  });

  const sorted = [...active].sort((a, b) =>
    String(b.frontmatter.date).localeCompare(String(a.frontmatter.date))
  );

  await fs.mkdir(OUT_DIR, { recursive: true });

  // 1. Compilar páginas individuales de artículos
  for (const item of sorted) {
    const slugDir = path.join(OUT_DIR, item.frontmatter.slug);
    await fs.mkdir(slugDir, { recursive: true });
    const html = renderArticlePage(item, sorted, config);
    await fs.writeFile(path.join(slugDir, "index.html"), html, "utf8");
  }

  // 2. Compilar portada /notas/index.html
  await fs.writeFile(path.join(OUT_DIR, "index.html"), renderIndexPage(sorted, config), "utf8");

  // 3. Compilar RSS feed
  await fs.writeFile(path.join(OUT_DIR, "feed.xml"), renderRssFeed(sorted, config), "utf8");

  // 4. Compilar índice JSON (útil para integraciones, búsqueda externa o ValeBot RAG)
  const manifest = {
    generated_at: new Date().toISOString(),
    site: `${config.site.baseUrl}${config.site.sectionPath}/`,
    count: sorted.length,
    articles: sorted.map((item) => ({
      title: item.frontmatter.title,
      slug: item.frontmatter.slug,
      url: `${config.site.baseUrl}${config.site.sectionPath}/${item.frontmatter.slug}/`,
      date: item.frontmatter.date,
      category: item.frontmatter.category,
      tags: item.frontmatter.tags,
      read_time: item.frontmatter.read_time,
      summary: item.frontmatter.summary,
      source_org: item.matchedSource.name,
      source_url: item.frontmatter.source_url,
      source_doi: item.frontmatter.source_doi,
      image: `${config.site.baseUrl}${config.site.sectionPath}/${item.frontmatter.image}`,
      has_widget: Boolean(item.widgetData),
      nano_banana_style: item.frontmatter.nano_banana_style
    }))
  };
  await fs.writeFile(path.join(OUT_DIR, "articles.json"), JSON.stringify(manifest, null, 2), "utf8");

  // 5. Actualizar sitemap.xml
  await updateSitemap(sorted, config);

  console.log(`Compilación exitosa: ${sorted.length} nota(s) generadas en ${OUT_DIR}`);
  for (const item of sorted) {
    console.log(`  ✓ /articulos/${item.frontmatter.slug}/index.html (${item.matchedSource.name})`);
  }
}

main().catch((err) => {
  console.error("Error durante la compilación:", err);
  process.exit(1);
});
