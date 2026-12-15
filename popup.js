const toggleBtn = document.getElementById("toggleBtn");
const statusBadge = document.getElementById("statusBadge");
const currentDomainEl = document.getElementById("currentDomain");
const siteToggleBtn = document.getElementById("siteToggleBtn");
const disabledListSection = document.getElementById("disabledListSection");
const disabledListEl = document.getElementById("disabledList");

let activeDomain = null;

function normalizeDomain(hostname) {
  return hostname.replace(/^www\./i, "").toLowerCase();
}

function renderUI(enabled, disabledSites) {
  const isSiteDisabled = activeDomain ? disabledSites.includes(activeDomain) : false;

  if (!enabled) {
    statusBadge.textContent = "Disabled";
    statusBadge.classList.add("off");
    toggleBtn.textContent = "Enable Globally";
    toggleBtn.className = "btn-enable";
  } else if (isSiteDisabled) {
    statusBadge.textContent = "Off on Site";
    statusBadge.classList.add("off");
    toggleBtn.textContent = "Disable Globally";
    toggleBtn.className = "btn-disable";
  } else {
    statusBadge.textContent = "Active";
    statusBadge.classList.remove("off");
    toggleBtn.textContent = "Disable Globally";
    toggleBtn.className = "btn-disable";
  }

  if (activeDomain) {
    currentDomainEl.textContent = activeDomain;
    siteToggleBtn.disabled = false;
    siteToggleBtn.textContent = isSiteDisabled
      ? "Enable on this site"
      : "Disable on this site";
  } else {
    currentDomainEl.textContent = "Unsupported page";
    siteToggleBtn.disabled = true;
    siteToggleBtn.textContent = "Disable on this site";
  }

  disabledListEl.innerHTML = "";
  if (disabledSites.length > 0) {
    disabledListSection.style.display = "block";
    disabledSites.forEach((domain) => {
      const row = document.createElement("div");
      row.className = "disabled-item";

      const label = document.createElement("span");
      label.textContent = domain;
      label.title = domain;

      const removeBtn = document.createElement("button");
      removeBtn.className = "remove-btn";
      removeBtn.textContent = "✕";
      removeBtn.title = `Re-enable on ${domain}`;
      removeBtn.addEventListener("click", () => {
        removeDisabledSite(domain);
      });

      row.appendChild(label);
      row.appendChild(removeBtn);
      disabledListEl.appendChild(row);
    });
  } else {
    disabledListSection.style.display = "none";
  }
}

function refreshState() {
  chrome.storage.local.get(
    { extensionEnabled: true, disabledSites: [] },
    (res) => {
      renderUI(res.extensionEnabled, res.disabledSites);
    }
  );
}

function removeDisabledSite(domain) {
  chrome.storage.local.get(
    { extensionEnabled: true, disabledSites: [] },
    (res) => {
      const updated = res.disabledSites.filter((d) => d !== domain);
      chrome.storage.local.set({ disabledSites: updated }, () => {
        renderUI(res.extensionEnabled, updated);
      });
    }
  );
}

chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const urlStr = tabs[0]?.url;
  if (urlStr) {
    try {
      const url = new URL(urlStr);
      if (url.protocol === "http:" || url.protocol === "https:") {
        activeDomain = normalizeDomain(url.hostname);
      }
    } catch (_) {
      activeDomain = null;
    }
  }
  refreshState();
});

toggleBtn.addEventListener("click", () => {
  chrome.storage.local.get(
    { extensionEnabled: true, disabledSites: [] },
    (res) => {
      const nextState = !res.extensionEnabled;
      chrome.storage.local.set({ extensionEnabled: nextState }, () => {
        renderUI(nextState, res.disabledSites);
      });
    }
  );
});

siteToggleBtn.addEventListener("click", () => {
  if (!activeDomain) return;
  chrome.storage.local.get(
    { extensionEnabled: true, disabledSites: [] },
    (res) => {
      const exists = res.disabledSites.includes(activeDomain);
      const updated = exists
        ? res.disabledSites.filter((d) => d !== activeDomain)
        : [...res.disabledSites, activeDomain];

      chrome.storage.local.set({ disabledSites: updated }, () => {
        renderUI(res.extensionEnabled, updated);
      });
    }
  );
});
