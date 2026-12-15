# Scroll Progress Indicator (Chrome Extension)

![GitHub Release](https://img.shields.io/github/v/release/shindepankaj/Scroll-Progress-Indicator)
![GitHub Downloads (all assets, all releases)](https://img.shields.io/github/downloads/shindepankaj/Scroll-Progress-Indicator/total)
![Manifest V3](https://img.shields.io/badge/Chrome-Manifest%20V3-4285F4)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
![GitHub Repo stars](https://img.shields.io/github/stars/shindepankaj/Scroll-Progress-Indicator)


A Manifest V3 Chrome extension that adds a sleek red vertical scroll progress bar and live percentage badge to the top of any webpage, complete with global and per-site disable controls.

## Features
- **Top Scroll Progress Bar**: Fixed, non-intrusive red gradient bar (`#dc2626` to `#ef4444`) showing real-time reading progress.
- **Live Percentage Badge**: Displays the current scroll percentage in the top-right corner while scrolling and fades out automatically when idle.
- **Global Enable / Disable**: Toggle the indicator across all tabs from the toolbar popup (`OFF` badge appears on the icon when disabled).
- **Per-Site Disable Rules**: Exclude specific domains (and their subdomains) with one click and manage excluded sites directly in the popup.

## Folder Structure
```text
Scroll-Progress-Indicator/
├── .github/
│   └── workflows/
│       └── release.yml
├── icons/
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── manifest.json
├── background.js
├── content.css
├── content.js
├── popup.html
├── popup.js
└── README.md
```

## Installation

### Option 1: Install from GitHub Releases (Recommended)
1. Go to the [Latest Release](../../releases/latest) page.
2. Download the `scroll-progress-indicator-vX.Y.Z.zip` file from the **Assets** section.
3. Extract the downloaded ZIP archive to a permanent folder on your computer.
4. Open Chrome and navigate to `chrome://extensions/`.
5. Enable **Developer mode** in the top-right corner.
6. Click **Load unpacked** and select the extracted folder.

### Option 2: Install from Source
1. Clone or download this repository:
   ```bash
   git clone https://github.com/shindepankaj/Scroll-Progress-Indicator.git
   ```
2. Open Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** in the top-right corner.
4. Click **Load unpacked** and select the `Scroll-Progress-Indicator` folder.

## Usage
- **Global Toggle**: Click the extension icon in the Chrome toolbar and select **Disable Globally** to pause the indicator across all websites.
- **Per-Site Rules**: Click **Disable on this site** to exclude the current domain and its subdomains. Use the `✕` button next to any domain under **Disabled sites** to re-enable it.

## Changelog
See the [GitHub Releases](../../releases) page for version history and release notes.
