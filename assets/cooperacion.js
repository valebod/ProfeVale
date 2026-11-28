/**
 * Mejora progresiva para /cooperacion (valebod/ProfeVale)
 * - Navegación adaptable con Popover API + ResizeObserver
 * - Modal nativo <dialog> para reproducir videos de YouTube y clips MP4 de robótica
 * - Contacto institucional ensamblado en cliente (evita rastreo de bots en HTML estático)
 * - Impresión del dossier con desplegables expandidos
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
  const titleEl = document.getElementById("video-modal-title");
  const stageEl = document.getElementById("video-modal-stage");
  const metaEl = document.getElementById("video-modal-meta");
  const extLinkEl = document.getElementById("video-modal-link");
  const closeBtn = document.getElementById("video-modal-close");

  if (!modal || !titleEl || !stageEl || !metaEl || !extLinkEl || !closeBtn) return;

  function openMedia(trigger) {
    const title = trigger.dataset.title || "Video";
    const meta = trigger.dataset.meta || "";
    const ytId = trigger.dataset.yt;
    const mp4Src = trigger.dataset.mp4;
    const poster = trigger.dataset.poster || "";
    const isVertical = trigger.dataset.vertical === "true";

    modal.classList.toggle("is-vertical", isVertical);
    titleEl.textContent = title;
    metaEl.textContent = meta;
    stageEl.innerHTML = "";

    if (ytId) {
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(ytId)}?autoplay=1&rel=0&playsinline=1`;
      iframe.title = title;
      iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      iframe.allowFullscreen = true;
      stageEl.appendChild(iframe);

      extLinkEl.href = `https://youtu.be/${encodeURIComponent(ytId)}`;
      extLinkEl.textContent = "Abrir en YouTube";
      extLinkEl.hidden = false;
    } else if (mp4Src) {
      const video = document.createElement("video");
      video.src = mp4Src;
      if (poster) video.poster = poster;
      video.controls = true;
      video.autoplay = true;
      video.playsInline = true;
      stageEl.appendChild(video);

      extLinkEl.href = mp4Src;
      extLinkEl.textContent = "Abrir video directo";
      extLinkEl.hidden = false;
    }

    if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }
  }

  document.querySelectorAll(".video-trigger").forEach((btn) => {
    btn.addEventListener("click", () => openMedia(btn));
  });

  closeBtn.addEventListener("click", () => {
    if (typeof modal.close === "function") modal.close();
    else modal.removeAttribute("open");
  });

  // Fallback para navegadores sin closedby="any"
  modal.addEventListener("click", (event) => {
    if (event.target === modal && typeof modal.close === "function") {
      modal.close();
    }
  });

  modal.addEventListener("close", () => {
    stageEl.innerHTML = "";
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

  // Ensamblado en cliente para evitar exposición directa del correo a bots rastreadores
  if (emailBtn && statusRegion) {
    emailBtn.addEventListener("click", async () => {
      const user = emailBtn.dataset.u || "info";
      const domain = emailBtn.dataset.d || "profevale.com.ar";
      const address = `${user}@${domain}`;
      const subject = encodeURIComponent("Consulta Consultoría Senior — Valeria Bodnar");

      try {
        await navigator.clipboard.writeText(address);
        statusRegion.textContent = `Correo institucional copiado: ${address} (abriendo cliente de correo...)`;
      } catch {
        statusRegion.textContent = `Correo institucional: ${address}`;
      }
      window.location.href = `mailto:${address}?subject=${subject}`;
    });
  }
})();
