// redaccion/lib/i18n.mjs
// Diccionario editorial y utilidades multiidioma (ES, EN, IT, FR) para ProfeVale.IA · Artículos IA.

import crypto from "node:crypto";

export const SUPPORTED_LANGS = ["es", "en", "it", "fr"];
export const EXTRA_LANGS = ["en", "it", "fr"];

export const LANG_META = {
  es: { code: "es", label: "ES", name: "Español", htmlLang: "es-AR", ogLocale: "es_AR", rssLang: "es-ar" },
  en: { code: "en", label: "EN", name: "English", htmlLang: "en", ogLocale: "en_US", rssLang: "en-us" },
  it: { code: "it", label: "IT", name: "Italiano", htmlLang: "it", ogLocale: "it_IT", rssLang: "it-it" },
  fr: { code: "fr", label: "FR", name: "Français", htmlLang: "fr", ogLocale: "fr_FR", rssLang: "fr-fr" }
};

export const UI_STRINGS = {
  es: {
    sectionName: "Artículos IA",
    logoSub: "Artículos IA · Ética y Sociedad",
    skipToContent: "Saltar al contenido principal",
    navAria: "Principal",
    menuButton: "Menú",
    navHome: "ProfeVale.IA",
    navArticles: "Artículos IA",
    navSources: "Fuentes verificadas",
    navRss: "RSS",
    langAria: "Cambiar idioma",
    fontScaleLabel: "Letra cómoda",
    fontScaleOn: "Tamaño de letra cómoda activado.",
    fontScaleOff: "Tamaño de letra estándar restaurado.",
    heroKicker: "Artículos IA · ProfeVale.IA",
    heroTitlePrefix: "Mis artículos sobre IA, ",
    heroTitleHand: "con mirada humana",
    heroLead:
      "Artículos respaldados por fuentes verificadas, para comprender la inteligencia artificial sin jerga y fortalecer nuestro pensamiento crítico en el trabajo, la escuela y la vida cotidiana.",
    searchLabel: "Buscar por tema, fuente o palabra clave",
    searchPlaceholder: "Ej.: UNESCO, trabajo, sesgos, escuela...",
    filterGroupAria: "Filtrar notas por eje temático",
    filterAll: "Todas",
    statusSingle: "Mostrando 1 nota verificada.",
    statusPlural: "Mostrando {n} notas verificadas.",
    feedHeading: "Artículos publicados",
    emptyState: "No encontramos notas con ese filtro. Probá borrando la búsqueda o eligiendo “Todas”.",
    widgetPill: "Con gráfico interactivo",
    readMore: "Leer nota →",
    charterKicker: "Compromiso editorial y verificación estricta",
    charterHeading: "Solo publico a partir de fuentes validadas",
    charterP1:
      "Cada artículo parte exclusivamente de investigaciones revisadas por pares o de observatorios independientes reconocidos, e incluye al pie su cita completa y enlace directo al documento original.",
    charterNoteStrong: "Transparencia total:",
    charterNoteBody:
      "Todas las piezas se elaboran con asistencia de Inteligencia Artificial bajo mi curaduría editorial y llevan sus leyendas visibles al pie.",
    whitelistAria: "Lista blanca de fuentes verificadas",
    breadcrumbAria: "Ruta de navegación",
    breadcrumbHome: "Inicio",
    readTimePrefix: "Lectura:",
    bylinePrefix: "Por",
    readerToolsAria: "Herramientas de lectura",
    coverCaption: "Imagen ilustrativa generada con Inteligencia Artificial.",
    hookFallbackHeading: "El dilema cotidiano",
    breakdownFallbackHeading: "Qué encontró la investigación, en palabras simples",
    humanisticLabel: "Mirada humanista y ética",
    humanisticFallbackHeading: "Dignidad, autonomía y comunidad",
    transparencyHeading: "Nota al pie, transparencia y fuente verificada",
    transparencyBadge1: "Nota elaborada con asistencia de Inteligencia Artificial.",
    transparencyBadge2: "Imagen ilustrativa generada con Nano Banana Pro en Antigravity.",
    sourceCtaPrefix: "Leer documento original en",
    opensNewTab: " (se abre en una pestaña nueva)",
    tagsAria: "Etiquetas de la nota",
    relatedHeading: "Seguí leyendo en la Redacción",
    footerBrand: "ProfeVale.IA · Artículos IA",
    footerDesc:
      "Artículos respaldados por fuentes verificadas, para comprender la inteligencia artificial sin jerga y fortalecer nuestro pensamiento crítico. Cada publicación enlaza directamente a investigaciones revisadas por pares u observatorios independientes.",
    footerNavAria: "Enlaces institucionales",
    footerHome: "Inicio ProfeVale.IA",
    footerIndex: "Portada de Artículos IA",
    footerCharter: "Carta de Fuentes Verificadas",
    footerRss: "Suscribirse por RSS",
    footerContact: "Contacto editorial",
    footerEditorial: "Sobre ProfeVale.IA y Política Editorial",
    footerPrivacy: "Política de Privacidad",
    footerTerms: "Términos y Aviso Legal",
    footerContactPage: "Contacto",
    footerTagline: "Esquel / Montevideo · Inteligencia artificial con mirada humana.",
    metaIndexTitle: "Artículos IA | ProfeVale.IA",
    metaIndexDesc:
      "Artículos respaldados por fuentes verificadas, para comprender la inteligencia artificial sin jerga y fortalecer nuestro pensamiento crítico. Por Profe Vale.",
    metaIndexOgDesc:
      "Artículos respaldados por fuentes verificadas, para comprender la inteligencia artificial sin jerga y fortalecer nuestro pensamiento crítico.",
    metaArticleSuffix: "Artículos IA · ProfeVale.IA",
    rssTitle: "ProfeVale.IA · Artículos IA",
    rssDesc:
      "Divulgación crítica y pedagógica sobre ética en Inteligencia Artificial, derechos digitales y sociedad por Profe Vale.",
    rssSourcePrefix: "Fuente verificada:",
    categories: {
      "sesgos-y-derechos": "Sesgos y Derechos Digitales",
      "trabajo-y-dignidad": "Trabajo y Dignidad Humana",
      "infancias-y-educacion": "Infancias y Educación",
      "vigilancia-y-privacidad": "Vigilancia y Privacidad",
      "filosofia-y-sociedad": "Humanismo y Sociedad"
    },
    widget: {
      chartKicker: "Visualización interactiva de datos verificados",
      sourceLabel: "Fuente:",
      accessibleTableSummary: "Ver los mismos datos en tabla accesible",
      defaultHeaders: ["Indicador", "Valor"],
      matrixKicker: "Guía práctica interactiva",
      matrixControlsFallback: "Seleccioná un escenario",
      matrixDo: "Qué conviene priorizar",
      matrixAvoid: "Qué conviene evitar",
      matrixMetaphor: "En palabras simples:",
      basedOnLabel: "Basado en:",
      barsKicker: "Comparativa visual verificada"
    }
  },
  en: {
    sectionName: "AI Articles",
    logoSub: "AI Articles · Ethics & Society",
    skipToContent: "Skip to main content",
    navAria: "Primary navigation",
    menuButton: "Menu",
    navHome: "ProfeVale.IA",
    navArticles: "AI Articles",
    navSources: "Verified sources",
    navRss: "RSS",
    langAria: "Switch language",
    fontScaleLabel: "Larger text",
    fontScaleOn: "Larger comfortable text enabled.",
    fontScaleOff: "Standard text size restored.",
    heroKicker: "AI Articles · ProfeVale.IA",
    heroTitlePrefix: "My articles on AI, ",
    heroTitleHand: "with a human perspective",
    heroLead:
      "Articles backed by verified sources to understand artificial intelligence without jargon and strengthen critical thinking at work, in school, and in everyday life.",
    searchLabel: "Search by topic, source, or keyword",
    searchPlaceholder: "e.g., UNESCO, work, bias, school...",
    filterGroupAria: "Filter articles by topic",
    filterAll: "All",
    statusSingle: "Showing 1 verified article.",
    statusPlural: "Showing {n} verified articles.",
    feedHeading: "Published articles",
    emptyState: "No articles match that filter. Try clearing your search or selecting “All”.",
    widgetPill: "Interactive chart",
    readMore: "Read article →",
    charterKicker: "Editorial commitment & strict verification",
    charterHeading: "I only publish from validated sources",
    charterP1:
      "Every article starts exclusively from peer-reviewed research or recognized independent watchdogs, and includes its full citation and a direct link to the original document at the bottom.",
    charterNoteStrong: "Full transparency:",
    charterNoteBody:
      "All pieces are drafted with Artificial Intelligence assistance under my editorial curation and include visible disclosures at the bottom.",
    whitelistAria: "Whitelist of verified sources",
    breadcrumbAria: "Breadcrumb",
    breadcrumbHome: "Home",
    readTimePrefix: "Read time:",
    bylinePrefix: "By",
    readerToolsAria: "Reading tools",
    coverCaption: "Illustrative image generated with Artificial Intelligence.",
    hookFallbackHeading: "The everyday dilemma",
    breakdownFallbackHeading: "What the evidence shows, in plain language",
    humanisticLabel: "Humanistic & ethical perspective",
    humanisticFallbackHeading: "Dignity, autonomy, and community",
    transparencyHeading: "Footnote, transparency, and verified source",
    transparencyBadge1: "Article prepared with Artificial Intelligence assistance.",
    transparencyBadge2: "Illustrative image generated with Nano Banana Pro in Antigravity.",
    sourceCtaPrefix: "Read original document at",
    opensNewTab: " (opens in a new tab)",
    tagsAria: "Article tags",
    relatedHeading: "Keep reading in the Newsroom",
    footerBrand: "ProfeVale.IA · AI Articles",
    footerDesc:
      "Articles backed by verified sources to understand artificial intelligence without jargon and strengthen critical thinking. Every piece links directly to peer-reviewed research or independent watchdogs.",
    footerNavAria: "Site links",
    footerHome: "ProfeVale.IA Home",
    footerIndex: "AI Articles Index",
    footerCharter: "Verified Sources Charter",
    footerRss: "Subscribe via RSS",
    footerContact: "Editorial contact",
    footerEditorial: "About ProfeVale.IA & Editorial Policy",
    footerPrivacy: "Privacy Policy",
    footerTerms: "Terms & Legal Notice",
    footerContactPage: "Contact",
    footerTagline: "Esquel / Montevideo · Artificial intelligence with a human perspective.",
    metaIndexTitle: "AI Articles | ProfeVale.IA",
    metaIndexDesc:
      "Articles backed by verified sources to understand artificial intelligence without jargon and strengthen critical thinking. By Profe Vale.",
    metaIndexOgDesc:
      "Articles backed by verified sources to understand artificial intelligence without jargon and strengthen critical thinking.",
    metaArticleSuffix: "AI Articles · ProfeVale.IA",
    rssTitle: "ProfeVale.IA · AI Articles (English)",
    rssDesc:
      "Critical and accessible writing on AI ethics, digital rights, and society by Profe Vale.",
    rssSourcePrefix: "Verified source:",
    categories: {
      "sesgos-y-derechos": "Bias & Digital Rights",
      "trabajo-y-dignidad": "Work & Human Dignity",
      "infancias-y-educacion": "Childhood & Education",
      "vigilancia-y-privacidad": "Surveillance & Privacy",
      "filosofia-y-sociedad": "Humanism & Society"
    },
    widget: {
      chartKicker: "Interactive visualization of verified data",
      sourceLabel: "Source:",
      accessibleTableSummary: "View the same data in an accessible table",
      defaultHeaders: ["Indicator", "Value"],
      matrixKicker: "Interactive practical guide",
      matrixControlsFallback: "Select a scenario",
      matrixDo: "What to prioritize",
      matrixAvoid: "What to avoid",
      matrixMetaphor: "In plain words:",
      basedOnLabel: "Based on:",
      barsKicker: "Verified visual comparison"
    }
  },
  it: {
    sectionName: "Articoli IA",
    logoSub: "Articoli IA · Etica e Società",
    skipToContent: "Vai al contenuto principale",
    navAria: "Navigazione principale",
    menuButton: "Menu",
    navHome: "ProfeVale.IA",
    navArticles: "Articoli IA",
    navSources: "Fonti verificate",
    navRss: "RSS",
    langAria: "Cambia lingua",
    fontScaleLabel: "Testo grande",
    fontScaleOn: "Testo ingrandito attivato.",
    fontScaleOff: "Dimensione standard del testo ripristinata.",
    heroKicker: "Articoli IA · ProfeVale.IA",
    heroTitlePrefix: "I miei articoli sull'IA, ",
    heroTitleHand: "con sguardo umano",
    heroLead:
      "Articoli basati su fonti verificate, per comprendere l'intelligenza artificiale senza gergo tecnico e rafforzare il nostro pensiero critico nel lavoro, a scuola e nella vita quotidiana.",
    searchLabel: "Cerca per tema, fonte o parola chiave",
    searchPlaceholder: "Es.: UNESCO, lavoro, pregiudizi, scuola...",
    filterGroupAria: "Filtra gli articoli per tema",
    filterAll: "Tutti",
    statusSingle: "Visualizzazione di 1 articolo verificato.",
    statusPlural: "Visualizzazione di {n} articoli verificati.",
    feedHeading: "Articoli pubblicati",
    emptyState: "Non abbiamo trovato articoli con questo filtro. Prova a cancellare la ricerca o a scegliere “Tutti”.",
    widgetPill: "Con grafico interattivo",
    readMore: "Leggi l'articolo →",
    charterKicker: "Impegno editoriale e verifica rigorosa",
    charterHeading: "Pubblico solo a partire da fonti validate",
    charterP1:
      "Ogni articolo nasce esclusivamente da ricerche sottoposte a revisione paritaria o da osservatori indipendenti riconosciuti, e riporta in fondo la citazione completa e il link diretto al documento originale.",
    charterNoteStrong: "Trasparenza totale:",
    charterNoteBody:
      "Tutti gli articoli sono elaborati con l'assistenza dell'Intelligenza Artificiale sotto la mia curatela editoriale e riportano in calce le relative diciture visibili.",
    whitelistAria: "Elenco di fonti verificate",
    breadcrumbAria: "Percorso di navigazione",
    breadcrumbHome: "Home",
    readTimePrefix: "Lettura:",
    bylinePrefix: "Di",
    readerToolsAria: "Strumenti di lettura",
    coverCaption: "Immagine illustrativa generata con Intelligenza Artificiale.",
    hookFallbackHeading: "Il dilemma quotidiano",
    breakdownFallbackHeading: "Cosa emerge dai dati, in parole semplici",
    humanisticLabel: "Sguardo umanistico ed etico",
    humanisticFallbackHeading: "Dignità, autonomia e comunità",
    transparencyHeading: "Nota a piè di pagina, trasparenza e fonte verificata",
    transparencyBadge1: "Articolo elaborato con l'assistenza dell'Intelligenza Artificiale.",
    transparencyBadge2: "Immagine illustrativa generata con Nano Banana Pro in Antigravity.",
    sourceCtaPrefix: "Leggi il documento originale su",
    opensNewTab: " (si apre in una nuova scheda)",
    tagsAria: "Tag dell'articolo",
    relatedHeading: "Continua a leggere in Redazione",
    footerBrand: "ProfeVale.IA · Articoli IA",
    footerDesc:
      "Articoli basati su fonti verificate, per comprendere l'intelligenza artificiale senza gergo tecnico e rafforzare il nostro pensiero critico. Ogni pubblicazione rimanda direttamente a ricerche sottoposte a revisione paritaria o a osservatori indipendenti.",
    footerNavAria: "Link istituzionali",
    footerHome: "Home ProfeVale.IA",
    footerIndex: "Indice degli Articoli IA",
    footerCharter: "Carta delle Fonti Verificate",
    footerRss: "Iscriviti via RSS",
    footerContact: "Contatto editoriale",
    footerEditorial: "Chi è ProfeVale.IA e Politica Editoriale",
    footerPrivacy: "Informativa sulla Privacy",
    footerTerms: "Termini e Note Legali",
    footerContactPage: "Contatti",
    footerTagline: "Esquel / Montevideo · Intelligenza artificiale con sguardo umano.",
    metaIndexTitle: "Articoli IA | ProfeVale.IA",
    metaIndexDesc:
      "Articoli basati su fonti verificate, per comprendere l'intelligenza artificiale senza gergo tecnico e rafforzare il nostro pensiero critico. Di Profe Vale.",
    metaIndexOgDesc:
      "Articoli basati su fonti verificate, per comprendere l'intelligenza artificiale senza gergo tecnico e rafforzare il nostro pensiero critico.",
    metaArticleSuffix: "Articoli IA · ProfeVale.IA",
    rssTitle: "ProfeVale.IA · Articoli IA (Italiano)",
    rssDesc:
      "Divulgazione critica e pedagogica su etica dell'Intelligenza Artificiale, diritti digitali e società a cura di Profe Vale.",
    rssSourcePrefix: "Fonte verificata:",
    categories: {
      "sesgos-y-derechos": "Bias e Diritti Digitali",
      "trabajo-y-dignidad": "Lavoro e Dignità Umana",
      "infancias-y-educacion": "Infanzia ed Educazione",
      "vigilancia-y-privacidad": "Sorveglianza e Privacy",
      "filosofia-y-sociedad": "Umanesimo e Società"
    },
    widget: {
      chartKicker: "Visualizzazione interattiva di dati verificati",
      sourceLabel: "Fonte:",
      accessibleTableSummary: "Visualizza gli stessi dati in tabella accessibile",
      defaultHeaders: ["Indicatore", "Valore"],
      matrixKicker: "Guida pratica interattiva",
      matrixControlsFallback: "Seleziona uno scenario",
      matrixDo: "Cosa conviene privilegiare",
      matrixAvoid: "Cosa conviene evitare",
      matrixMetaphor: "In parole semplici:",
      basedOnLabel: "Basato su:",
      barsKicker: "Confronto visivo verificato"
    }
  },
  fr: {
    sectionName: "Articles IA",
    logoSub: "Articles IA · Éthique et Société",
    skipToContent: "Aller au contenu principal",
    navAria: "Navigation principale",
    menuButton: "Menu",
    navHome: "ProfeVale.IA",
    navArticles: "Articles IA",
    navSources: "Sources vérifiées",
    navRss: "RSS",
    langAria: "Changer de langue",
    fontScaleLabel: "Texte agrandi",
    fontScaleOn: "Taille de texte agrandie activée.",
    fontScaleOff: "Taille de texte standard rétablie.",
    heroKicker: "Articles IA · ProfeVale.IA",
    heroTitlePrefix: "Mes articles sur l'IA, ",
    heroTitleHand: "avec un regard humain",
    heroLead:
      "Des articles appuyés sur des sources vérifiées pour comprendre l'intelligence artificielle sans jargon et renforcer notre esprit critique au travail, à l'école et au quotidien.",
    searchLabel: "Rechercher par thème, source ou mot-clé",
    searchPlaceholder: "Ex. : UNESCO, travail, biais, école...",
    filterGroupAria: "Filtrer les articles par thème",
    filterAll: "Tous",
    statusSingle: "Affichage de 1 article vérifié.",
    statusPlural: "Affichage de {n} articles vérifiés.",
    feedHeading: "Articles publiés",
    emptyState: "Aucun article ne correspond à ce filtre. Essayez d'effacer la recherche ou de sélectionner « Tous ».",
    widgetPill: "Avec graphique interactif",
    readMore: "Lire l'article →",
    charterKicker: "Engagement éditorial et vérification rigoureuse",
    charterHeading: "Je publie uniquement à partir de sources validées",
    charterP1:
      "Chaque article s'appuie exclusivement sur des recherches évaluées par des pairs ou des observatoires indépendants reconnus, avec sa citation complète et un lien direct vers le document original en bas de page.",
    charterNoteStrong: "Transparence totale :",
    charterNoteBody:
      "Tous les articles sont élaborés avec l'assistance de l'Intelligence Artificielle sous ma direction éditoriale et comportent leurs mentions visibles en bas de page.",
    whitelistAria: "Liste blanche de sources vérifiées",
    breadcrumbAria: "Fil d'Ariane",
    breadcrumbHome: "Accueil",
    readTimePrefix: "Lecture :",
    bylinePrefix: "Par",
    readerToolsAria: "Outils de lecture",
    coverCaption: "Image illustrative générée par Intelligence Artificielle.",
    hookFallbackHeading: "Le dilemme du quotidien",
    breakdownFallbackHeading: "Ce que montrent les faits, en mots simples",
    humanisticLabel: "Regard humaniste et éthique",
    humanisticFallbackHeading: "Dignité, autonomie et communauté",
    transparencyHeading: "Note de bas de page, transparence et source vérifiée",
    transparencyBadge1: "Article élaboré avec l'assistance de l'Intelligence Artificielle.",
    transparencyBadge2: "Image illustrative générée avec Nano Banana Pro dans Antigravity.",
    sourceCtaPrefix: "Lire le document original sur",
    opensNewTab: " (s'ouvre dans un nouvel onglet)",
    tagsAria: "Mots-clés de l'article",
    relatedHeading: "Poursuivre la lecture",
    footerBrand: "ProfeVale.IA · Articles IA",
    footerDesc:
      "Des articles appuyés sur des sources vérifiées pour comprendre l'intelligence artificielle sans jargon et renforcer notre esprit critique. Chaque publication renvoie directement vers des recherches évaluées par des pairs ou des observatoires indépendants.",
    footerNavAria: "Liens du site",
    footerHome: "Accueil ProfeVale.IA",
    footerIndex: "Index des Articles IA",
    footerCharter: "Charte des Sources Vérifiées",
    footerRss: "S'abonner par RSS",
    footerContact: "Contact éditorial",
    footerEditorial: "À propos et Politique Éditoriale",
    footerPrivacy: "Politique de Confidentialité",
    footerTerms: "Conditions et Mentions Légales",
    footerContactPage: "Contact",
    footerTagline: "Esquel / Montevideo · L'intelligence artificielle avec un regard humain.",
    metaIndexTitle: "Articles IA | ProfeVale.IA",
    metaIndexDesc:
      "Des articles appuyés sur des sources vérifiées pour comprendre l'intelligence artificielle sans jargon et renforcer notre esprit critique. Par Profe Vale.",
    metaIndexOgDesc:
      "Des articles appuyés sur des sources vérifiées pour comprendre l'intelligence artificielle sans jargon et renforcer notre esprit critique.",
    metaArticleSuffix: "Articles IA · ProfeVale.IA",
    rssTitle: "ProfeVale.IA · Articles IA (Français)",
    rssDesc:
      "Vulgarisation critique et pédagogique sur l'éthique de l'Intelligence Artificielle, les droits numériques et la société par Profe Vale.",
    rssSourcePrefix: "Source vérifiée :",
    categories: {
      "sesgos-y-derechos": "Biais et Droits Numériques",
      "trabajo-y-dignidad": "Travail et Dignité Humaine",
      "infancias-y-educacion": "Enfance et Éducation",
      "vigilancia-y-privacidad": "Surveillance et Vie Privée",
      "filosofia-y-sociedad": "Humanisme et Société"
    },
    widget: {
      chartKicker: "Visualisation interactive de données vérifiées",
      sourceLabel: "Source :",
      accessibleTableSummary: "Voir les mêmes données en tableau accessible",
      defaultHeaders: ["Indicateur", "Valeur"],
      matrixKicker: "Guide pratique interactif",
      matrixControlsFallback: "Sélectionnez un scénario",
      matrixDo: "Ce qu'il convient de privilégier",
      matrixAvoid: "Ce qu'il convient d'éviter",
      matrixMetaphor: "En mots simples :",
      basedOnLabel: "Basé sur :",
      barsKicker: "Comparatif visuel vérifié"
    }
  }
};

const MONTHS = {
  es: [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"
  ],
  en: [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ],
  it: [
    "gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno",
    "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"
  ],
  fr: [
    "janvier", "février", "mars", "avril", "mai", "juin",
    "juillet", "août", "septembre", "octobre", "novembre", "décembre"
  ]
};

export function formatDateForLang(isoDate, lang = "es") {
  const [y, m, d] = String(isoDate).split("-").map(Number);
  const months = MONTHS[lang] || MONTHS.es;
  if (!y || !m || !d || !months[m - 1]) return isoDate;
  if (lang === "en") return `${months[m - 1]} ${d}, ${y}`;
  if (lang === "it") return `${d} ${months[m - 1]} ${y}`;
  if (lang === "fr") return `${d === 1 ? "1er" : d} ${months[m - 1]} ${y}`;
  return `${d} de ${months[m - 1]} de ${y}`;
}

export function getCategoryLabel(categoryId, lang, config) {
  const dict = UI_STRINGS[lang]?.categories;
  if (dict && dict[categoryId]) return dict[categoryId];
  const found = config.editorialRules.categories.find((c) => c.id === categoryId);
  return found ? found.label : categoryId;
}

/**
 * Calcula una huella estable de los campos traducibles de un artículo en español,
 * para detectar automáticamente si una nota fue editada y necesita actualizar sus traducciones.
 */
export function computeArticleSourceHash(frontmatter, sections, widgetData) {
  const payload = {
    title: frontmatter.title || "",
    summary: frontmatter.summary || "",
    image_alt: frontmatter.image_alt || "",
    read_time: frontmatter.read_time || "",
    tags: frontmatter.tags || [],
    hook: sections.hook || null,
    breakdown: sections.breakdown || null,
    humanistic: sections.humanistic || null,
    transparency: sections.transparency || null,
    widget: widgetData || null
  };
  return crypto.createHash("sha256").update(JSON.stringify(payload)).digest("hex").slice(0, 16);
}

/**
 * Combina el widget original en español (estructura, colores, valores numéricos)
 * con la traducción (títulos, etiquetas, textos). Protege los datos verificados.
 */
export function mergeLocalizedWidget(esWidget, trWidget) {
  if (!esWidget) return null;
  if (!trWidget || trWidget.type !== esWidget.type) return esWidget;

  if (esWidget.type === "chartjs") {
    const merged = structuredClone(esWidget);
    if (trWidget.title) merged.title = trWidget.title;
    if (trWidget.subtitle) merged.subtitle = trWidget.subtitle;
    if (trWidget.ariaLabel) merged.ariaLabel = trWidget.ariaLabel;
    if (trWidget.caption) merged.caption = trWidget.caption;
    if (trWidget.sourceNote) merged.sourceNote = trWidget.sourceNote;
    if (Array.isArray(trWidget.tableHeaders) && trWidget.tableHeaders.length === (esWidget.tableHeaders || []).length) {
      merged.tableHeaders = trWidget.tableHeaders;
    }
    if (Array.isArray(trWidget.tableRows) && trWidget.tableRows.length === (esWidget.tableRows || []).length) {
      merged.tableRows = esWidget.tableRows.map((row, idx) => ({
        label: trWidget.tableRows[idx]?.label || row.label,
        values:
          Array.isArray(trWidget.tableRows[idx]?.values) &&
          trWidget.tableRows[idx].values.length === row.values.length
            ? trWidget.tableRows[idx].values
            : row.values
      }));
    }
    if (trWidget.chart?.data) {
      if (
        Array.isArray(trWidget.chart.data.labels) &&
        trWidget.chart.data.labels.length === esWidget.chart.data.labels.length
      ) {
        merged.chart.data.labels = trWidget.chart.data.labels;
      }
      if (Array.isArray(trWidget.chart.data.datasets)) {
        merged.chart.data.datasets = esWidget.chart.data.datasets.map((ds, idx) => ({
          ...ds,
          label: trWidget.chart.data.datasets[idx]?.label || ds.label
        }));
      }
    }
    if (trWidget.chart?.options?.scales) {
      for (const axis of ["x", "y"]) {
        if (merged.chart?.options?.scales?.[axis]?.title && trWidget.chart.options.scales?.[axis]?.title?.text) {
          merged.chart.options.scales[axis].title.text = trWidget.chart.options.scales[axis].title.text;
        }
      }
    }
    return merged;
  }

  if (esWidget.type === "interactive-matrix") {
    const merged = structuredClone(esWidget);
    if (trWidget.title) merged.title = trWidget.title;
    if (trWidget.subtitle) merged.subtitle = trWidget.subtitle;
    if (trWidget.controlsLabel) merged.controlsLabel = trWidget.controlsLabel;
    if (trWidget.sourceNote) merged.sourceNote = trWidget.sourceNote;
    if (Array.isArray(trWidget.items) && trWidget.items.length === esWidget.items.length) {
      merged.items = esWidget.items.map((orig, idx) => {
        const ti = trWidget.items[idx] || {};
        return {
          ...orig,
          label: ti.label || orig.label,
          status: ti.status || orig.status,
          heading: ti.heading || orig.heading,
          summary: ti.summary || orig.summary,
          doList: Array.isArray(ti.doList) && ti.doList.length ? ti.doList : orig.doList,
          avoidList: Array.isArray(ti.avoidList) && ti.avoidList.length ? ti.avoidList : orig.avoidList,
          metaphor: ti.metaphor || orig.metaphor
        };
      });
    }
    return merged;
  }

  if (esWidget.type === "bar-comparison") {
    const merged = structuredClone(esWidget);
    if (trWidget.title) merged.title = trWidget.title;
    if (trWidget.subtitle) merged.subtitle = trWidget.subtitle;
    if (trWidget.sourceNote) merged.sourceNote = trWidget.sourceNote;
    if (Array.isArray(trWidget.items) && trWidget.items.length === esWidget.items.length) {
      merged.items = esWidget.items.map((orig, idx) => {
        const ti = trWidget.items[idx] || {};
        return {
          ...orig,
          label: ti.label || orig.label,
          displayValue: ti.displayValue || orig.displayValue,
          note: ti.note || orig.note
        };
      });
    }
    return merged;
  }

  return esWidget;
}
