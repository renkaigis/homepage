/* Single-source shared site footer component.
 * Edit this file once to update the footer across all pages on the site.
 */
(() => {
  const START_YEAR = 2025;

  function detectRootPrefix() {
    const scripts = Array.from(
      document.querySelectorAll('script[src*="assets/js/footer.js"], script[src*="js/footer.js"]')
    );
    const script = document.currentScript || scripts[scripts.length - 1];
    if (script) {
      const rawSrc = script.getAttribute("src") || "";
      const match = rawSrc.match(/(?:assets\/)?js\/footer\.js/);
      if (match) {
        return rawSrc.slice(0, match.index);
      }
    }
    return "";
  }

  function getYearRange() {
    const currentYear = new Date().getFullYear();
    return currentYear > START_YEAR ? `${START_YEAR}–${currentYear}` : `${START_YEAR}`;
  }

  function buildFooterInnerHtml(root) {
    const zh = document.documentElement.lang.startsWith("zh");
    const home = document.querySelector(".site-header .brand")?.getAttribute("href") || root || "./";
    const backToTop = zh ? "返回顶部" : "Back to top";
    return `
      <div class="footer-identity">
        <a class="footer-signature" href="${home}" aria-label="${zh ? "Kai Ren 首页" : "Kai Ren home"}">
          <img class="brand-logo-day" src="${root}image/mine/logo_day.png" alt="" width="48" height="48" />
          <img class="brand-logo-night" src="${root}image/mine/logo_night.png" alt="" width="48" height="48" />
        </a>
        <div class="footer-credit" lang="en">
          <span class="footer-years">&copy; <span data-footer-year>${getYearRange()}</span></span>
          <span><span class="footer-reserved">Reserved by</span>
            <svg class="footer-heart" viewBox="0 0 24 24" fill="currentColor" width="11" height="11" aria-hidden="true">
              <path d="M12 21.1 3.2 12.6C-3.2 6.1 5.5-1.8 12 4.8c6.5-6.6 15.2 1.3 8.8 7.8Z"/>
            </svg>
            <strong>renkaigis</strong>
          </span>
        </div>
      </div>
      <nav class="footer-unit-logo" aria-label="${zh ? "学术机构" : "Academic institutions"}">
        <a href="https://opengmsteam.com/" target="_blank" rel="noopener noreferrer" aria-label="OpenGMS">
          <img class="footer-logo-opengms footer-logo-opengms-blue" src="${root}image/mine/OpenGMS-logo-blue.png" alt="" />
          <img class="footer-logo-opengms footer-logo-opengms-dark" src="${root}image/mine/OpenGMS-logo.png" alt="" />
        </a>
        <a href="https://www.njnu.edu.cn/" target="_blank" rel="noopener noreferrer" aria-label="Nanjing Normal University">
          <img class="footer-logo-black" src="${root}image/mine/NNU-logo-black.png" alt="" />
          <img class="footer-logo-white" src="${root}image/mine/NNU-logo-white.png" alt="" />
        </a>
        <a href="https://yongzesong.com/lab.html" target="_blank" rel="noopener noreferrer" aria-label="Geospatial Intelligence Lab">
          <img class="footer-logo-gsil" src="${root}image/mine/GSIL_logo.png" alt="" />
        </a>
        <a href="https://www.curtin.edu.au/" target="_blank" rel="noopener noreferrer" aria-label="Curtin University">
          <img class="footer-logo-curtin" src="${root}image/mine/Curtin_logo.png" alt="" />
        </a>
      </nav>
      <a class="footer-top" href="#top" aria-label="${backToTop}" title="${backToTop}">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
          stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">
          <path d="M12 20V4m-7 7 7-7 7 7"/>
        </svg>
      </a>
    `.trim();
  }

  function renderFooter() {
    const root = detectRootPrefix();
    const innerHtml = buildFooterInnerHtml(root);

    document.querySelectorAll("[data-site-footer]").forEach((footerEl) => {
      footerEl.innerHTML = `<div class="shell footer-inner">${innerHtml}</div>`;
    });

    document.querySelectorAll("[data-site-footer-inner]").forEach((innerEl) => {
      innerEl.innerHTML = innerHtml;
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", renderFooter);
  } else {
    renderFooter();
  }
})();
