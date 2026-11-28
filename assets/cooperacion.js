/**
 * Mejora progresiva para /cooperacion (profevale.com.ar)
 * - Navegación adaptable con Popover API + ResizeObserver
 * - Polyfill condicional para Popover solo cuando falta soporte nativo
 * - Impresión del dossier expandiendo evidencias y copia accesible de correo
 */

if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
  import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(() => {
    // Degradación controlada si no hay conexión
  });
}

(function initNavigation() {
  const header = document.querySelector(".site-header");
  const inner = header?.querySelector(".header-inner");
  const menu = document.getElementById("site-menu");

  if (!header || !inner || !menu) return;

  let lastHeaderWidth = 0;

  const isPopoverOpen = () =>
    menu.matches(":popover-open") || menu.classList.contains(":popover-open");

  function syncNavLayout() {
    const currentWidth = header.getBoundingClientRect().width;
    const currentlyWide = header.classList.contains("is-wide");

    if (!currentlyWide && currentWidth <= lastHeaderWidth && lastHeaderWidth !== 0) {
      return;
    }

    const wasOpen = !currentlyWide && menu.hasAttribute("popover") && isPopoverOpen();

    header.classList.add("is-measuring");
    menu.removeAttribute("popover");
    header.classList.add("is-wide");

    const fitsInline = inner.scrollWidth <= inner.clientWidth + 1;

    if (fitsInline) {
      header.classList.add("is-wide");
      menu.removeAttribute("popover");
    } else {
      header.classList.remove("is-wide");
      menu.setAttribute("popover", "auto");
      if (wasOpen && typeof menu.showPopover === "function") {
        try {
          menu.showPopover();
        } catch {
          // Ignorar si ya está abierto
        }
      }
    }

    lastHeaderWidth = currentWidth;
    requestAnimationFrame(() => {
      header.classList.remove("is-measuring");
    });
  }

  menu.addEventListener("click", (event) => {
    const link = event.target.closest("a[href^='#']");
    if (!link) return;
    if (!header.classList.contains("is-wide") && typeof menu.hidePopover === "function") {
      try {
        menu.hidePopover();
      } catch {
        // Ignorar si ya está cerrado
      }
    }
  });

  if (typeof ResizeObserver === "function") {
    const observer = new ResizeObserver(() => syncNavLayout());
    observer.observe(header);
    observer.observe(menu);
  } else {
    window.addEventListener("resize", syncNavLayout);
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(syncNavLayout);
  }
  syncNavLayout();
})();

(function initDossierActions() {
  const printBtn = document.getElementById("btn-print-dossier");
  const copyBtn = document.getElementById("btn-copy-email");
  const statusRegion = document.getElementById("action-status");

  if (printBtn) {
    printBtn.addEventListener("click", () => {
      const disclosures = document.querySelectorAll(".evidence-disclosure");
      disclosures.forEach((el) => {
        el.dataset.wasOpen = el.open ? "true" : "false";
        el.open = true;
      });
      window.print();
      window.addEventListener(
        "afterprint",
        () => {
          disclosures.forEach((el) => {
            if (el.dataset.wasOpen === "false") {
              el.open = false;
            }
          });
        },
        { once: true }
      );
    });
  }

  if (copyBtn && statusRegion) {
    copyBtn.addEventListener("click", async () => {
      const email = copyBtn.dataset.email || "valebodnar@gmail.com";
      try {
        await navigator.clipboard.writeText(email);
        statusRegion.textContent = `Correo copiado al portapapeles: ${email}`;
      } catch {
        statusRegion.textContent = `Correo de contacto: ${email}`;
      }
    });
  }
})();
