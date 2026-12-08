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
    return currentYear > START_YEAR ? `${START_YEAR}-${currentYear}` : `${START_YEAR}`;
  }

  function buildFooterInnerHtml(root) {
    const yearRange = getYearRange();
    return `
      <span class="footer-credit">&copy; Reserved by <i class="fa fa-heart footer-heart" aria-hidden="true"></i>&nbsp;renkaigis. <span data-footer-year>${yearRange}</span>.</span>
      <span class="footer-unit-logo" aria-label="OpenGMS, Nanjing Normal University, Geospatial Intelligence Lab, and Curtin University">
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
      </span>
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
