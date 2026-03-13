# bt-linkding

A port of the [linkding extension][1] that opens the
bookmark panel in a __persistent popup window__ instead of
the default toolbar popover (the small dropdown that closes
when you click outside).

The purpose of this change is to allow you to navigate away
from the bookmark panel without losing your work---for
example, to copy text from the current page or paste from
another window. The window stays open until you click
__Save__, __Update__, or __Cancel__.

__Features__

* Quickly add a bookmark for the current tab (keyboard
  shortcut: <kbd>Alt</kbd><kbd>Shift</kbd><kbd>L</kbd>)
* Search bookmarks through the Omnibox / address bar
  (keyword: <kbd>ld</kbd>)
* Tag autocomplete, automatic page description detection,
  and all other functionality from the original extension

Works with: Firefox, Chrome

__Screenshot__

![Screenshot][2]

## Installation


### Firefox

The extension is now available for Firefox via [the Firefox extensions marketplace](https://addons.mozilla.org/en-US/firefox/addon/bt-linkding/).

### Chrome

Now available via the [Chrome Web Store](https://chromewebstore.google.com/detail/bt-linkding/kjadapfdpahhhbhlfcgeolgaddkffnpd?pli=1).

## Manual installation

### Firefox

Run the build as described below and then follow the
instructions [here][3] to load it into Firefox.

### Chrome

Run the build as described below and then follow the
instructions [here][4] to load it into Chrome.

## Build

__Requirements__

* Latest LTS Node version
* Latest LTS NPM version
* bash
* zip

Firefox and Chrome require different background script formats.
Use the appropriate build command before loading or packaging:

```
# For Firefox (background scripts)
npm run build:firefox

# For Chrome (service worker)
npm run build:chrome
```

This updates `manifest.json` for the target browser. Then either:

* Load the unpacked extension from the project root (use the
  root directory when prompted)
* Or run `./build.sh` to create a zip in the `dist` folder

The default `npm run build` keeps the current manifest (Firefox
format by default).

## Publishing to extension stores

To create packages for the Firefox and Chrome stores:

```
npm run package:firefox   # → dist/bt-linkding-1.0.0-firefox.zip
npm run package:chrome    # → dist/bt-linkding-1.0.0-chrome.zip
```

See [docs/PUBLISHING.md](docs/PUBLISHING.md) for full store submission instructions.

[1]: https://github.com/sissbruecker/linkding-extension/
[2]: /docs/screenshot.png?raw=true "Screenshot"
[3]: https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/Your_first_WebExtension#installing
[4]: https://developer.chrome.com/docs/extensions/mv3/getstarted/#manifest

