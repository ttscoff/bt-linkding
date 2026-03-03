# Publishing to Firefox and Chrome Extension Stores

This guide covers publishing bt-linkding to both addons.mozilla.org (Firefox) and the Chrome Web Store.

## Prerequisites

- **Firefox**: [Mozilla Account](https://accounts.firefox.com/) (create one at addons.mozilla.org)
- **Chrome**: [Google Developer Account](https://chrome.google.com/webstore/devconsole) ($5 one-time registration fee)
- Store assets: screenshots, descriptions, icons (you have icons in `icons/`)

---

## 1. Create Store Packages

Build and package for each store separately:

```bash
# Firefox package (dist/bt-linkding-1.0.0-firefox.zip)
npm run package:firefox

# Chrome package (dist/bt-linkding-1.0.0-chrome.zip)
npm run package:chrome

# Source bundle for store submission (dist/bt-linkding-1.0.0-source.zip)
npm run package:source
```

The source bundle excludes `node_modules`, `dist`, and `build`, and includes everything needed to build the extension (`npm install && npm run build:firefox`).

---

## 2. Firefox Add-ons (addons.mozilla.org)

### Create account and submit

1. Go to [addons.mozilla.org](https://addons.mozilla.org/) and sign in (or register).
2. Open the [Developer Hub](https://addons.mozilla.org/developers/).
3. Click **Submit a New Add-on**.
4. Choose **On this site** (to list on AMO).
5. Upload `dist/bt-linkding-1.0.0-firefox.zip`.
6. Wait for the validator to run. Fix any errors; warnings may be acceptable.
7. Select compatible platforms (Firefox for desktop, optionally Android).
8. **Source code**: If your code is minified, you may need to submit a source package. Create a zip of the source (excluding `node_modules`, `dist`, `.git`) or point to your GitHub repo.
9. Fill out the listing:
   - **Name**: bt-linkding
   - **Summary**: Short description (e.g., "Companion extension for linkding bookmark service with persistent popup window")
   - **Description**: Longer description of features
   - **Categories**: e.g., Bookmarks, Productivity
   - **Support email** and **Support URL** (e.g., your GitHub repo)
   - **License**: MIT (matches your project)
   - **Privacy policy**: Required if you transmit user data. Linkding stores data on the user’s own server; clarify that in your policy.
10. Click **Submit Version**.

### Review

- Review usually takes a few days.
- You’ll get email when it’s approved or if changes are requested.

### Updating

- Go to your add-on’s page on AMO.
- Click **Upload New Version** and upload a new zip.
- Bump the version in `manifest.json`, `manifest.firefox.json`, and `package.json` before building.

---

## 3. Chrome Web Store

### Create account and submit

1. Go to the [Chrome Developer Dashboard](https://chrome.google.com/webstore/devconsole).
2. Pay the one-time $5 registration fee if you haven’t already.
3. Click **New Item**.
4. Upload `dist/bt-linkding-1.0.0-chrome.zip`.
5. Fill out the listing:
   - **Short description** (132 chars max)
   - **Detailed description**
   - **Category**: e.g., Productivity
   - **Screenshots**: At least one (1280x800 or 640x400 recommended)
   - **Small promo tile**: 440x280 (optional but recommended)
   - **Large promo tile**: 920x680 (optional)
6. **Privacy** tab:
   - Declare how you handle user data.
   - Linkding stores data on the user’s own server; explain that clearly.
7. **Distribution** tab:
   - Visibility (public, unlisted, private)
   - Regions
8. Click **Submit for Review**.

### Review

- Review can take from a few hours to a few days.
- You’ll get email when it’s approved or if changes are requested.

### Updating

- Open your extension in the dashboard.
- Click **Package** → **Upload new package**.
- Upload a new zip with an incremented version.

---

## 4. Store Listing Checklist

### Both stores

- [ ] Clear, accurate description
- [ ] Screenshots showing the extension in use
- [ ] Support email and URL
- [ ] Privacy policy (if you transmit user data)

### Firefox-specific

- [ ] Notes for reviewers (e.g., “Requires user’s own linkding instance”)
- [ ] Source code submission if code is minified

### Chrome-specific

- [ ] Promo images (small and large tiles)
- [ ] Single-purpose description (what the extension does in one sentence)

---

## 5. Version Bumping

Before each release, update the version in:

- `package.json`
- `manifest.json`
- `manifest.firefox.json`
- `manifest.chrome.json`

Then run `npm run package:firefox` and `npm run package:chrome` to create new zips.
