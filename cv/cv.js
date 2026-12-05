(() => {
  const LOCAL_WORKER_URL = new URL("vendor/pdf.worker.min.js", window.location.href).href;
  const BASE_SHEET_WIDTH = 880;
  const ZOOM_STEPS = [0.75, 0.9, 1, 1.15, 1.3, 1.5];

  const CV_CONFIG = {
    en: {
      pdfUrl: "Kai_CV_en.pdf",
      downloadName: "Kai_Ren_CV_EN.pdf",
      name: "Kai Ren",
      meta: "Curriculum Vitae · Dec 2026",
      backLabel: "About",
      editionTag: "English Edition",
      sheetLabel: (i, n) => `Page ${String(i).padStart(2, "0")} / ${String(n).padStart(2, "0")}`,
      pageDockLabel: (i) => `0${i}`,
      downloadLabel: "Download",
      openTitle: "Open raw PDF in new tab",
      docTitle: "Curriculum Vitae — Kai Ren",
      loadingText: "Loading Curriculum Vitae...",
      renderingText: (i, n) => `Rendering page ${i} of ${n}...`,
      fallbackNote: "Displaying browser PDF viewer. Use the Download or Open buttons above for the original file."
    },
    zh: {
      pdfUrl: "Kai_CV_cn.pdf",
      downloadName: "Kai_Ren_CV_CN.pdf",
      name: "任 凯",
      meta: "个人简历 · 2026 年 12 月",
      backLabel: "返回关于",
      editionTag: "中文简历",
      sheetLabel: (i, n) => `第 ${String(i).padStart(2, "0")} / ${String(n).padStart(2, "0")} 页`,
      pageDockLabel: (i) => `P${i}`,
      downloadLabel: "下载 PDF",
      openTitle: "在新标签页打开原始 PDF",
      docTitle: "个人简历 — 任凯 (Kai Ren)",
      loadingText: "正在加载中文简历...",
      renderingText: (i, n) => `正在渲染第 ${i} / ${n} 页...`,
      fallbackNote: "当前使用浏览器内置 PDF 视图展示，可通过右上角按钮打开或下载原文件。"
    }
  };

  const langSwitch = document.querySelector(".lang-switch");
  const langButtons = Array.from(document.querySelectorAll(".lang-btn[data-lang]"));
  const layoutSwitch = document.querySelector(".layout-switch");
  const layoutButtons = Array.from(document.querySelectorAll("[data-layout]"));
  const zoomGroup = document.querySelector(".zoom-group");
  const zoomOutBtn = document.querySelector("#cv-zoom-out");
  const zoomResetBtn = document.querySelector("#cv-zoom-reset");
  const zoomInBtn = document.querySelector("#cv-zoom-in");
  const themeBtn = document.querySelector("#studio-theme-toggle");
  const openLink = document.querySelector("#cv-open-link");
  const downloadLink = document.querySelector("#cv-download-link");
  const nameNode = document.querySelector("#studio-name");
  const metaNode = document.querySelector("#studio-meta");
  const backLabelNode = document.querySelector("#studio-back-label");
  const sheetsContainer = document.querySelector("#cv-sheets");
  const studioStage = document.querySelector(".studio-stage");
  const pageDock = document.querySelector("#page-dock");
  const loaderNode = document.querySelector("#cv-loader");
  const loaderTextNode = document.querySelector("#cv-loader-text");
  const loaderFillNode = document.querySelector("#cv-loader-fill");
  const loaderPercentNode = document.querySelector("#cv-loader-percent");

  if (!sheetsContainer) return;

  const params = new URLSearchParams(window.location.search);
  let currentLang = params.get("lang") === "zh" ? "zh" : "en";
  let currentLayout = "single";
  let zoomIndex = 2; // 100%
  let renderToken = 0;
  let pageObserver = null;
  let activePage = 1;
  let currentTotalPages = 2;
  let isFallbackMode = false;
  let loaderProgress = 12;
  let loaderTrickleTimer = null;
  const pdfCache = new Map();

  function setLoaderProgress(percent, label) {
    loaderProgress = Math.max(loaderProgress, Math.min(100, Math.round(percent)));
    if (loaderFillNode) loaderFillNode.style.width = `${loaderProgress}%`;
    if (loaderPercentNode) loaderPercentNode.textContent = `${loaderProgress}%`;
    if (label && loaderTextNode) loaderTextNode.textContent = label;
  }

  function showLoader(lang) {
    if (!loaderNode) return;
    if (loaderTrickleTimer) {
      window.clearInterval(loaderTrickleTimer);
      loaderTrickleTimer = null;
    }
    loaderProgress = 12;
    loaderNode.hidden = false;
    loaderNode.classList.remove("is-fading");
    setLoaderProgress(12, CV_CONFIG[lang].loadingText);

    // Gentle trickle while PDF worker initializes on slower connections
    loaderTrickleTimer = window.setInterval(() => {
      if (loaderProgress < 42) {
        setLoaderProgress(loaderProgress + 3);
      } else if (loaderProgress < 68) {
        setLoaderProgress(loaderProgress + 1);
      }
    }, 180);
  }

  function hideLoader() {
    if (loaderTrickleTimer) {
      window.clearInterval(loaderTrickleTimer);
      loaderTrickleTimer = null;
    }
    if (!loaderNode || loaderNode.hidden) return;
    setLoaderProgress(100);
    loaderNode.classList.add("is-fading");
    window.setTimeout(() => {
      if (loaderNode.classList.contains("is-fading")) {
        loaderNode.hidden = true;
        loaderNode.classList.remove("is-fading");
      }
    }, 220);
  }

  function activeTheme() {
    return document.documentElement.dataset.theme === "light" ? "light" : "dark";
  }

  function updateThemeButton() {
    if (!themeBtn) return;
    const isDark = activeTheme() === "dark";
    const icon = themeBtn.querySelector("i");
    if (icon) {
      icon.className = isDark ? "fa-solid fa-sun" : "fa-solid fa-moon";
    }
    const label = isDark ? "Switch to light star chart" : "Switch to midnight starfield";
    themeBtn.setAttribute("aria-label", label);
    themeBtn.setAttribute("title", label);
    themeBtn.setAttribute("aria-pressed", isDark.toString());
  }

  themeBtn?.addEventListener("click", () => {
    const next = activeTheme() === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("cv-theme", next);
    } catch {}
    updateThemeButton();
  });

  function applyUi(lang) {
    const cfg = CV_CONFIG[lang];
    document.title = cfg.docTitle;
    if (nameNode) {
      nameNode.textContent = cfg.name;
      nameNode.lang = lang === "zh" ? "zh-Hans" : "en";
    }
    if (metaNode) metaNode.textContent = cfg.meta;
    if (backLabelNode) backLabelNode.textContent = cfg.backLabel;

    if (openLink) {
      openLink.href = cfg.pdfUrl;
      openLink.title = cfg.openTitle;
      openLink.setAttribute("aria-label", cfg.openTitle);
    }

    if (downloadLink) {
      downloadLink.href = cfg.pdfUrl;
      downloadLink.setAttribute("download", cfg.downloadName);
      const span = downloadLink.querySelector("span");
      if (span) span.textContent = cfg.downloadLabel;
    }

    if (langSwitch) {
      langSwitch.dataset.active = lang;
    }

    langButtons.forEach((btn) => {
      btn.setAttribute("aria-pressed", (btn.dataset.lang === lang).toString());
    });
  }

  function syncUrl(lang) {
    const nextParams = new URLSearchParams(window.location.search);
    if (lang === "en") {
      nextParams.delete("lang");
    } else {
      nextParams.set("lang", lang);
    }
    const query = nextParams.toString();
    const nextUrl = `${window.location.pathname}${query ? `?${query}` : ""}${window.location.hash}`;
    window.history.replaceState({}, "", nextUrl);
  }

  function updateZoomControls() {
    const zoom = ZOOM_STEPS[zoomIndex];
    const widthPx = Math.round(BASE_SHEET_WIDTH * zoom);
    const isSpread = sheetsContainer.classList.contains("is-spread");
    sheetsContainer.style.setProperty("--cv-sheet-width", `${widthPx}px`);
    studioStage?.style.setProperty("--cv-sheet-width", `${widthPx}px`);
    sheetsContainer.style.setProperty("--cv-spread-scale", zoom.toString());
    if (zoomResetBtn) {
      zoomResetBtn.textContent = isSpread && zoomIndex === 2 ? "Fit" : `${Math.round(zoom * 100)}%`;
    }
    if (zoomOutBtn) zoomOutBtn.disabled = zoomIndex <= 0;
    if (zoomInBtn) zoomInBtn.disabled = zoomIndex >= ZOOM_STEPS.length - 1;
  }

  function updateLayoutState() {
    if (isFallbackMode) {
      sheetsContainer.classList.remove("is-spread");
      studioStage?.classList.remove("is-spread-stage");
      if (layoutSwitch) layoutSwitch.style.display = "none";
      if (zoomGroup) zoomGroup.style.display = "none";
      if (pageDock) pageDock.hidden = true;
      return;
    }

    if (layoutSwitch) layoutSwitch.style.display = "";
    const canSpread = window.innerWidth >= 1120 && currentTotalPages >= 2;
    const isSpread = currentLayout === "spread" && canSpread;
    sheetsContainer.classList.toggle("is-spread", isSpread);
    studioStage?.classList.toggle("is-spread-stage", isSpread);

    layoutButtons.forEach((btn) => {
      const pressed = (btn.dataset.layout === "spread" && isSpread) || (btn.dataset.layout === "single" && !isSpread);
      btn.setAttribute("aria-pressed", pressed.toString());
    });

    if (zoomGroup) {
      zoomGroup.style.display = "";
    }

    if (pageDock) {
      pageDock.hidden = isSpread || currentTotalPages <= 1;
    }

    updateZoomControls();
  }

  function buildPageDock(lang, totalPages) {
    if (!pageDock) return;
    pageDock.innerHTML = "";
    if (totalPages <= 1) {
      pageDock.hidden = true;
      return;
    }

    const cfg = CV_CONFIG[lang];
    for (let i = 1; i <= totalPages; i += 1) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "page-dock-btn";
      btn.dataset.jumpPage = i.toString();
      btn.textContent = cfg.pageDockLabel(i);
      btn.setAttribute("aria-label", `Jump to page ${i}`);
      if (i === activePage) {
        btn.setAttribute("aria-current", "true");
      }
      btn.addEventListener("click", () => {
        const target = sheetsContainer.querySelector(`.cv-sheet-frame[data-page="${i}"]`);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
      pageDock.append(btn);
    }

    updateLayoutState();
  }

  function setActivePageDock(pageNum) {
    activePage = Number(pageNum) || 1;
    if (!pageDock) return;
    pageDock.querySelectorAll(".page-dock-btn").forEach((btn) => {
      if (Number(btn.dataset.jumpPage) === activePage) {
        btn.setAttribute("aria-current", "true");
      } else {
        btn.removeAttribute("aria-current");
      }
    });
  }

  function setupPageObserver() {
    if (pageObserver) {
      pageObserver.disconnect();
      pageObserver = null;
    }

    const frames = Array.from(sheetsContainer.querySelectorAll(".cv-sheet-frame[data-page]"));
    if (!frames.length || typeof IntersectionObserver === "undefined") return;

    const visibility = new Map();
    pageObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibility.set(entry.target.dataset.page, entry.intersectionRatio);
        });
        let bestPage = "1";
        let bestRatio = -1;
        visibility.forEach((ratio, page) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            bestPage = page;
          }
        });
        if (bestRatio > 0) {
          setActivePageDock(bestPage);
        }
      },
      { threshold: [0.1, 0.35, 0.6, 0.85] }
    );

    frames.forEach((frame) => pageObserver.observe(frame));
  }

  function getPdfLib() {
    const lib = window.pdfjsLib || window["pdfjs-dist/build/pdf"];
    if (lib && lib.GlobalWorkerOptions) {
      lib.GlobalWorkerOptions.workerSrc = LOCAL_WORKER_URL;
    }
    return lib || null;
  }

  function loadPdfDocument(lang, onProgress) {
    if (pdfCache.has(lang)) {
      onProgress?.(1);
      return pdfCache.get(lang);
    }
    const pdfjsLib = getPdfLib();
    if (!pdfjsLib) {
      return Promise.reject(new Error("PDF.js unavailable"));
    }
    const cfg = CV_CONFIG[lang];

    const runTask = (extraOptions = {}) => {
      const task = pdfjsLib.getDocument({ url: cfg.pdfUrl, ...extraOptions });
      if (onProgress) {
        task.onProgress = ({ loaded, total }) => {
          if (total && total > 0) {
            onProgress(Math.min(1, loaded / total));
          } else if (loaded > 0) {
            onProgress(Math.min(0.85, 1 - Math.exp(-loaded / 120000)));
          }
        };
      }
      return task.promise;
    };

    const promise = runTask()
      .catch(() =>
        // Retry without Web Worker if worker script cannot start in restricted environments
        runTask({ disableWorker: true })
      )
      .catch((err) => {
        pdfCache.delete(lang);
        throw err;
      });

    pdfCache.set(lang, promise);
    return promise;
  }

  function renderNativeFallback(lang) {
    isFallbackMode = true;
    hideLoader();
    const cfg = CV_CONFIG[lang];
    sheetsContainer.classList.remove("is-switching", "is-spread");
    studioStage?.classList.remove("is-spread-stage");
    updateLayoutState();
    const isFileProtocol = window.location.protocol === "file:";
    const note = isFileProtocol
      ? (lang === "zh"
          ? "当前通过本地文件（file://）直接打开，浏览器限制了自定义渲染；通过网站或本地 HTTP 服务访问时将自动启用高清画廊与双页并排视图。"
          : "Opened via local file:// protocol. High-DPI gallery & spread view activates automatically over HTTP or your published site.")
      : cfg.fallbackNote;
    sheetsContainer.innerHTML = `
      <div class="cv-fallback-wrap">
        <iframe class="cv-fallback-frame" src="${cfg.pdfUrl}#view=FitH" title="${cfg.docTitle}"></iframe>
        <p class="cv-fallback-note">${note}</p>
      </div>
    `;
  }

  async function renderPageSheet(pdfDoc, pageNumber, totalPages, cfg) {
    const page = await pdfDoc.getPage(pageNumber);
    const baseViewport = page.getViewport({ scale: 1 });
    const targetRenderWidth = 1280;
    const dpr = Math.min(window.devicePixelRatio || 1, 2.5);
    const cssScale = targetRenderWidth / baseViewport.width;
    const renderViewport = page.getViewport({ scale: cssScale * dpr });
    const displayViewport = page.getViewport({ scale: cssScale });

    const frame = document.createElement("div");
    frame.className = "cv-sheet-frame";
    frame.dataset.page = pageNumber.toString();

    const meta = document.createElement("div");
    meta.className = "cv-sheet-meta";
    meta.innerHTML = `<span class="cv-sheet-edition">${cfg.editionTag}</span><span>${cfg.sheetLabel(pageNumber, totalPages)}</span>`;

    const sheet = document.createElement("div");
    sheet.className = "cv-sheet";

    const canvas = document.createElement("canvas");
    canvas.width = Math.floor(renderViewport.width);
    canvas.height = Math.floor(renderViewport.height);
    canvas.setAttribute("role", "img");
    canvas.setAttribute("aria-label", `${cfg.name} CV — Page ${pageNumber}`);

    const ctx = canvas.getContext("2d", { alpha: false });
    await page.render({ canvasContext: ctx, viewport: renderViewport }).promise;
    sheet.append(canvas);

    try {
      const annotations = await page.getAnnotations();
      const links = annotations.filter((item) => item.subtype === "Link" && (item.url || item.unsafeUrl));
      if (links.length) {
        const layer = document.createElement("div");
        layer.className = "cv-annotations";
        links.forEach((item) => {
          const rawHref = item.url || item.unsafeUrl;
          if (!rawHref || !item.rect || item.rect.length !== 4) return;
          const href = rawHref.replace(/^mailto:\{([^}]+)\}$/i, "mailto:$1");
          const rect = displayViewport.convertToViewportRectangle(item.rect);
          const left = Math.min(rect[0], rect[2]);
          const top = Math.min(rect[1], rect[3]);
          const width = Math.abs(rect[2] - rect[0]);
          const height = Math.abs(rect[3] - rect[1]);

          const anchor = document.createElement("a");
          anchor.href = href;
          if (!href.startsWith("mailto:") && !href.startsWith("tel:")) {
            anchor.target = "_blank";
            anchor.rel = "noreferrer";
          }
          anchor.title = href;
          anchor.setAttribute("aria-label", href);
          anchor.style.left = `${(left / displayViewport.width) * 100}%`;
          anchor.style.top = `${(top / displayViewport.height) * 100}%`;
          anchor.style.width = `${(width / displayViewport.width) * 100}%`;
          anchor.style.height = `${(height / displayViewport.height) * 100}%`;
          layer.append(anchor);
        });
        sheet.append(layer);
      }
    } catch {
      // Non-critical if annotation extraction fails.
    }

    frame.append(meta, sheet);
    return frame;
  }

  async function renderLanguage(lang, options = {}) {
    const token = ++renderToken;
    currentLang = lang;
    const cfg = CV_CONFIG[lang];

    applyUi(lang);
    if (options.syncUrl !== false) {
      syncUrl(lang);
    }

    const hasExistingSheets = sheetsContainer.children.length > 0;
    const isAlreadyCached = pdfCache.has(lang);

    if (hasExistingSheets && isAlreadyCached) {
      sheetsContainer.classList.add("is-switching");
    } else {
      sheetsContainer.replaceChildren();
      sheetsContainer.classList.remove("is-switching");
      showLoader(lang);
    }

    try {
      const pdfDoc = await loadPdfDocument(lang, (ratio) => {
        if (token !== renderToken) return;
        setLoaderProgress(18 + ratio * 54, cfg.loadingText);
      });
      if (token !== renderToken) return;

      isFallbackMode = false;
      currentTotalPages = pdfDoc.numPages;
      const frames = [];
      for (let i = 1; i <= currentTotalPages; i += 1) {
        if (!loaderNode?.hidden) {
          setLoaderProgress(72 + ((i - 1) / currentTotalPages) * 24, cfg.renderingText(i, currentTotalPages));
        }
        const frame = await renderPageSheet(pdfDoc, i, currentTotalPages, cfg);
        if (token !== renderToken) return;
        frames.push(frame);
        if (!loaderNode?.hidden) {
          setLoaderProgress(72 + (i / currentTotalPages) * 26);
        }
      }

      hideLoader();
      sheetsContainer.replaceChildren(...frames);
      sheetsContainer.classList.remove("is-switching");
      activePage = 1;
      buildPageDock(lang, currentTotalPages);
      setupPageObserver();

      // Preload alternate language quietly for instant switching
      const otherLang = lang === "en" ? "zh" : "en";
      if (!pdfCache.has(otherLang)) {
        loadPdfDocument(otherLang).catch(() => {});
      }
    } catch {
      if (token !== renderToken) return;
      renderNativeFallback(lang);
    }
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.lang;
      if (!next || next === currentLang) return;
      renderLanguage(next);
    });
  });

  layoutButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = btn.dataset.layout;
      if (!next || next === currentLayout) return;
      currentLayout = next;
      updateLayoutState();
    });
  });

  zoomOutBtn?.addEventListener("click", () => {
    if (zoomIndex > 0) {
      zoomIndex -= 1;
      updateZoomControls();
    }
  });

  zoomInBtn?.addEventListener("click", () => {
    if (zoomIndex < ZOOM_STEPS.length - 1) {
      zoomIndex += 1;
      updateZoomControls();
    }
  });

  zoomResetBtn?.addEventListener("click", () => {
    zoomIndex = 2;
    updateZoomControls();
  });

  window.addEventListener("resize", updateLayoutState);

  updateThemeButton();
  updateZoomControls();
  renderLanguage(currentLang, { syncUrl: false });
})();
