# Privacy Policy for Scroll Progress Indicator

**Last Updated:** December 15, 2026

## Overview
**Scroll Progress Indicator** is a browser extension designed to display a visual scroll progress bar and percentage badge at the top of webpages. Your privacy is important, and this extension is built to operate completely locally within your browser without collecting, transmitting, or sharing any personal data.

## Data Collection and Usage
- **No Personal Information Collected:** Scroll Progress Indicator does **not** collect, store, transmit, or sell personally identifiable information (PII), browsing history, page contents, keystrokes, or analytics.
- **No External Servers or Tracking:** The extension makes zero external network requests. It does not use third-party analytics, advertising SDKs, or telemetry services.
- **Local Preferences Only:** The extension stores only two functional settings locally on your device using the Chrome `storage.local` API:
  1. `extensionEnabled` (boolean): Whether the scroll progress indicator is globally enabled or disabled.
  2. `disabledSites` (list of domain strings): The website hostnames you explicitly choose to exclude via the popup menu.

## Permissions Justification
To function properly, Scroll Progress Indicator requests only the minimum required permissions:
- **`storage`**: Used strictly to save your global enable/disable preference and per-site exclusion list locally in your browser.
- **`activeTab`**: Used solely when you click the extension toolbar icon so the popup can read the current tab's hostname and let you toggle the indicator for that specific site.
- **Host Permissions (`<all_urls>`)**: Used exclusively to inject the visual scroll progress bar and percentage badge into webpages you visit and to calculate vertical scroll position locally in memory.

## Data Sharing and Retention
- **Third-Party Sharing:** None. Because no user data is collected or transmitted off your device, no data is ever shared with third parties.
- **Data Retention & Deletion:** Your local settings remain in `chrome.storage.local` until you remove sites from the exclusion list in the popup, clear extension storage, or uninstall the extension (which automatically deletes all locally stored extension data).

## Changes to This Policy
If future updates introduce changes to how the extension handles settings or permissions, this `PRIVACY.md` file will be updated accordingly with a revised effective date.

## Contact
If you have questions or concerns about this privacy policy, please open an issue on the [Scroll Progress Indicator GitHub repository](https://github.com/shindepankaj/Scroll-Progress-Indicator/issues).
