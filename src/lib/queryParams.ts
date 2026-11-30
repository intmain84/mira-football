const STORAGE_KEY = "mft:query";

// Remember the landing URL's query string (utm_*, fbclid, ...) for the tab's
// session, so it survives a language switch. A new non-empty query replaces
// the old one; a URL without a query keeps what is stored.
export function captureQuery() {
  if (!window.location.search) return;
  try {
    sessionStorage.setItem(STORAGE_KEY, window.location.search);
  } catch {
    // Storage blocked: getQuery() falls back to the current URL.
  }
}

export function getQuery(): string {
  try {
    return sessionStorage.getItem(STORAGE_KEY) ?? window.location.search;
  } catch {
    return window.location.search;
  }
}
