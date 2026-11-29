// redaccion/lib/widgets.mjs
// Generador de widgets interactivos accesibles (Chart.js + tabla semántica alternativa, o matriz HTML/CSS interactiva).

import { escapeHtml } from "./markdown.mjs";

/**
 * Renderiza el widget definido en la sección [widget] (JSON).
 * Cumple WCAG 1.1.1: todo gráfico Chart.js incluye una tabla de datos semántica desplegable accesible.
 */
export function renderInteractiveWidget(widgetConfig, slug) {
  if (!widgetConfig || !widgetConfig.type) return "";

  if (widgetConfig.type === "chartjs") {
    return renderChartJsWidget(widgetConfig, slug);
  }
  if (widgetConfig.type === "interactive-matrix") {
    return renderInteractiveMatrixWidget(widgetConfig, slug);
  }
  if (widgetConfig.type === "bar-comparison") {
    return renderCssBarComparison(widgetConfig, slug);
  }

  return "";
}

function renderChartJsWidget(cfg, slug) {
  const widgetId = `widget-chart-${slug}`;
  const tableRows = (cfg.tableRows || [])
    .map(
      (row) => `<tr>
        <th scope="row">${escapeHtml(row.label)}</th>
        ${row.values.map((v) => `<td>${escapeHtml(v)}</td>`).join("")}
      </tr>`
    )
    .join("\n");

  const tableHeaders = (cfg.tableHeaders || ["Indicador", "Valor"])
    .map((h) => `<th scope="col">${escapeHtml(h)}</th>`)
    .join("");

  const serializedConfig = JSON.stringify(cfg.chart).replace(/</g, "\\u003c");

  return `
<section class="editorial-widget" aria-labelledby="${widgetId}-title">
  <div class="widget-header">
    <span class="widget-kicker">Visualización interactiva de datos verificados</span>
    <h3 id="${widgetId}-title">${escapeHtml(cfg.title)}</h3>
    ${cfg.subtitle ? `<p class="widget-subtitle">${escapeHtml(cfg.subtitle)}</p>` : ""}
  </div>

  <figure class="widget-figure">
    <div class="chart-canvas-wrap">
      <canvas id="${widgetId}" role="img" aria-label="${escapeHtml(cfg.ariaLabel || cfg.title)}"></canvas>
    </div>
    <figcaption class="widget-caption">
      ${escapeHtml(cfg.caption || "")}
      ${cfg.sourceNote ? ` <span class="widget-source">Fuente: ${escapeHtml(cfg.sourceNote)}</span>` : ""}
    </figcaption>
  </figure>

  <script type="application/json" class="pv-chart-data" data-target="${widgetId}">${serializedConfig}</script>

  ${
    tableRows
      ? `<details class="widget-accessible-table">
    <summary>Ver los mismos datos en tabla accesible</summary>
    <div class="table-scroll">
      <table>
        <caption>${escapeHtml(cfg.title)}</caption>
        <thead><tr>${tableHeaders}</tr></thead>
        <tbody>
          ${tableRows}
        </tbody>
      </table>
    </div>
  </details>`
      : ""
  }
</section>`;
}

function renderInteractiveMatrixWidget(cfg, slug) {
  const widgetId = `widget-matrix-${slug}`;
  const items = cfg.items || [];

  const buttonsHtml = items
    .map(
      (item, idx) => `<button
        type="button"
        class="matrix-pill${idx === 0 ? " is-active" : ""}"
        data-matrix-trigger="${widgetId}"
        data-matrix-index="${idx}"
        aria-pressed="${idx === 0 ? "true" : "false"}"
      >
        <span class="matrix-dot matrix-dot--${escapeHtml(item.tone || "azul")}" aria-hidden="true"></span>
        <span>${escapeHtml(item.label)}</span>
      </button>`
    )
    .join("\n");

  const panelsHtml = items
    .map(
      (item, idx) => `<div
        class="matrix-panel"
        data-matrix-panel="${widgetId}"
        data-matrix-index="${idx}"
        ${idx === 0 ? "" : "hidden"}
      >
        <div class="matrix-badge matrix-badge--${escapeHtml(item.tone || "azul")}">${escapeHtml(item.status)}</div>
        <h4>${escapeHtml(item.heading)}</h4>
        <p>${escapeHtml(item.summary)}</p>
        <div class="matrix-grid">
          <div class="matrix-box">
            <h5>Qué conviene priorizar</h5>
            <ul>${(item.doList || []).map((li) => `<li>${escapeHtml(li)}</li>`).join("")}</ul>
          </div>
          <div class="matrix-box matrix-box--caution">
            <h5>Qué conviene evitar</h5>
            <ul>${(item.avoidList || []).map((li) => `<li>${escapeHtml(li)}</li>`).join("")}</ul>
          </div>
        </div>
        ${item.metaphor ? `<p class="matrix-metaphor"><strong>En palabras simples:</strong> ${escapeHtml(item.metaphor)}</p>` : ""}
      </div>`
    )
    .join("\n");

  return `
<section class="editorial-widget editorial-widget--matrix" aria-labelledby="${widgetId}-title">
  <div class="widget-header">
    <span class="widget-kicker">Guía práctica interactiva</span>
    <h3 id="${widgetId}-title">${escapeHtml(cfg.title)}</h3>
    ${cfg.subtitle ? `<p class="widget-subtitle">${escapeHtml(cfg.subtitle)}</p>` : ""}
  </div>

  <div class="matrix-controls" role="group" aria-label="${escapeHtml(cfg.controlsLabel || "Seleccioná un escenario")}">
    ${buttonsHtml}
  </div>

  <div class="matrix-stage" aria-live="polite">
    ${panelsHtml}
  </div>

  ${cfg.sourceNote ? `<p class="widget-caption"><span class="widget-source">Basado en: ${escapeHtml(cfg.sourceNote)}</span></p>` : ""}
</section>`;
}

function renderCssBarComparison(cfg, slug) {
  const widgetId = `widget-bars-${slug}`;
  const bars = (cfg.items || [])
    .map(
      (item) => `<div class="css-bar-row">
        <div class="css-bar-meta">
          <span class="css-bar-label">${escapeHtml(item.label)}</span>
          <strong class="css-bar-value">${escapeHtml(item.displayValue)}</strong>
        </div>
        <div class="css-bar-track" aria-hidden="true">
          <div class="css-bar-fill css-bar-fill--${escapeHtml(item.tone || "azul")}" style="--bar-pct: ${Number(item.percent) || 0}%"></div>
        </div>
        ${item.note ? `<p class="css-bar-note">${escapeHtml(item.note)}</p>` : ""}
      </div>`
    )
    .join("\n");

  return `
<section class="editorial-widget" aria-labelledby="${widgetId}-title">
  <div class="widget-header">
    <span class="widget-kicker">Comparativa visual verificada</span>
    <h3 id="${widgetId}-title">${escapeHtml(cfg.title)}</h3>
    ${cfg.subtitle ? `<p class="widget-subtitle">${escapeHtml(cfg.subtitle)}</p>` : ""}
  </div>
  <div class="css-bars">${bars}</div>
  ${cfg.sourceNote ? `<p class="widget-caption"><span class="widget-source">Fuente: ${escapeHtml(cfg.sourceNote)}</span></p>` : ""}
</section>`;
}
