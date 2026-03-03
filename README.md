# bt-linkding

A port of the [linkding extension](https://github.com/sissbruecker/linkding-extension/) that opens the bookmark panel in a **persistent popup window** instead of the default toolbar popover (the small dropdown that closes when you click outside).

The purpose of this change is to allow you to navigate away from the bookmark panel without losing your work—for example, to copy text from the current page or paste from another window. The window stays open until you click **Save**, **Update**, or **Cancel**.

**Features**
- Quickly add a bookmark for the current tab (keyboard shortcut: <kbd>Alt</kbd><kbd>Shift</kbd><kbd>L</kbd>)
- Search bookmarks through the Omnibox / address bar (keyword: <kbd>ld</kbd>)
- Tag autocomplete, automatic page description detection, and all other functionality from the original extension

Works with: Firefox, Chrome

**Screenshot**

![Screenshot](/docs/screenshot.png?raw=true "Screenshot")

## Installation

This fork is not published to browser extension stores. Use manual installation below.

## Manual installation

### Firefox

Run the build as described below and then follow the instructions [here](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Your_first_WebExtension#installing) to load it into Firefox.

### Chrome

Run the build as described below and then follow the instructions [here](https://developer.chrome.com/docs/extensions/mv3/getstarted/#manifest) to load it into Chrome.

## Build

**Requirements**
- Latest LTS Node version
- Latest LTS NPM version
- bash
- zip

Run the following bash script to generate a build (might need to make the file executable using `chmod +x build.sh`):
```
./build.sh
```

The script does:
- Install all dependencies using NPM
- Runs rollup to transpile and minify source files, with output written to `build`
- Packages the extension contents into a zip file in the `dist` folder

After the build, the root directory contains the complete, unpackaged extension. Use the `manifest.json` file to load it manually into the browser.

The packaged extension can be found in the `dist` folder.
