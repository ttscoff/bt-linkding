export function getBrowser() {
  return typeof browser !== "undefined" ? browser : chrome;
}

export async function getCurrentTabInfo() {
  const tabs = await getBrowser().tabs.query({
    active: true,
    currentWindow: true,
  });
  const tab = tabs && tabs[0];

  return {
    id: tab ? tab.id : "",
    url: tab ? tab.url : "",
    title: tab ? tab.title : "",
  };
}

export async function getTabInfoById(tabId) {
  const tab = await getBrowser().tabs.get(tabId);
  return {
    id: tab.id,
    url: tab.url,
    title: tab.title,
  };
}

function isFirefox() {
  return typeof browser !== "undefined";
}

function useScriptingAPI() {
  const b = typeof browser !== "undefined" ? browser : chrome;
  return typeof b !== "undefined" && !!b.scripting;
}

export async function getBrowserMetadata(tabId) {
  let tab;
  if (tabId) {
    try {
      tab = await getBrowser().tabs.get(tabId);
    } catch {
      tab = null;
    }
  } else {
    const tabs = await getBrowser().tabs.query({
      active: true,
      currentWindow: true,
    });
    tab = tabs?.[0];
  }

  const errorHandler = (error) => {
    console.error("Failed to load browser metadata", error);
    return { title: "", description: "" };
  };

  if (!tab) {
    return { title: "", description: "" };
  }

  if (useScriptingAPI()) {
    function getMetadata() {
      const title =
        document.querySelector("title")?.textContent ||
        document
          .querySelector('meta[property="og:title"]')
          ?.getAttribute("content") ||
        "";
      const description =
        document
          .querySelector('meta[name="description"]')
          ?.getAttribute("content") ||
        document
          .querySelector('meta[property="og:description"]')
          ?.getAttribute("content") ||
        "";
      return { title, description };
    }

    return getBrowser()
      .scripting.executeScript({
        target: { tabId: tab.id },
        func: getMetadata,
      })
      .then((result) => result[0].result)
      .catch(errorHandler);
  } else {
    const code = `
      (function () {
      const title =
        document.querySelector("title")?.textContent ||
        document
          .querySelector('meta[property="og:title"]')
          ?.getAttribute("content") ||
        "";
      const description =
        document
          .querySelector('meta[name="description"]')
          ?.getAttribute("content") ||
        document
          .querySelector('meta[property="og:description"]')
          ?.getAttribute("content") ||
        "";
        return { title, description };
      })();
    `;

    return getBrowser()
      .tabs.executeScript(tab.id, { code })
      .then((result) => result[0])
      .catch(errorHandler);
  }
}

export function getStorage() {
  if (
    typeof browser !== "undefined" &&
    typeof browser.storage !== "undefined"
  ) {
    return browser.storage.local;
  } else if (
    typeof chrome !== "undefined" &&
    typeof chrome.storage !== "undefined"
  ) {
    return chrome.storage.local;
  } else {
    throw new Error("Storage API not found.");
  }
}

export async function getStorageItem(key) {
  const storage = getStorage();
  const results = await storage.get([key]);
  let data = results[key];

  if (!data) {
    // Try lookup in local storage as fallback, which was used for storing
    // settings in Firefox before switching to storage API
    try {
      data = localStorage.getItem(key);
    } catch (e) {
      // Ignore
    }
  }

  return data;
}

export function setStorageItem(key, value) {
  const storage = getStorage();
  return storage.set({ [key]: value });
}

export function openOptions() {
  getBrowser().runtime.openOptionsPage();
  window.close();
}

export function showBadge(tabId) {
  const browser = getBrowser();
  const action = browser.browserAction || browser.action;
  action.setBadgeText({ text: "★", tabId: tabId });
  action.setBadgeTextColor({ color: "#FFE234", tabId: tabId });
  action.setBadgeBackgroundColor({
    color: "rgba(100,100,100,1)",
    tabId: tabId,
  });
}

export function removeBadge(tabId) {
  const browser = getBrowser();
  const action = browser.browserAction || browser.action;
  action.setBadgeText({ text: "", tabId: tabId });
}

export function showSuccessBadge(tabId) {
  const browser = getBrowser();
  const action = browser.browserAction || browser.action;
  action.setBadgeText({ text: "✔", tabId: tabId });
  action.setBadgeTextColor({ color: "#FFFFFF", tabId: tabId });
  action.setBadgeBackgroundColor({
    color: "rgba(76,175,80,1)",
    tabId: tabId,
  });
}

export function runSinglefile() {
  const browser = getBrowser();
  const extensionId = isFirefox()
    ? "{531906d3-e22f-4a6c-a102-8057b88a1a63}"
    : "mpiodijhokgodhhofbcjdecpffjipkle";
  browser.runtime.sendMessage(extensionId, "save-page");
}

export function createTab(url) {
  const browser = getBrowser();
  browser.tabs.create({ url });
}

/**
 * Request host permission for the user's linkding server (Chrome only).
 * Must be called before API requests when using optional_host_permissions.
 * Returns true if permission was granted or already exists.
 */
export async function requestLinkdingHostPermission(baseUrl) {
  const b = getBrowser();
  if (!baseUrl || !b.permissions) return true;

  try {
    const url = new URL(baseUrl);
    const origin = `${url.origin}/*`;

    const granted = await b.permissions.contains({ origins: [origin] });
    if (granted) return true;

    return await b.permissions.request({ origins: [origin] });
  } catch {
    return false;
  }
}
