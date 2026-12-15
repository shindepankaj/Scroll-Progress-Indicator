const DEFAULT_ENABLED = true;

function updateBadge(enabled) {
  chrome.action.setBadgeText({ text: enabled ? "" : "OFF" });
  if (!enabled) {
    chrome.action.setBadgeBackgroundColor({ color: "#64748b" });
  }
}

chrome.runtime.onInstalled.addListener(() => {
  chrome.storage.local.get({ extensionEnabled: DEFAULT_ENABLED }, (res) => {
    chrome.storage.local.set({ extensionEnabled: res.extensionEnabled });
    updateBadge(res.extensionEnabled);
  });
});

chrome.runtime.onStartup.addListener(() => {
  chrome.storage.local.get({ extensionEnabled: DEFAULT_ENABLED }, (res) => {
    updateBadge(res.extensionEnabled);
  });
});

chrome.storage.onChanged.addListener((changes, area) => {
  if (area === "local" && changes.extensionEnabled) {
    updateBadge(changes.extensionEnabled.newValue);
  }
});
