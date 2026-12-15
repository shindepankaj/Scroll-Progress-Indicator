# Scroll Progress Indicator (Chrome Extension)

A Manifest V3 Chrome extension that adds a top vertical scroll progress bar and live percentage badge to every webpage, with global and per-site disable controls.

## Folder Structure
```text
Scroll-Progress-Indicator/
├── manifest.json
├── background.js
├── content.css
├── content.js
├── popup.html
├── popup.js
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
└── README.md
```

## Installation
1. Clone or download this repository.
2. Place `icon16.png`, `icon48.png`, and `icon128.png` inside an `icons/` subfolder.
3. Open Chrome and navigate to `chrome://extensions/`.
4. Enable **Developer mode** in the top-right corner.
5. Click **Load unpacked** and select the `Scroll-Progress-Indicator` folder.

## Usage
- **Global Toggle**: Click **Disable Globally** in the popup to pause the indicator across all websites and show an `OFF` badge on the toolbar icon.
- **Per-Site Disable Rules**: Click **Disable on this site** to exclude the current domain (and its subdomains). Manage or remove excluded sites directly from the **Disabled sites** list in the popup.
