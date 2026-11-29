// redaccion/lib/markdown.mjs
// Parser modular de Frontmatter YAML, secciones estructuradas y Markdown -> HTML seguro (sin dependencias externas).

export function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Parsea un bloque YAML sencillo delimitado por --- ... ---
 * Soporta strings, booleanos, números, arrays inline [a, b] y listas con guion.
 */
export function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) {
    throw new Error("El archivo no comienza con un bloque de frontmatter YAML válido (---).");
  }

  const yamlText = match[1];
  const body = match[2];
  const data = {};
  const lines = yamlText.split(/\r?\n/);

  let currentKey = null;
  let inMultiline = false;
  let multilineBuffer = [];

  const flushMultiline = () => {
    if (inMultiline && currentKey) {
      data[currentKey] = multilineBuffer.join("\n").trim();
    }
    inMultiline = false;
    multilineBuffer = [];
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    if (inMultiline) {
      if (/^\s{2,}/.test(line) || line.trim() === "") {
        multilineBuffer.push(line.replace(/^\s{2}/, ""));
        continue;
      } else {
        flushMultiline();
      }
    }

    if (!line.trim() || line.trim().startsWith("#")) continue;

    // Lista YAML bajo la clave actual
    const listMatch = line.match(/^\s*-\s+(.*)$/);
    if (listMatch && currentKey) {
      if (!Array.isArray(data[currentKey])) data[currentKey] = [];
      data[currentKey].push(stripQuotes(listMatch[1].trim()));
      continue;
    }

    const kvMatch = line.match(/^([a-zA-Z0-9_]+):\s*(.*)$/);
    if (!kvMatch) continue;

    const [, key, rawVal] = kvMatch;
    currentKey = key;
    const val = rawVal.trim();

    if (val === "|" || val === ">") {
      inMultiline = true;
      multilineBuffer = [];
      continue;
    }

    if (val === "") {
      data[key] = [];
      continue;
    }

    if (val.startsWith("[") && val.endsWith("]")) {
      const inner = val.slice(1, -1).trim();
      data[key] = inner
        ? inner.split(",").map((item) => stripQuotes(item.trim())).filter(Boolean)
        : [];
    } else if (val === "true") {
      data[key] = true;
    } else if (val === "false") {
      data[key] = false;
    } else if (/^-?\d+(\.\d+)?$/.test(val)) {
      data[key] = Number(val);
    } else {
      data[key] = stripQuotes(val);
    }
  }

  flushMultiline();
  return { frontmatter: data, body };
}

function stripQuotes(s) {
  if ((s.startsWith('"') && s.endsWith('"')) || (s.startsWith("'") && s.endsWith("'"))) {
    return s.slice(1, -1);
  }
  return s;
}

/**
 * Divide el cuerpo del artículo por encabezados H2 con marcadores semánticos:
 * ## [hook] Título visible
 * ## [breakdown] Título visible
 * ## [humanistic] Título visible
 * ## [widget] Título visible
 * ## [transparency] Título visible
 * ## [elevenlabs] Título visible
 * ## [reel] Título visible
 */
export function parseArticleSections(body) {
  const sections = {};
  const regex = /^##\s+\[([a-z0-9_-]+)\]\s*(.*)$/gm;
  const matches = [...body.matchAll(regex)];

  for (let i = 0; i < matches.length; i++) {
    const m = matches[i];
    const id = m[1].trim();
    const heading = m[2].trim();
    const start = m.index + m[0].length;
    const end = i + 1 < matches.length ? matches[i + 1].index : body.length;
    const content = body.slice(start, end).trim();
    sections[id] = { id, heading, content };
  }

  return sections;
}

/**
 * Cuenta palabras reales en texto Markdown (excluyendo bloques de código y URLs).
 */
export function countWords(md = "") {
  const cleaned = md
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/[#>*_`~|-]/g, " ")
    .trim();
  if (!cleaned) return 0;
  return cleaned.split(/\s+/).filter(Boolean).length;
}

/**
 * Convierte Markdown editorial a HTML limpio y seguro (escapando HTML crudo primero).
 */
export function renderMarkdown(md = "") {
  if (!md.trim()) return "";

  const lines = md.replace(/\r\n/g, "\n").split("\n");
  const out = [];
  let inUl = false;
  let inOl = false;
  let inBlockquote = false;
  let quoteLines = [];
  let paragraphLines = [];

  const closeLists = () => {
    if (inUl) {
      out.push("</ul>");
      inUl = false;
    }
    if (inOl) {
      out.push("</ol>");
      inOl = false;
    }
  };

  const flushParagraph = () => {
    if (paragraphLines.length) {
      out.push(`<p>${renderInline(paragraphLines.join(" "))}</p>`);
      paragraphLines = [];
    }
  };

  const flushQuote = () => {
    if (inBlockquote && quoteLines.length) {
      const inner = quoteLines.map((l) => `<p>${renderInline(l)}</p>`).join("\n");
      out.push(`<blockquote class="editorial-quote">\n${inner}\n</blockquote>`);
      quoteLines = [];
      inBlockquote = false;
    }
  };

  for (const rawLine of lines) {
    const line = rawLine.trim();

    if (!line) {
      flushParagraph();
      flushQuote();
      closeLists();
      continue;
    }

    // Encabezado H3
    const h3 = line.match(/^###\s+(.*)$/);
    if (h3) {
      flushParagraph();
      flushQuote();
      closeLists();
      out.push(`<h3>${renderInline(h3[1])}</h3>`);
      continue;
    }

    // Encabezado H4
    const h4 = line.match(/^####\s+(.*)$/);
    if (h4) {
      flushParagraph();
      flushQuote();
      closeLists();
      out.push(`<h4>${renderInline(h4[1])}</h4>`);
      continue;
    }

    // Cita en bloque
    const bq = line.match(/^>\s?(.*)$/);
    if (bq) {
      flushParagraph();
      closeLists();
      inBlockquote = true;
      quoteLines.push(bq[1]);
      continue;
    } else if (inBlockquote) {
      flushQuote();
    }

    // Lista desordenada
    const ul = line.match(/^[-*]\s+(.*)$/);
    if (ul) {
      flushParagraph();
      if (inOl) {
        out.push("</ol>");
        inOl = false;
      }
      if (!inUl) {
        out.push("<ul>");
        inUl = true;
      }
      out.push(`<li>${renderInline(ul[1])}</li>`);
      continue;
    }

    // Lista ordenada
    const ol = line.match(/^\d+\.\s+(.*)$/);
    if (ol) {
      flushParagraph();
      if (inUl) {
        out.push("</ul>");
        inUl = false;
      }
      if (!inOl) {
        out.push("<ol>");
        inOl = true;
      }
      out.push(`<li>${renderInline(ol[1])}</li>`);
      continue;
    }

    closeLists();
    paragraphLines.push(line);
  }

  flushParagraph();
  flushQuote();
  closeLists();

  return out.join("\n");
}

function renderInline(text) {
  let s = escapeHtml(text);

  // Links [texto](url) — valida protocolo http/https/mailto o ruta relativa
  s = s.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label, url) => {
    const cleanUrl = url.trim();
    const isExternal = /^https?:\/\//i.test(cleanUrl);
    const isSafe = isExternal || /^mailto:/i.test(cleanUrl) || /^(\/|#|\.)/.test(cleanUrl);
    if (!isSafe) return label;
    const attrs = isExternal ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<a href="${cleanUrl}"${attrs}>${label}</a>`;
  });

  // Negrita **texto**
  s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  // Cursiva *texto*
  s = s.replace(/\*([^*]+)\*/g, "<em>$1</em>");
  // Código inline `texto`
  s = s.replace(/`([^`]+)`/g, "<code>$1</code>");

  return s;
}

/**
 * Extrae el primer bloque JSON cercado ```json ... ``` de una sección.
 */
export function extractJsonFence(sectionContent = "") {
  const m = sectionContent.match(/```json\r?\n([\s\S]*?)\r?\n```/);
  if (!m) return null;
  return JSON.parse(m[1]);
}
