/**
 * Mejora progresiva para /cooperacion (Valeria Bodnar)
 * - Navegación adaptable de árbol único (Popover API + ResizeObserver)
 * - Reproductor modal nativo (<dialog>) para documentales YouTube y videos MP4 de robótica
 * - Impresión expandida a PDF y contacto institucional protegido contra scrapers
 */

if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
  import("https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js").catch(() => {
    // Degradación controlada sin conexión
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

(function initVideoModal() {
  const modal = document.getElementById("video-modal");
  const stage = document.getElementById("video-modal-stage");
  const titleEl = document.getElementById("video-modal-title");
  const metaEl = document.getElementById("video-modal-meta");
  const linkEl = document.getElementById("video-modal-link");
  const closeBtn = document.getElementById("video-modal-close");

  if (!modal || !stage || !titleEl || !metaEl || !linkEl) return;

  function openMedia(trigger) {
    const yt = trigger.dataset.yt;
    const mp4 = trigger.dataset.mp4;
    const poster = trigger.dataset.poster || "";
    const isVertical = trigger.dataset.vertical === "true";
    const title = trigger.dataset.title || "Video";
    const meta = trigger.dataset.meta || "";

    modal.classList.toggle("is-vertical", isVertical);
    titleEl.textContent = title;
    metaEl.textContent = meta;
    stage.replaceChildren();

    if (yt) {
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(yt)}?autoplay=1&rel=0&playsinline=1`;
      iframe.title = title;
      iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      iframe.allowFullscreen = true;
      stage.appendChild(iframe);

      linkEl.href = `https://youtu.be/${encodeURIComponent(yt)}`;
      linkEl.textContent = "Abrir en YouTube";
      linkEl.hidden = false;
    } else if (mp4) {
      const video = document.createElement("video");
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      if (poster) video.poster = poster;
      const source = document.createElement("source");
      source.src = mp4;
      source.type = "video/mp4";
      video.appendChild(source);
      stage.appendChild(video);

      linkEl.href = mp4;
      linkEl.textContent = "Abrir video en pestaña nueva";
      linkEl.hidden = false;
    }

    if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      window.open(linkEl.href, "_blank", "noopener,noreferrer");
    }
  }

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest(".video-trigger");
    if (!trigger) return;
    openMedia(trigger);
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => modal.close());
  }

  // Fallback para navegadores sin closedby="any" (clic en backdrop)
  modal.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });

  modal.addEventListener("close", () => {
    stage.replaceChildren();
  });
})();

(function initDossierActions() {
  const printBtn = document.getElementById("btn-print-dossier");
  const emailBtn = document.getElementById("btn-institutional-email");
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

  if (emailBtn && statusRegion) {
    emailBtn.addEventListener("click", () => {
      const address = `${emailBtn.dataset.u}@${emailBtn.dataset.d}`;
      const subject = encodeURIComponent("Consulta Roster UNICEF Uruguay — Valeria Bodnar");
      statusRegion.textContent = `Canal institucional: ${address}`;
      window.location.href = `mailto:${address}?subject=${subject}`;
    });
  }
})();
