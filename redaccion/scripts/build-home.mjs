#!/usr/bin/env node
// redaccion/scripts/build-home.mjs
// Compila las 4 versiones estáticas de la página principal de profevale.com.ar:
//   /index.html (es), /en/index.html (en), /it/index.html (it), /fr/index.html (fr)
// desde una sola plantilla (redaccion/home/template.html) y los archivos redaccion/home/i18n/<lang>.json.

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { escapeHtml } from "../lib/markdown.mjs";
import { formatDateForLang, UI_STRINGS } from "../lib/i18n.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const REDACCION_ROOT = path.resolve(__dirname, "..");
const SITE_ROOT = path.resolve(REDACCION_ROOT, "..");
const HOME_DIR = path.join(REDACCION_ROOT, "home");
const BASE_URL = "https://profevale.com.ar";
// WhatsApp Business de Vale (solo dígitos, con código de país, sin +)
const WHATSAPP_NUMBER = "WHATSAPP_PENDIENTE";

export const HOME_LANGS = ["es", "en", "it", "fr"];

const LANG_META = {
  es: { code: "es", label: "ES", name: "Español", path: "/" },
  en: { code: "en", label: "EN", name: "English", path: "/en/" },
  it: { code: "it", label: "IT", name: "Italiano", path: "/it/" },
  fr: { code: "fr", label: "FR", name: "Français", path: "/fr/" }
};

function getByPath(obj, dotPath) {
  return dotPath.split(".").reduce((acc, k) => (acc && acc[k] !== undefined ? acc[k] : undefined), obj);
}

function buildHreflangTags() {
  return [
    ...HOME_LANGS.map((l) => `<link rel="alternate" hreflang="${l}" href="${BASE_URL}${LANG_META[l].path}">`),
    `<link rel="alternate" hreflang="x-default" href="${BASE_URL}/">`
  ].join("\n");
}

function buildLangSwitcher(currentLang) {
  const prefix = currentLang === "es" ? "./" : "../";
  const hrefFor = (l) => (l === "es" ? prefix : `${prefix}${l}/`);
  const links = HOME_LANGS.map((l) => {
    const isCurrent = l === currentLang;
    return `<a href="${hrefFor(l)}" lang="${l}" hreflang="${l}" data-set-lang="${l}" title="${LANG_META[l].name}"${isCurrent ? ' aria-current="page"' : ""}>${LANG_META[l].label}</a>`;
  }).join(" ");
  return `<nav class="lang-switch" aria-label="{{nav.langAria}}">${links}</nav>`;
}

function buildAutoDetectScript(currentLang) {
  if (currentLang !== "es") return "";
  // Solo aplica redirección si la persona eligió explícitamente otro idioma en el selector manual (pv_lang).
  // Nunca redirige automáticamente por idioma del navegador ni a rastreadores (Googlebot, Mediapartners-Google, AdsBot, etc.).
  return `<script>(function(){try{if(/mediapartners-google|adsbot|googleother|google-inspectiontool|apis-google|storebot-google|bot|crawl|spider|slurp|bingpreview|googlebot|duckduckbot|yandex|baiduspider|facebookexternalhit|twitterbot|whatsapp|linkedinbot/i.test(navigator.userAgent))return;var s={es:1,en:1,it:1,fr:1};var p=localStorage.getItem('pv_lang');if(!p||!s[p]||p==='es')return;var m={en:'./en/',it:'./it/',fr:'./fr/'};if(m[p])location.replace(m[p]+location.hash);}catch(e){}})();</script>`;
}

async function loadLatestArticlesFallback(lang) {
  const jsonPath =
    lang === "es"
      ? path.join(SITE_ROOT, "articulos", "articles.json")
      : path.join(SITE_ROOT, "articulos", lang, "articles.json");
  try {
    const manifest = JSON.parse(await fs.readFile(jsonPath, "utf8"));
    return Array.isArray(manifest.articles) ? manifest.articles.slice(0, 6) : [];
  } catch {
    return [];
  }
}

function renderLatestArticlesSection(lang, data, articles) {
  if (!articles || articles.length === 0) return "";
  const categories = UI_STRINGS[lang]?.categories || {};
  const artBaseHref = lang === "es" ? "./articulos/" : `../articulos/${lang}/`;
  const imgPrefix = lang === "es" ? "./articulos/" : "../articulos/";

  const cardsHtml = articles
    .slice(0, 6)
    .map((a) => {
      const href = `${artBaseHref}${encodeURIComponent(a.slug)}/`;
      const imgRel = String(a.image || "").replace(/^https?:\/\/[^/]+\/articulos\//, "");
      const imgSrc = `${imgPrefix}${imgRel}`;
      const catLabel = categories[a.category] || a.category || "";
      const dateStr = formatDateForLang(a.date, lang);
      return `<a class="home-art" href="${escapeHtml(href)}">
        <div class="home-art-media">
          <img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(a.image_alt || a.title)}" width="1376" height="768" loading="lazy" decoding="async">
        </div>
        <div class="home-art-body">
          <div class="home-art-meta">
            <span class="home-art-cat">${escapeHtml(catLabel)}</span>
            <time datetime="${escapeHtml(a.date)}">${escapeHtml(dateStr)}</time>
          </div>
          <h4>${escapeHtml(a.title)}</h4>
          <p>${escapeHtml(a.summary)}</p>
          <span class="home-art-cta">${escapeHtml(data.noticias.readMore)}</span>
        </div>
      </a>`;
    })
    .join("\n      ");

  return `<div class="home-articles">
      <div class="home-articles-head">
        <h3>${escapeHtml(data.noticias.latestHeading)}</h3>
        <a href="${escapeHtml(data.articlesPath)}">${escapeHtml(data.noticias.viewAll)} →</a>
      </div>
      <div class="home-articles-grid">
      ${cardsHtml}
      </div>
    </div>`;
}

function buildMainJsonLd(data, canonicalUrl) {
  const doc = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${BASE_URL}/#web`,
        url: canonicalUrl,
        name: "ProfeVale.IA",
        inLanguage: data.schemaLang,
        publisher: { "@id": `${BASE_URL}/#org` }
      },
      {
        "@type": ["Organization", "EducationalOrganization"],
        "@id": `${BASE_URL}/#org`,
        name: "ProfeVale.IA",
        url: canonicalUrl,
        logo: `${BASE_URL}/LogoProfeVale.png`,
        email: "profevalebod@gmail.com",
        slogan: data.schema.slogan,
        founder: { "@id": `${BASE_URL}/#vale` },
        areaServed: data.schema.areaServed,
        knowsLanguage: ["es", "en", "it", "fr"],
        sameAs: [
          "https://www.instagram.com/profevale.ia/",
          "https://www.youtube.com/channel/UC18zBuJiGGoRhRqn-49vBqg"
        ],
        makesOffer: data.schema.offers.map((o) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: o.name,
            description: o.description
          }
        }))
      },
      {
        "@type": "Person",
        "@id": `${BASE_URL}/#vale`,
        name: "Valeria Alejandra Bodnar",
        alternateName: ["Vale Bodnar", "Profe Vale", "ProfeVale.IA"],
        url: `${BASE_URL}/`,
        jobTitle: data.schema.jobTitle,
        homeLocation: { "@type": "Place", name: "Esquel, Chubut, Argentina" },
        worksFor: { "@id": `${BASE_URL}/#org` },
        knowsAbout: data.schema.knowsAbout,
        sameAs: [
          "https://www.instagram.com/profevale.ia/",
          "https://www.instagram.com/vale.bodnar/"
        ]
      },
      {
        "@type": "ItemList",
        name: data.schema.coursesListName,
        itemListElement: data.schema.courses.map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Course",
            name: c.name,
            description: c.description,
            inLanguage: data.courseLang,
            provider: { "@id": `${BASE_URL}/#org` },
            hasCourseInstance: { "@type": "CourseInstance", courseMode: "online" }
          }
        }))
      }
    ]
  };
  return JSON.stringify(doc).replace(/</g, "\\u003c");
}

function buildFaqJsonLd(data, canonicalUrl) {
  const doc = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${canonicalUrl}#faq`,
    inLanguage: data.schemaLang,
    mainEntity: data.faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a
      }
    }))
  };
  return JSON.stringify(doc).replace(/</g, "\\u003c");
}

export async function buildHomePages(latestArticlesByLang = null) {
  const template = await fs.readFile(path.join(HOME_DIR, "template.html"), "utf8");
  const built = [];

  for (const lang of HOME_LANGS) {
    const raw = await fs.readFile(path.join(HOME_DIR, "i18n", `${lang}.json`), "utf8");
    const data = JSON.parse(raw);
    const canonicalUrl = `${BASE_URL}${data.canonicalPath}`;
    const latestArticles =
      latestArticlesByLang && Array.isArray(latestArticlesByLang[lang])
        ? latestArticlesByLang[lang]
        : await loadLatestArticlesFallback(lang);
    const latestArticlesHtml = renderLatestArticlesSection(lang, data, latestArticles);
    const legalPrefix = "./";

    const talleresChipsHtml = data.talleres.chips
      .map(
        (c) =>
          `<div class="chip reveal-st"><i style="background:${c.color}"></i><b>${escapeHtml(c.title)}</b><p>${escapeHtml(c.text)}</p></div>`
      )
      .join("\n      ");

    const proximoLearnHtml = data.proximo.learn.map((x) => `<li>${escapeHtml(x)}</li>`).join("");

    const sobreMiFactsHtml = data.sobreMi.facts.map((f) => `<span>${escapeHtml(f)}</span>`).join("");

    const preinscripcionAreasHtml = data.preinscripcion.areas
      .map((a) => `<li><b>${escapeHtml(a.title)}</b><span>${escapeHtml(a.desc)}</span></li>`)
      .join("\n        ");

    const faqItemsHtml = data.faq.items
      .map(
        (item) => `<div style="background:var(--papel);padding:24px;border-radius:16px">
          <h3 style="color:var(--azul);font-size:18px;font-weight:800;margin-bottom:8px">${escapeHtml(item.q)}</h3>
          <p style="color:var(--suave);font-size:15px;line-height:1.6">${escapeHtml(item.a)}</p>
        </div>`
      )
      .join("\n        ");

    const uiPayload = {
      watchVideoAriaPrefix: data.ui.watchVideoAriaPrefix,
      styleEmailPrefix: data.videosIa.styleEmailPrefix,
      openMenu: data.nav.openMenu,
      closeMenu: data.nav.closeMenu
    };

    const computed = {
      canonicalUrl,
      hreflangTags: buildHreflangTags(),
      autoDetectScript: buildAutoDetectScript(lang),
      langSwitcherHtml: buildLangSwitcher(lang).replace("{{nav.langAria}}", escapeHtml(data.nav.langAria)),
      mainJsonLd: buildMainJsonLd(data, canonicalUrl),
      faqJsonLd: buildFaqJsonLd(data, canonicalUrl),
      talleresChipsHtml,
      proximoLearnHtml,
      proximoWhatsappUrl: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(data.proximo.waText)}`,
      proximoMailSubjectEncoded: encodeURIComponent(data.proximo.mailSubject),
      sobreMiFactsHtml,
      preinscripcionAreasHtml,
      faqItemsHtml,
      latestArticlesHtml,
      legalEditorialHref: `${legalPrefix}editorial/`,
      legalPrivacyHref: `${legalPrefix}privacidad/`,
      legalTermsHref: `${legalPrefix}terminos/`,
      legalContactHref: `${legalPrefix}contacto/`,
      microbitTrainSubjectEncoded: encodeURIComponent(data.microbit.trainSubject),
      contactoCta1SubjectEncoded: encodeURIComponent(data.contacto.cta1Subject),
      contactoCta2SubjectEncoded: encodeURIComponent(data.contacto.cta2Subject),
      rootPrefixJson: JSON.stringify(data.rootPrefix),
      uiJson: JSON.stringify(uiPayload).replace(/</g, "\\u003c"),
      worksJson: JSON.stringify(data.trabajos.works).replace(/</g, "\\u003c"),
      reelsJson: JSON.stringify(data.videosIa.reels).replace(/</g, "\\u003c"),
      kidsJson: JSON.stringify(data.cantaluz.kids).replace(/</g, "\\u003c"),
      stylesJson: JSON.stringify(data.videosIa.styles).replace(/</g, "\\u003c")
    };

    const rawHtmlKeys = new Set([
      "hreflangTags",
      "autoDetectScript",
      "langSwitcherHtml",
      "mainJsonLd",
      "faqJsonLd",
      "talleresChipsHtml",
      "proximoLearnHtml",
      "sobreMiFactsHtml",
      "preinscripcionAreasHtml",
      "faqItemsHtml",
      "latestArticlesHtml",
      "rootPrefixJson",
      "uiJson",
      "worksJson",
      "reelsJson",
      "kidsJson",
      "stylesJson",
      "talleres.titleHtml",
      "trabajos.titleHtml",
      "videosIa.titleHtml",
      "cantaluz.titleHtml",
      "microbit.titleHtml",
      "microbit.moreHtml",
      "noticias.titleHtml",
      "sobreMi.titleHtml",
      "preinscripcion.titleHtml",
      "contacto.titleHtml"
    ]);

    const html = template.replace(/\{\{([a-zA-Z0-9_.]+)\}\}/g, (match, key) => {
      let val = computed[key];
      if (val === undefined) val = getByPath(data, key);
      if (val === undefined) {
        throw new Error(`Placeholder sin definir en home (${lang}): {{${key}}}`);
      }
      return rawHtmlKeys.has(key) ? String(val) : escapeHtml(String(val));
    });

    const outPath = lang === "es" ? path.join(SITE_ROOT, "index.html") : path.join(SITE_ROOT, lang, "index.html");
    await fs.mkdir(path.dirname(outPath), { recursive: true });
    await fs.writeFile(outPath, html, "utf8");
    built.push({ lang, outPath });
  }

  return built;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const built = await buildHomePages();
  console.log(`Home compilada en ${built.length} idiomas:`);
  for (const b of built) {
    console.log(`  ✓ [${b.lang}] ${path.relative(SITE_ROOT, b.outPath)}`);
  }
}
