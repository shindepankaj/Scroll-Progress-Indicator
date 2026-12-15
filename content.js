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

  let extensionEnabled = true;
  let disabledSites = [];
  let isActive = true;
  let hideTimeout;

  function normalizeDomain(hostname) {
    return hostname.replace(/^www\./i, "").toLowerCase();
  }

  const currentDomain = normalizeDomain(window.location.hostname);

  function isSiteBlocked(sites) {
    return sites.some(
      (site) => currentDomain === site || currentDomain.endsWith(`.${site}`)
    );
  }

  function mount() {
    if (!container.isConnected) {
      document.documentElement.appendChild(container);
    }
    if (!badge.isConnected) {
      document.documentElement.appendChild(badge);
    }
    updateScrollProgress();
  }

  function unmount() {
    clearTimeout(hideTimeout);
    badge.classList.remove("spi-visible");
    if (container.isConnected) container.remove();
    if (badge.isConnected) badge.remove();
  }

  function evaluateState() {
    isActive = extensionEnabled && !isSiteBlocked(disabledSites);
    if (isActive) {
      mount();
    } else {
      unmount();
    }
  }

  function updateScrollProgress() {
    if (!isActive) return;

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

  chrome.storage.local.get(
    { extensionEnabled: true, disabledSites: [] },
    (res) => {
      extensionEnabled = res.extensionEnabled;
      disabledSites = Array.isArray(res.disabledSites) ? res.disabledSites : [];
      evaluateState();
    }
  );

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== "local") return;
    if (changes.extensionEnabled) {
      extensionEnabled = changes.extensionEnabled.newValue;
    }
    if (changes.disabledSites) {
      disabledSites = Array.isArray(changes.disabledSites.newValue)
        ? changes.disabledSites.newValue
        : [];
    }
    if (changes.extensionEnabled || changes.disabledSites) {
      evaluateState();
    }
  });
})();
