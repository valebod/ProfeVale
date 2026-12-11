// notas/assets/redaccion.js
// Interactividad progresiva y accesible para la Redacción ProfeVale.IA

// 1. Polyfill condicional de Popover API (solo cuando falta soporte nativo)
if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
  import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(() => {});
}

const announcer = document.getElementById("live-announcer");
function announce(message) {
  if (!announcer) return;
  announcer.textContent = "";
  requestAnimationFrame(() => {
    announcer.textContent = message;
  });
}

// 2. Navegación adaptable sin breakpoint fijo (mide scrollWidth vs clientWidth)
function initResponsiveNavbar() {
  const header = document.querySelector(".site-header");
  const inner = header?.querySelector(".header-inner");
  const menu = header?.querySelector("#site-menu");
  if (!header || !inner || !menu) return;

  let lastCollapsedWidth = 0;

  function syncNavLayout() {
    const currentlyWide = header.classList.contains("is-wide");
    const currentWidth = header.clientWidth;

    if (!currentlyWide && currentWidth <= lastCollapsedWidth) {
      return;
    }

    const wasOpen = !currentlyWide && menu.matches(":popover-open, .\\:popover-open");

    header.classList.add("is-measuring", "is-wide");
    menu.removeAttribute("popover");

    const fitsInline = inner.scrollWidth <= inner.clientWidth;

    if (fitsInline) {
      lastCollapsedWidth = 0;
    } else {
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      lastCollapsedWidth = currentWidth;
      if (wasOpen && typeof menu.showPopover === "function") {
        try {
          menu.showPopover();
        } catch {
          // Ignorar si ya está abierto o en transición
        }
      }
    }

    requestAnimationFrame(() => {
      header.classList.remove("is-measuring");
    });
  }

  const ro = new ResizeObserver(syncNavLayout);
  ro.observe(header);
  ro.observe(menu);

  if (document.fonts?.ready) {
    document.fonts.ready.then(syncNavLayout);
  }
  syncNavLayout();
}

// 3. Fallback progresivo de indicador de lectura cuando falta animation-timeline: scroll()
function initReadingProgressFallback() {
  const bar = document.getElementById("reading-progress");
  if (!bar) return;

  const prefersReduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced || CSS.supports("animation-timeline", "scroll()")) {
    return;
  }

  const update = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const pct = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    bar.style.transform = `scaleX(${pct})`;
  };

  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update, { passive: true });
  update();
}

// 4. Control "A+ Letra cómoda" para adultos (+40) con persistencia local
function initFontScaleToggle() {
  const buttons = document.querySelectorAll('[data-font-scale="toggle"]');
  if (!buttons.length) return;

  const STORAGE_KEY = "profevale_redaccion_large_text";
  const apply = (enabled) => {
    document.documentElement.dataset.largeText = enabled ? "true" : "false";
    buttons.forEach((btn) => btn.setAttribute("aria-pressed", String(enabled)));
  };

  try {
    apply(localStorage.getItem(STORAGE_KEY) === "true");
  } catch {
    apply(false);
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = document.documentElement.dataset.largeText !== "true";
      apply(next);
      try {
        localStorage.setItem(STORAGE_KEY, String(next));
      } catch {
        // Sin almacenamiento local disponible
      }
      announce(
        next
          ? btn.dataset.msgOn || "Tamaño de letra cómoda activado."
          : btn.dataset.msgOff || "Tamaño de letra estándar restaurado."
      );
    });
  });
}

// 5. Fallback de Invoker Commands y closedby="any" para <dialog> nativo
function initDialogs() {
  const dialogs = document.querySelectorAll("dialog");
  if (!dialogs.length) return;

  // Fallback para botones command="show-modal" cuando el navegador aún no soporta Invoker Commands
  if (!("commandForElement" in HTMLButtonElement.prototype)) {
    document.querySelectorAll("[data-open-dialog]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = document.getElementById(btn.dataset.openDialog);
        if (target && !target.open) target.showModal();
      });
    });
  }

  // Limpiar returnValue en cierre para evitar valores obsoletos
  dialogs.forEach((dialog) => {
    dialog.addEventListener("close", () => {
      dialog.returnValue = "";
    });
  });

  // Fallback para light-dismiss (closedby="any") verificando coordenadas de puntero
  if (!("closedBy" in HTMLDialogElement.prototype)) {
    const isOutside = (e, dialog) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    document.querySelectorAll('dialog[closedby="any"]').forEach((dialog) => {
      let pressedOutside = false;
      dialog.addEventListener("pointerdown", (e) => {
        pressedOutside = isOutside(e, dialog);
      });
      dialog.addEventListener("pointerup", (e) => {
        if (pressedOutside && isOutside(e, dialog)) dialog.close();
      });
    });
  }
}

// 6. Botones de copiado de guiones en el Kit Transmedia
function initCopyButtons() {
  document.querySelectorAll("[data-copy-target]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const el = document.getElementById(btn.dataset.copyTarget);
      if (!el) return;
      const original = btn.textContent;
      try {
        await navigator.clipboard.writeText(el.innerText.trim());
        btn.textContent = "¡Copiado!";
        announce("Contenido copiado al portapapeles.");
      } catch {
        btn.textContent = "Seleccioná el texto manualmente";
      }
      setTimeout(() => {
        btn.textContent = original;
      }, 2000);
    });
  });
}

// 7. Matrices pedagógicas interactivas (HTML/CSS + JS liviano)
function initInteractiveMatrices() {
  document.querySelectorAll("[data-matrix-trigger]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const groupId = btn.dataset.matrixTrigger;
      const targetIdx = btn.dataset.matrixIndex;

      document.querySelectorAll(`[data-matrix-trigger="${groupId}"]`).forEach((b) => {
        const active = b.dataset.matrixIndex === targetIdx;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      document.querySelectorAll(`[data-matrix-panel="${groupId}"]`).forEach((panel) => {
        panel.hidden = panel.dataset.matrixIndex !== targetIdx;
      });
    });
  });
}

// 8. Inicialización de gráficos Chart.js declarativos
function initCharts() {
  const scripts = document.querySelectorAll("script.pv-chart-data");
  if (!scripts.length) return;

  const mount = () => {
    if (typeof window.Chart !== "function") return;
    scripts.forEach((tag) => {
      const canvas = document.getElementById(tag.dataset.target);
      if (!canvas || canvas.dataset.chartMounted === "true") return;
      try {
        const config = JSON.parse(tag.textContent);
        new window.Chart(canvas, config);
        canvas.dataset.chartMounted = "true";
      } catch (err) {
        console.error("Error al renderizar Chart.js:", err);
      }
    });
  };

  if (typeof window.Chart === "function") {
    mount();
  } else {
    window.addEventListener("load", mount, { once: true });
  }
}

// 9. Buscador y filtro por categoría en portada (/notas/index.html)
function initIndexFilters() {
  const grid = document.getElementById("news-grid");
  const searchInput = document.getElementById("notas-search");
  const statusEl = document.getElementById("filter-status");
  const emptyEl = document.getElementById("empty-state");
  const chips = document.querySelectorAll("[data-filter-category]");
  if (!grid || !chips.length) return;

  const cards = [...grid.querySelectorAll(".news-card")];
  let activeCategory = "all";
  let debounceTimer = null;

  const applyFilter = () => {
    const q = (searchInput?.value || "").trim().toLowerCase();
    let visibleCount = 0;

    cards.forEach((card) => {
      const matchesCat = activeCategory === "all" || card.dataset.category === activeCategory;
      const matchesText = !q || (card.dataset.search || "").includes(q);
      const show = matchesCat && matchesText;
      card.hidden = !show;
      if (show) visibleCount++;
    });

    if (emptyEl) emptyEl.hidden = visibleCount > 0;
    if (statusEl) {
      const singleTpl = statusEl.dataset.statusSingle || "Mostrando 1 nota verificada.";
      const pluralTpl = statusEl.dataset.statusPlural || "Mostrando {n} notas verificadas.";
      statusEl.textContent =
        visibleCount === 1
          ? singleTpl
          : pluralTpl.replace("{n}", String(visibleCount));
    }
  };

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      activeCategory = chip.dataset.filterCategory;
      chips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-pressed", String(active));
      });
      applyFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      clearTimeout(debounceTimer);
      debounceTimer = setTimeout(applyFilter, 180);
    });
  }
}

// 10. Persistencia de idioma elegido por el lector
function initLangSwitchPersistence() {
  document.querySelectorAll("[data-set-lang]").forEach((link) => {
    link.addEventListener("click", () => {
      try {
        localStorage.setItem("pv_lang", link.dataset.setLang);
      } catch {
        // Sin almacenamiento local disponible
      }
    });
  });
}

// Arranque modular
initLangSwitchPersistence();
initResponsiveNavbar();
initReadingProgressFallback();
initFontScaleToggle();
initDialogs();
initCopyButtons();
initInteractiveMatrices();
initCharts();
initIndexFilters();
