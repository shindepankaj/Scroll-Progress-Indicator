(() => {
  if (document.getElementById("spi-progress-container")) return;

  const container = document.createElement("div");
  container.id = "spi-progress-container";

  const bar = document.createElement("div");
  bar.id = "spi-progress-bar";
  container.appendChild(bar);

  const badge = document.createElement("div");
  badge.id = "spi-percentage-badge";
  badge.textContent = "0%";

  document.documentElement.appendChild(container);
  document.documentElement.appendChild(badge);

  let hideTimeout;

  function updateScrollProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;

    if (docHeight <= 0) {
      bar.style.width = "0%";
      badge.classList.remove("spi-visible");
      return;
    }

    const percent = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
    const rounded = Math.round(percent);

    bar.style.width = `${percent}%`;
    badge.textContent = `${rounded}%`;
    badge.classList.add("spi-visible");

    clearTimeout(hideTimeout);
    hideTimeout = setTimeout(() => {
      badge.classList.remove("spi-visible");
    }, 1200);
  }

  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("resize", updateScrollProgress, { passive: true });
  updateScrollProgress();
})();
