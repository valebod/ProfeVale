// redaccion/lib/sources.mjs
// Guardián estricto de la lista blanca de fuentes académicas y observatorios independientes.

export function normalizeHostname(urlString) {
  try {
    const parsed = new URL(urlString);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    return parsed.hostname.toLowerCase();
  } catch {
    return null;
  }
}

/**
 * Verifica que una URL pertenezca estrictamente a uno de los dominios en lista blanca.
 */
export function matchWhitelistedSource(urlString, config) {
  const host = normalizeHostname(urlString);
  if (!host) return null;

  for (const src of config.whitelistedSources) {
    if (src.domains.some((d) => host === d.toLowerCase() || host.endsWith(`.${d.toLowerCase()}`))) {
      return src;
    }
  }
  return null;
}

/**
 * Valida el identificador de trazabilidad:
 * - DOI estándar (10.xxxx/...)
 * - Identificador arXiv (arXiv:YYMM.NNNNN)
 * - Identificador de informe de observatorio reconocido (watchdog:slug-año) solo si la fuente es research-watchdog o intergovernmental-guideline
 */
export function validateSourceIdentifier(identifier, matchedSource) {
  if (!identifier || typeof identifier !== "string") {
    return { valid: false, reason: "Falta source_doi o identificador de publicación verificada." };
  }

  const trimmed = identifier.trim();
  const isDoi = /^10\.\d{4,9}\/[-._;()/:A-Za-z0-9]+$/.test(trimmed);
  const isArxiv = /^arXiv:\d{4}\.\d{4,5}(v\d+)?$/i.test(trimmed);
  const isWatchdogId = /^watchdog:[a-z0-9-]+$/i.test(trimmed);

  if (isDoi) {
    return { valid: true, kind: "doi", href: `https://doi.org/${trimmed}`, label: `DOI: ${trimmed}` };
  }
  if (isArxiv) {
    const id = trimmed.replace(/^arXiv:/i, "");
    return { valid: true, kind: "arxiv", href: `https://arxiv.org/abs/${id}`, label: trimmed };
  }
  if (
    isWatchdogId &&
    matchedSource &&
    (
      matchedSource.type === "research-watchdog" ||
      matchedSource.type === "intergovernmental-guideline" ||
      matchedSource.type === "academic-institute" ||
      matchedSource.type === "public-standards-institute" ||
      matchedSource.type === "ecclesiastical-magisterium"
    )
  ) {
    return {
      valid: true,
      kind: "watchdog",
      href: null,
      label: `Informe verificado (${matchedSource.name})`
    };
  }

  return {
    valid: false,
    reason: `source_doi "${trimmed}" no es un DOI válido (10.xxxx/...), arXiv ID ni identificador watchdog:* para un observatorio reconocido.`
  };
}
