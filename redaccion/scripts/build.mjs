#!/usr/bin/env node
// redaccion/scripts/build.mjs
// Generador de sitio estático modular multiidioma (ES, EN, IT, FR · cero dependencias npm) listo para Cloudflare Pages.
// Compila portada principal + artículos validados en Markdown + traducciones -> HTML5 accesible + RSS 2.0 + JSON API + sitemap.xml.

import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { escapeHtml, renderMarkdown } from "../lib/markdown.mjs";
import { renderInteractiveWidget } from "../lib/widgets.mjs";
import {
  SUPPORTED_LANGS,
  LANG_META,
  UI_STRINGS,
  formatDateForLang,
  getCategoryLabel,
  mergeLocalizedWidget
} from "../lib/i18n.mjs";
import { validateAllArticles } from "./validate.mjs";
import { buildHomePages } from "./build-home.mjs";
import { buildLegalPages, LEGAL_SLUGS, getLegalUrl, getLegalHref } from "./build-legal.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REDACCION_ROOT = path.resolve(__dirname, "..");
const SITE_ROOT = path.resolve(REDACCION_ROOT, "..");
const OUT_DIR = path.join(SITE_ROOT, "articulos");
const TRANSLATIONS_DIR = path.join(REDACCION_ROOT, "content", "translations");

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

async function computeAssetVersion(relPath) {
  if (!relPath) return "";
  try {
    const buf = await fs.readFile(path.join(OUT_DIR, relPath));
    return crypto.createHash("sha256").update(buf).digest("hex").slice(0, 8);
  } catch {
    return "";
  }
}

const computeImageVersion = computeAssetVersion;

function withImageVersion(imageRel, version) {
  if (!imageRel || !version) return imageRel;
  return `${imageRel}?v=${version}`;
}

function getCategoryMeta(categoryId, lang, config) {
  const found = config.editorialRules.categories.find((c) => c.id === categoryId) || {
    id: categoryId,
    label: categoryId,
    accent: "azul"
  };
  return {
    id: found.id,
    accent: found.accent,
    label: getCategoryLabel(categoryId, lang, config)
  };
}

function getCanonicalArticleUrl(baseUrl, sectionPath, lang, slug) {
  return lang === "es"
    ? `${baseUrl}${sectionPath}/${slug}/`
    : `${baseUrl}${sectionPath}/${lang}/${slug}/`;
}

function getCanonicalIndexUrl(baseUrl, sectionPath, lang) {
  return lang === "es"
    ? `${baseUrl}${sectionPath}/`
    : `${baseUrl}${sectionPath}/${lang}/`;
}

function renderHreflangLinks(urlByLang) {
  return [
    ...SUPPORTED_LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${escapeHtml(urlByLang[l])}">`),
    `<link rel="alternate" hreflang="x-default" href="${escapeHtml(urlByLang.es)}">`
  ].join("\n  ");
}

function renderAutoDetectScript(lang, redirectMap) {
  if (lang !== "es") return "";
  const mapJson = JSON.stringify(redirectMap).replace(/</g, "\\u003c");
  // Solo aplica redirección si la persona eligió explícitamente otro idioma en el selector manual (pv_lang).
  // Nunca redirige automáticamente por idioma del navegador ni a rastreadores (Googlebot, Mediapartners-Google, AdsBot, etc.).
  return `<script>(function(){try{if(/mediapartners-google|adsbot|googleother|google-inspectiontool|apis-google|storebot-google|bot|crawl|spider|slurp|bingpreview|googlebot|duckduckbot|yandex|baiduspider|facebookexternalhit|twitterbot|whatsapp|linkedinbot/i.test(navigator.userAgent))return;var s={es:1,en:1,it:1,fr:1};var p=localStorage.getItem('pv_lang');if(!p||!s[p]||p==='es')return;var m=${mapJson};if(m[p])location.replace(m[p]+location.hash);}catch(e){}})();</script>`;
}

function renderLangSwitcher(currentLang, langSwitchUrls, ariaLabel) {
  const links = SUPPORTED_LANGS.map((l) => {
    const isCurrent = l === currentLang;
    return `<a href="${escapeHtml(langSwitchUrls[l])}" lang="${l}" hreflang="${l}" data-set-lang="${l}" title="${escapeHtml(LANG_META[l].name)}"${isCurrent ? ' aria-current="page"' : ""}>${LANG_META[l].label}</a>`;
  }).join(" ");
  return `<nav class="lang-switch" aria-label="${escapeHtml(ariaLabel)}">${links}</nav>`;
}

function renderHeader({ lang, siteHomeHref, articlesIndexHref, feedHref, currentPage, langSwitchUrls, depthFromRoot }) {
  const ui = UI_STRINGS[lang];
  return `<header class="site-header">
  <div class="header-inner">
    <a class="site-logo" href="${escapeHtml(articlesIndexHref)}">
      ${LOGO_SVG}
      <span class="site-logo-text">
        <span class="site-logo-brand">ProfeVale.IA</span>
        <span class="site-logo-sub">${escapeHtml(ui.logoSub)}</span>
      </span>
    </a>

    <div class="header-controls">
      ${renderLangSwitcher(lang, langSwitchUrls, ui.langAria)}

      <nav class="site-nav" aria-label="${escapeHtml(ui.navAria)}">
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
          <span>${escapeHtml(ui.menuButton)}</span>
        </button>

        <ul id="site-menu" class="site-menu" popover="auto">
          <li><a href="${escapeHtml(siteHomeHref)}">${escapeHtml(ui.navHome)}</a></li>
          <li><a href="${escapeHtml(articlesIndexHref)}"${currentPage === "index" ? ' aria-current="page"' : ""}>${escapeHtml(ui.navArticles)}</a></li>
          <li><a href="${escapeHtml(articlesIndexHref)}#fuentes-verificadas">${escapeHtml(ui.navSources)}</a></li>
          <li><a href="${escapeHtml(getLegalHref(lang, "editorial", depthFromRoot))}">${escapeHtml(ui.footerEditorial)}</a></li>
          <li><a href="${escapeHtml(getLegalHref(lang, "contacto", depthFromRoot))}">${escapeHtml(ui.footerContactPage)}</a></li>
          <li><a href="${escapeHtml(feedHref)}">${escapeHtml(ui.navRss)}</a></li>
        </ul>
      </nav>
    </div>
  </div>
</header>`;
}

function renderFooter(config, lang, siteHomeHref, articlesIndexHref, feedHref, depthFromRoot) {
  const ui = UI_STRINGS[lang];
  return `<footer class="site-footer">
  <div class="container footer-grid">
    <div>
      <p class="footer-brand">${escapeHtml(ui.footerBrand)}</p>
      <p class="footer-desc">
        ${escapeHtml(ui.footerDesc)}
      </p>
    </div>
    <nav class="footer-nav" aria-label="${escapeHtml(ui.footerNavAria)}">
      <ul>
        <li><a href="${escapeHtml(siteHomeHref)}">${escapeHtml(ui.footerHome)}</a></li>
        <li><a href="${escapeHtml(articlesIndexHref)}">${escapeHtml(ui.footerIndex)}</a></li>
        <li><a href="${escapeHtml(articlesIndexHref)}#fuentes-verificadas">${escapeHtml(ui.footerCharter)}</a></li>
        <li><a href="${escapeHtml(getLegalHref(lang, "editorial", depthFromRoot))}">${escapeHtml(ui.footerEditorial)}</a></li>
        <li><a href="${escapeHtml(getLegalHref(lang, "privacidad", depthFromRoot))}">${escapeHtml(ui.footerPrivacy)}</a></li>
        <li><a href="${escapeHtml(getLegalHref(lang, "terminos", depthFromRoot))}">${escapeHtml(ui.footerTerms)}</a></li>
        <li><a href="${escapeHtml(getLegalHref(lang, "contacto", depthFromRoot))}">${escapeHtml(ui.footerContactPage)}</a></li>
        <li><a href="${escapeHtml(feedHref)}">${escapeHtml(ui.footerRss)}</a></li>
      </ul>
    </nav>
  </div>
  <div class="container footer-bottom">
    <p>© ${new Date().getFullYear()} ${escapeHtml(config.site.author.name)} · ${escapeHtml(ui.footerTagline)}</p>
  </div>
</footer>`;
}

async function loadTranslation(lang, slug) {
  if (lang === "es") return null;
  const filePath = path.join(TRANSLATIONS_DIR, lang, `${slug}.json`);
  try {
    return JSON.parse(await fs.readFile(filePath, "utf8"));
  } catch {
    return null;
  }
}

function localizeItem(item, lang, translation) {
  if (lang === "es" || !translation) return item;

  const fm = {
    ...item.frontmatter,
    title: translation.title || item.frontmatter.title,
    summary: translation.summary || item.frontmatter.summary,
    image_alt: translation.image_alt || item.frontmatter.image_alt,
    read_time: translation.read_time || item.frontmatter.read_time,
    tags: Array.isArray(translation.tags) && translation.tags.length ? translation.tags : item.frontmatter.tags
  };

  const trSec = translation.sections || {};
  const sections = {
    ...item.sections,
    hook: {
      heading: trSec.hook?.heading || item.sections.hook.heading,
      content: trSec.hook?.content || item.sections.hook.content
    },
    breakdown: {
      heading: trSec.breakdown?.heading || item.sections.breakdown.heading,
      content: trSec.breakdown?.content || item.sections.breakdown.content
    },
    humanistic: {
      heading: trSec.humanistic?.heading || item.sections.humanistic.heading,
      content: trSec.humanistic?.content || item.sections.humanistic.content
    },
    transparency: {
      heading: trSec.transparency?.heading || item.sections.transparency.heading,
      content: trSec.transparency?.content || item.sections.transparency.content
    }
  };

  const widgetData = mergeLocalizedWidget(item.widgetData, translation.widget);

  return {
    ...item,
    frontmatter: fm,
    sections,
    widgetData
  };
}

function stripDuplicateTransparencyBadges(md) {
  return (md || "")
    .split(/\r?\n/)
    .filter((line) => {
      const clean = line.replace(/[*_`>-]/g, "").trim();
      if (!clean) return true;
      // Filtrar las dos leyendas obligatorias (en ES/EN/IT/FR) porque ya se muestran como badges arriba
      if (/Nano Banana Pro/i.test(clean)) return false;
      if (
        /^(Nota|Article|Articolo|Note)\s+(elaborada|prepared|drafted|written|created|produced|elaborato|realizzato|redatto|scritto|élaboré|rédigé|préparé|réalisé)/i.test(clean) &&
        /(Inteligencia Artificial|Artificial Intelligence|Intelligenza Artificiale|Intelligence Artificielle)/i.test(clean)
      ) {
        return false;
      }
      return true;
    })
    .join("\n")
    .trim();
}

function renderArticlePage(item, allItems, config, lang, assetVersions = {}) {
  const ui = UI_STRINGS[lang];
  const meta = LANG_META[lang];
  const fm = item.frontmatter;
  const cat = getCategoryMeta(fm.category, lang, config);
  const canonicalUrl = getCanonicalArticleUrl(config.site.baseUrl, config.site.sectionPath, lang, fm.slug);
  const versionedImageRel = withImageVersion(fm.image, item.imageVersion);
  const imageUrl = `${config.site.baseUrl}${config.site.sectionPath}/${versionedImageRel}`;
  const hasChartJs = item.widgetData?.type === "chartjs";

  const siteRootPrefix = lang === "es" ? "../../" : "../../../";
  const depthFromRoot = lang === "es" ? 2 : 3;
  const articulosAssetPrefix = lang === "es" ? "../" : "../../";
  const siteHomeHref = lang === "es" ? "../../" : `../../../${lang}/`;
  const articlesIndexHref = "../";
  const feedHref = "../feed.xml";

  const langSwitchUrls =
    lang === "es"
      ? {
          es: "./",
          en: `../en/${fm.slug}/`,
          it: `../it/${fm.slug}/`,
          fr: `../fr/${fm.slug}/`
        }
      : {
          es: `../../${fm.slug}/`,
          en: lang === "en" ? "./" : `../../en/${fm.slug}/`,
          it: lang === "it" ? "./" : `../../it/${fm.slug}/`,
          fr: lang === "fr" ? "./" : `../../fr/${fm.slug}/`
        };

  const urlByLang = Object.fromEntries(
    SUPPORTED_LANGS.map((l) => [l, getCanonicalArticleUrl(config.site.baseUrl, config.site.sectionPath, l, fm.slug)])
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: fm.title,
    description: fm.summary,
    datePublished: fm.date,
    dateModified: fm.date,
    inLanguage: meta.htmlLang,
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
  const widgetHtml = item.widgetData ? renderInteractiveWidget(item.widgetData, fm.slug, lang) : "";
  const citationOnlyMd = stripDuplicateTransparencyBadges(item.sections.transparency.content);

  const tagsHtml = (fm.tags || [])
    .map((t) => `<li class="tag-chip">#${escapeHtml(t)}</li>`)
    .join("");

  const relatedHtml = related
    .map((rel) => {
      const rfm = rel.frontmatter;
      const rcat = getCategoryMeta(rfm.category, lang, config);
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
<html lang="${meta.htmlLang}">
<head>
  ${renderAutoDetectScript(lang, {
    en: `../en/${fm.slug}/`,
    it: `../it/${fm.slug}/`,
    fr: `../fr/${fm.slug}/`
  })}
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(fm.title)} | ${escapeHtml(ui.metaArticleSuffix)}</title>
  <meta name="description" content="${escapeHtml(fm.summary)}">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  ${renderHreflangLinks(urlByLang)}
  <meta name="author" content="${escapeHtml(config.site.author.name)}">
  <meta name="theme-color" content="#005388">
  <meta name="google-adsense-account" content="ca-pub-2853501498139214">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2853501498139214" crossorigin="anonymous"></script>
  <link rel="icon" type="image/svg+xml" href="${siteRootPrefix}favicon.svg">
  <link rel="icon" type="image/png" href="${siteRootPrefix}LogoProfeVale.png">
  <link rel="alternate" type="application/rss+xml" title="${escapeHtml(ui.rssTitle)}" href="${feedHref}">
  <meta property="og:type" content="article">
  <meta property="og:locale" content="${meta.ogLocale}">
  <meta property="og:site_name" content="${escapeHtml(ui.metaArticleSuffix)}">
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
  <link rel="stylesheet" href="${articulosAssetPrefix}${withImageVersion("assets/redaccion.css", assetVersions.css)}">
  ${hasChartJs ? '<script src="https://cdn.jsdelivr.net/npm/chart.js@4.4.8/dist/chart.umd.min.js" defer></script>' : ""}
  <script type="module" src="${articulosAssetPrefix}${withImageVersion("assets/redaccion.js", assetVersions.js)}"></script>
</head>
<body class="page-article">
  <div id="reading-progress" class="reading-progress"></div>
  <a href="#contenido-principal" class="skip-link visually-hidden">${escapeHtml(ui.skipToContent)}</a>

  ${renderHeader({
    lang,
    siteHomeHref,
    articlesIndexHref,
    feedHref,
    currentPage: "article",
    langSwitchUrls,
    depthFromRoot
  })}

  <main class="article-main">
    <article class="article-shell">
      <header class="article-hero container">
        <nav class="breadcrumb" aria-label="${escapeHtml(ui.breadcrumbAria)}">
          <ol>
            <li><a href="${escapeHtml(siteHomeHref)}">${escapeHtml(ui.breadcrumbHome)}</a></li>
            <li><a href="${escapeHtml(articlesIndexHref)}">${escapeHtml(ui.sectionName)}</a></li>
            <li aria-current="page">${escapeHtml(cat.label)}</li>
          </ol>
        </nav>

        <div class="article-meta-top">
          <span class="cat-badge cat-badge--${escapeHtml(cat.accent)}">${escapeHtml(cat.label)}</span>
          <time datetime="${escapeHtml(fm.date)}">${escapeHtml(formatDateForLang(fm.date, lang))}</time>
          <span class="read-time">${escapeHtml(ui.readTimePrefix)} ${escapeHtml(fm.read_time)}</span>
        </div>

        <h1 id="contenido-principal" tabindex="-1">${escapeHtml(fm.title)}</h1>
        <p class="article-summary">${escapeHtml(fm.summary)}</p>

        <div class="article-toolbar">
          <div class="author-byline">
            <span>${escapeHtml(ui.bylinePrefix)} <strong>Profe Vale (Vale Bodnar)</strong></span>
          </div>

          <div class="reader-tools" role="group" aria-label="${escapeHtml(ui.readerToolsAria)}">
            <button
              type="button"
              class="tool-btn"
              data-font-scale="toggle"
              data-msg-on="${escapeHtml(ui.fontScaleOn)}"
              data-msg-off="${escapeHtml(ui.fontScaleOff)}"
              aria-pressed="false"
            >
              <span aria-hidden="true">A+</span> ${escapeHtml(ui.fontScaleLabel)}
            </button>
          </div>
        </div>

        <figure class="article-cover">
          <img
            src="${articulosAssetPrefix}${escapeHtml(versionedImageRel)}"
            alt="${escapeHtml(fm.image_alt)}"
            width="1376"
            height="768"
            fetchpriority="high"
            decoding="async"
          >
          <figcaption>${escapeHtml(ui.coverCaption)}</figcaption>
        </figure>
      </header>

      <div class="article-body container">
        <section class="prose-block prose-block--hook" aria-labelledby="sec-hook">
          <h2 id="sec-hook" class="section-kicker-heading">${escapeHtml(item.sections.hook.heading || ui.hookFallbackHeading)}</h2>
          ${renderMarkdown(item.sections.hook.content)}
        </section>

        <section class="prose-block" aria-labelledby="sec-breakdown">
          <h2 id="sec-breakdown">${escapeHtml(item.sections.breakdown.heading || ui.breakdownFallbackHeading)}</h2>
          ${renderMarkdown(item.sections.breakdown.content)}
        </section>

        ${widgetHtml}

        <section class="prose-block prose-block--humanistic" aria-labelledby="sec-humanistic">
          <span class="humanistic-label">${escapeHtml(ui.humanisticLabel)}</span>
          <h2 id="sec-humanistic">${escapeHtml(item.sections.humanistic.heading || ui.humanisticFallbackHeading)}</h2>
          ${renderMarkdown(item.sections.humanistic.content)}
        </section>

        <aside class="transparency-box" aria-labelledby="sec-transparency">
          <h2 id="sec-transparency">
            <svg class="icon" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/></svg>
            ${escapeHtml(ui.transparencyHeading)}
          </h2>
          <div class="transparency-badges">
            <span class="t-badge">${escapeHtml(ui.transparencyBadge1)}</span>
            <span class="t-badge">${escapeHtml(ui.transparencyBadge2)}</span>
          </div>
          <div class="transparency-citation">
            ${renderMarkdown(citationOnlyMd)}
          </div>
          <p class="source-direct-cta">
            <a class="btn-outline" href="${escapeHtml(fm.source_url)}" target="_blank" rel="noopener noreferrer">
              ${escapeHtml(ui.sourceCtaPrefix)} ${escapeHtml(item.matchedSource.name)}
              <span class="visually-hidden">${escapeHtml(ui.opensNewTab)}</span>
            </a>
          </p>
        </aside>

        <ul class="tag-list" role="list" aria-label="${escapeHtml(ui.tagsAria)}">
          ${tagsHtml}
        </ul>
      </div>
    </article>

    ${
      related.length
        ? `<section class="related-section" aria-labelledby="related-heading">
      <div class="container">
        <h2 id="related-heading">${escapeHtml(ui.relatedHeading)}</h2>
        <div class="related-grid">${relatedHtml}</div>
      </div>
    </section>`
        : ""
    }
  </main>

  <div id="live-announcer" class="visually-hidden" aria-live="polite" aria-atomic="true"></div>

  ${renderFooter(config, lang, siteHomeHref, articlesIndexHref, feedHref, depthFromRoot)}
</body>
</html>`;
}

function renderIndexPage(sortedItems, config, lang, assetVersions = {}) {
  const ui = UI_STRINGS[lang];
  const meta = LANG_META[lang];
  const canonicalUrl = getCanonicalIndexUrl(config.site.baseUrl, config.site.sectionPath, lang);
  const lead = sortedItems[0];
  const rest = sortedItems.slice(1);

  const siteRootPrefix = lang === "es" ? "../" : "../../";
  const depthFromRoot = lang === "es" ? 1 : 2;
  const articulosAssetPrefix = lang === "es" ? "./" : "../";
  const siteHomeHref = lang === "es" ? "../" : `../../${lang}/`;
  const articlesIndexHref = "./";
  const feedHref = "./feed.xml";

  const langSwitchUrls =
    lang === "es"
      ? { es: "./", en: "./en/", it: "./it/", fr: "./fr/" }
      : {
          es: "../",
          en: lang === "en" ? "./" : "../en/",
          it: lang === "it" ? "./" : "../it/",
          fr: lang === "fr" ? "./" : "../fr/"
        };

  const urlByLang = Object.fromEntries(
    SUPPORTED_LANGS.map((l) => [l, getCanonicalIndexUrl(config.site.baseUrl, config.site.sectionPath, l)])
  );

  const categoryButtons = [
    `<button type="button" class="filter-chip is-active" data-filter-category="all" aria-pressed="true">${escapeHtml(ui.filterAll)} (${sortedItems.length})</button>`,
    ...config.editorialRules.categories.map((c) => {
      const count = sortedItems.filter((x) => x.frontmatter.category === c.id).length;
      if (count === 0) return "";
      const label = getCategoryLabel(c.id, lang, config);
      return `<button type="button" class="filter-chip" data-filter-category="${escapeHtml(c.id)}" aria-pressed="false">${escapeHtml(label)} (${count})</button>`;
    })
  ]
    .filter(Boolean)
    .join("\n");

  const renderCard = (item, isLead = false) => {
    const fm = item.frontmatter;
    const cat = getCategoryMeta(fm.category, lang, config);
    const searchBlob = `${fm.title} ${fm.summary} ${(fm.tags || []).join(" ")} ${item.matchedSource.name} ${cat.label}`.toLowerCase();

    return `<article
      class="news-card${isLead ? " news-card--lead" : ""}"
      data-category="${escapeHtml(fm.category)}"
      data-search="${escapeHtml(searchBlob)}"
    >
      <a class="news-card-media" href="./${escapeHtml(fm.slug)}/">
        <img
          src="${articulosAssetPrefix}${escapeHtml(withImageVersion(fm.image, item.imageVersion))}"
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
          ${item.widgetData?.type === "chartjs" ? `<span class="widget-pill">${escapeHtml(ui.widgetPill)}</span>` : ""}
        </div>
        <h3><a href="./${escapeHtml(fm.slug)}/">${escapeHtml(fm.title)}</a></h3>
        <p>${escapeHtml(fm.summary)}</p>
        <div class="news-card-foot">
          <span>${escapeHtml(formatDateForLang(fm.date, lang))} · ${escapeHtml(fm.read_time)}</span>
          <span class="card-cta" aria-hidden="true">${escapeHtml(ui.readMore)}</span>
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

  const initialStatus =
    sortedItems.length === 1
      ? ui.statusSingle
      : ui.statusPlural.replace("{n}", String(sortedItems.length));

  return `<!DOCTYPE html>
<html lang="${meta.htmlLang}">
<head>
  ${renderAutoDetectScript(lang, { en: "./en/", it: "./it/", fr: "./fr/" })}
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(ui.metaIndexTitle)}</title>
  <meta name="description" content="${escapeHtml(ui.metaIndexDesc)}">
  <link rel="canonical" href="${escapeHtml(canonicalUrl)}">
  ${renderHreflangLinks(urlByLang)}
  <meta name="author" content="${escapeHtml(config.site.author.name)}">
  <meta name="theme-color" content="#005388">
  <meta name="google-adsense-account" content="ca-pub-2853501498139214">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-2853501498139214" crossorigin="anonymous"></script>
  <link rel="icon" type="image/svg+xml" href="${siteRootPrefix}favicon.svg">
  <link rel="icon" type="image/png" href="${siteRootPrefix}LogoProfeVale.png">
  <link rel="alternate" type="application/rss+xml" title="${escapeHtml(ui.rssTitle)}" href="${feedHref}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="${meta.ogLocale}">
  <meta property="og:site_name" content="ProfeVale.IA">
  <meta property="og:title" content="${escapeHtml(ui.metaIndexTitle)}">
  <meta property="og:description" content="${escapeHtml(ui.metaIndexOgDesc)}">
  <meta property="og:url" content="${escapeHtml(canonicalUrl)}">
  <meta property="og:image" content="${escapeHtml(config.site.baseUrl)}/og-profevale.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Caveat:wght@700&family=Montserrat:wght@500;600;700;800&family=Playfair+Display:ital,wght@0,600;1,500&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${articulosAssetPrefix}${withImageVersion("assets/redaccion.css", assetVersions.css)}">
  <script type="module" src="${articulosAssetPrefix}${withImageVersion("assets/redaccion.js", assetVersions.js)}"></script>
</head>
<body class="page-index">
  <a href="#contenido-principal" class="skip-link visually-hidden">${escapeHtml(ui.skipToContent)}</a>

  ${renderHeader({
    lang,
    siteHomeHref,
    articlesIndexHref,
    feedHref,
    currentPage: "index",
    langSwitchUrls,
    depthFromRoot
  })}

  <main>
    <section class="newsroom-hero">
      <div class="container">
        <div class="hero-kicker-row">
          <span class="kicker">${escapeHtml(ui.heroKicker)}</span>
          <button
            type="button"
            class="tool-btn"
            data-font-scale="toggle"
            data-msg-on="${escapeHtml(ui.fontScaleOn)}"
            data-msg-off="${escapeHtml(ui.fontScaleOff)}"
            aria-pressed="false"
          >
            <span aria-hidden="true">A+</span> ${escapeHtml(ui.fontScaleLabel)}
          </button>
        </div>
        <h1 id="contenido-principal" tabindex="-1">
          ${escapeHtml(ui.heroTitlePrefix)}<span class="accent-hand">${escapeHtml(ui.heroTitleHand)}</span>
        </h1>
        <p class="hero-lead">
          ${escapeHtml(ui.heroLead)}
        </p>

        <search class="filter-bar">
          <div class="search-field">
            <label for="notas-search">${escapeHtml(ui.searchLabel)}</label>
            <input id="notas-search" type="search" placeholder="${escapeHtml(ui.searchPlaceholder)}" autocomplete="off">
          </div>
          <div class="filter-chips" role="group" aria-label="${escapeHtml(ui.filterGroupAria)}">
            ${categoryButtons}
          </div>
        </search>
        <p
          id="filter-status"
          class="filter-status"
          aria-live="polite"
          data-status-single="${escapeHtml(ui.statusSingle)}"
          data-status-plural="${escapeHtml(ui.statusPlural)}"
        >
          ${escapeHtml(initialStatus)}
        </p>
      </div>
    </section>

    <section class="newsroom-feed" aria-labelledby="feed-heading">
      <div class="container">
        <h2 id="feed-heading" class="visually-hidden">${escapeHtml(ui.feedHeading)}</h2>
        <div class="news-grid" id="news-grid">
          ${renderCard(lead, true)}
          ${rest.map((item) => renderCard(item, false)).join("\n")}
        </div>
        <p id="empty-state" class="empty-state" hidden>
          ${escapeHtml(ui.emptyState)}
        </p>
      </div>
    </section>

    <section id="fuentes-verificadas" class="charter-section" aria-labelledby="charter-heading">
      <div class="container charter-layout">
        <div class="charter-intro">
          <span class="kicker">${escapeHtml(ui.charterKicker)}</span>
          <h2 id="charter-heading">${escapeHtml(ui.charterHeading)}</h2>
          <p>
            ${escapeHtml(ui.charterP1)}
          </p>
          <p class="charter-note">
            <strong>${escapeHtml(ui.charterNoteStrong)}</strong> ${escapeHtml(ui.charterNoteBody)}
          </p>
        </div>

        <ul class="whitelist-grid" role="list" aria-label="${escapeHtml(ui.whitelistAria)}">
          ${whitelistItemsHtml}
        </ul>
      </div>
    </section>
  </main>

  <div id="live-announcer" class="visually-hidden" aria-live="polite" aria-atomic="true"></div>

  ${renderFooter(config, lang, siteHomeHref, articlesIndexHref, feedHref, depthFromRoot)}
</body>
</html>`;
}

function renderRssFeed(sortedItems, config, lang) {
  const ui = UI_STRINGS[lang];
  const meta = LANG_META[lang];
  const baseIndex = getCanonicalIndexUrl(config.site.baseUrl, config.site.sectionPath, lang);
  const xslHref = lang === "es" ? "feed.xsl" : "../feed.xsl";

  const itemsXml = sortedItems
    .map((item) => {
      const fm = item.frontmatter;
      const url = getCanonicalArticleUrl(config.site.baseUrl, config.site.sectionPath, lang, fm.slug);
      return `    <item>
      <title>${escapeHtml(fm.title)}</title>
      <link>${escapeHtml(url)}</link>
      <guid isPermaLink="true">${escapeHtml(url)}</guid>
      <pubDate>${new Date(`${fm.date}T12:00:00Z`).toUTCString()}</pubDate>
      <description>${escapeHtml(fm.summary)} — ${escapeHtml(ui.rssSourcePrefix)} ${escapeHtml(item.matchedSource.name)} (${escapeHtml(fm.source_doi)}).</description>
      <category>${escapeHtml(fm.category)}</category>
    </item>`;
    })
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<?xml-stylesheet type="text/xsl" href="${xslHref}"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeHtml(ui.rssTitle)}</title>
    <link>${escapeHtml(baseIndex)}</link>
    <atom:link href="${escapeHtml(baseIndex)}feed.xml" rel="self" type="application/rss+xml"/>
    <description>${escapeHtml(ui.rssDesc)}</description>
    <language>${meta.rssLang}</language>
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

  const homeAlts = {
    es: `${base}/`,
    en: `${base}/en/`,
    it: `${base}/it/`,
    fr: `${base}/fr/`
  };

  const indexAlts = Object.fromEntries(
    SUPPORTED_LANGS.map((l) => [l, getCanonicalIndexUrl(base, config.site.sectionPath, l)])
  );

  const renderAlts = (altMap) =>
    [
      ...SUPPORTED_LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${escapeHtml(altMap[l])}"/>`),
      `<xhtml:link rel="alternate" hreflang="x-default" href="${escapeHtml(altMap.es)}"/>`
    ].join("");

  const urls = [
    // Portadas en 4 idiomas
    ...SUPPORTED_LANGS.map((l) => ({
      loc: homeAlts[l],
      lastmod: today,
      changefreq: "weekly",
      priority: l === "es" ? "1.0" : "0.95",
      alts: homeAlts
    })),
    { loc: `${base}/cooperacion`, lastmod: "2026-11-28", changefreq: "monthly", priority: "0.9" },
    // Índices de Artículos IA en 4 idiomas
    ...SUPPORTED_LANGS.map((l) => ({
      loc: indexAlts[l],
      lastmod: today,
      changefreq: "daily",
      priority: l === "es" ? "0.95" : "0.9",
      alts: indexAlts
    })),
    // Artículos individuales en 4 idiomas
    ...sortedItems.flatMap((item) => {
      const slug = item.frontmatter.slug;
      const alts = Object.fromEntries(
        SUPPORTED_LANGS.map((l) => [l, getCanonicalArticleUrl(base, config.site.sectionPath, l, slug)])
      );
      return SUPPORTED_LANGS.map((l) => ({
        loc: alts[l],
        lastmod: item.frontmatter.date,
        changefreq: "monthly",
        priority: l === "es" ? "0.85" : "0.8",
        alts
      }));
    }),
    // Páginas institucionales y legales en 4 idiomas
    ...LEGAL_SLUGS.flatMap((slug) => {
      const alts = Object.fromEntries(SUPPORTED_LANGS.map((l) => [l, getLegalUrl(l, slug)]));
      return SUPPORTED_LANGS.map((l) => ({
        loc: alts[l],
        lastmod: today,
        changefreq: "monthly",
        priority: l === "es" ? "0.7" : "0.65",
        alts
      }));
    }),
    // Apps de micro:bit
    ...["AppMicrobitRF", "AppMicrobitFlechas", "AppMicrobitImageTrainer", "AppMicrobitTeachable"].map((app) => ({
      loc: `${base}/${app}/`,
      changefreq: "yearly",
      priority: "0.5"
    }))
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls
  .map(
    (u) =>
      `  <url><loc>${escapeHtml(u.loc)}</loc>${u.alts ? renderAlts(u.alts) : ""}${u.lastmod ? `<lastmod>${escapeHtml(u.lastmod)}</lastmod>` : ""}<changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`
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

  const assetVersions = {
    css: await computeAssetVersion("assets/redaccion.css"),
    js: await computeAssetVersion("assets/redaccion.js")
  };

  // 0. Compilar páginas institucionales y legales en 4 idiomas (ES, EN, IT, FR)
  await buildLegalPages(assetVersions);

  const active = results.filter((item) => {
    const st = String(item.frontmatter.status || "published").toLowerCase();
    return st === "published" || st === "publicado";
  });

  const sortedEs = [...active].sort((a, b) =>
    String(b.frontmatter.date).localeCompare(String(a.frontmatter.date))
  );

  for (const item of sortedEs) {
    item.imageVersion = await computeImageVersion(item.frontmatter.image);
  }

  await fs.mkdir(OUT_DIR, { recursive: true });

  const translationStats = { en: 0, it: 0, fr: 0 };
  const latestArticlesByLang = {};

  for (const lang of SUPPORTED_LANGS) {
    const langOutDir = lang === "es" ? OUT_DIR : path.join(OUT_DIR, lang);
    await fs.mkdir(langOutDir, { recursive: true });

    const localizedSorted = [];
    for (const item of sortedEs) {
      const tr = await loadTranslation(lang, item.frontmatter.slug);
      if (lang !== "es" && tr) translationStats[lang]++;
      localizedSorted.push(localizeItem(item, lang, tr));
    }

    latestArticlesByLang[lang] = localizedSorted.slice(0, 6).map((item) => ({
      title: item.frontmatter.title,
      slug: item.frontmatter.slug,
      date: item.frontmatter.date,
      category: item.frontmatter.category,
      summary: item.frontmatter.summary,
      image: withImageVersion(item.frontmatter.image, item.imageVersion),
      image_alt: item.frontmatter.image_alt
    }));

    // 1. Páginas individuales
    for (const item of localizedSorted) {
      const slugDir = path.join(langOutDir, item.frontmatter.slug);
      await fs.mkdir(slugDir, { recursive: true });
      const html = renderArticlePage(item, localizedSorted, config, lang, assetVersions);
      await fs.writeFile(path.join(slugDir, "index.html"), html, "utf8");
    }

    // 2. Portada de Artículos IA del idioma
    await fs.writeFile(path.join(langOutDir, "index.html"), renderIndexPage(localizedSorted, config, lang, assetVersions), "utf8");

    // 3. RSS feed del idioma
    await fs.writeFile(path.join(langOutDir, "feed.xml"), renderRssFeed(localizedSorted, config, lang), "utf8");

    // 4. Manifiesto JSON del idioma
    const manifest = {
      generated_at: new Date().toISOString(),
      language: LANG_META[lang].htmlLang,
      site: getCanonicalIndexUrl(config.site.baseUrl, config.site.sectionPath, lang),
      count: localizedSorted.length,
      articles: localizedSorted.map((item) => ({
        title: item.frontmatter.title,
        slug: item.frontmatter.slug,
        url: getCanonicalArticleUrl(config.site.baseUrl, config.site.sectionPath, lang, item.frontmatter.slug),
        date: item.frontmatter.date,
        category: item.frontmatter.category,
        tags: item.frontmatter.tags,
        read_time: item.frontmatter.read_time,
        summary: item.frontmatter.summary,
        source_org: item.matchedSource.name,
        source_url: item.frontmatter.source_url,
        source_doi: item.frontmatter.source_doi,
        image: `${config.site.baseUrl}${config.site.sectionPath}/${withImageVersion(item.frontmatter.image, item.imageVersion)}`,
        has_widget: Boolean(item.widgetData),
        widget_type: item.widgetData?.type || null,
        has_interactive_chart: item.widgetData?.type === "chartjs",
        nano_banana_style: item.frontmatter.nano_banana_style
      }))
    };
    await fs.writeFile(path.join(langOutDir, "articles.json"), JSON.stringify(manifest, null, 2), "utf8");
  }

  // 5. Compilar portada principal en 4 idiomas con los últimos 6 artículos publicados
  await buildHomePages(latestArticlesByLang);

  // 6. Actualizar sitemap.xml multiidioma
  await updateSitemap(sortedEs, config);

  console.log(
    `Compilación exitosa: portada + ${sortedEs.length} nota(s) generadas en 4 idiomas (EN: ${translationStats.en}/${sortedEs.length}, IT: ${translationStats.it}/${sortedEs.length}, FR: ${translationStats.fr}/${sortedEs.length}).`
  );
}

main().catch((err) => {
  console.error("Error durante la compilación:", err);
  process.exit(1);
});
