(() => {
  // Fragment links must stay on the missing page even with a site-wide base URL.
  for (const link of document.querySelectorAll('a[href^="#"]')) {
    link.href = new URL(link.hash, location.href).href;
  }

  const path = location.pathname;
  const root = new URL(document.baseURI).pathname;
  if (path !== root + "404.html" && path !== root + "404") {
    const label = document.querySelector(".missing-path");
    label.textContent = path;
    label.title = path;
    label.hidden = false;
  }

  if (history.length > 1) {
    const back = document.querySelector(".recovery button");
    back.hidden = false;
    back.addEventListener("click", () => history.back());
  }

  const lake = document.querySelector(".lake");
  const needle = lake.querySelector(".needle");
  const motion = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
  lake.addEventListener("pointermove", (event) => {
    if (!motion.matches) return;
    const offset = event.clientX / innerWidth - 0.5;
    needle.style.setProperty("--bearing", (29 + offset * 42) + "deg");
  });
  lake.addEventListener("pointerleave", () => needle.style.removeProperty("--bearing"));
})();
