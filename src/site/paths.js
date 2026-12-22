const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export function siteUrl(value) {
  if (!base || value == null) return value;
  if (value instanceof URL && value.origin === window.location.origin) {
    value = `${value.pathname}${value.search}${value.hash}`;
  }
  if (
    typeof value !== "string" ||
    !value.startsWith("/") ||
    value.startsWith("//") ||
    value === base ||
    value.startsWith(`${base}/`)
  ) {
    return value;
  }
  return `${base}${value}`;
}

export function appPath(path = window.location.pathname) {
  if (base && path === base) return "/";
  return base && path.startsWith(`${base}/`) ? path.slice(base.length) : path;
}

export function pushSiteState(state, title, url) {
  window.history.pushState(state, title, siteUrl(url));
}

export function replaceSiteState(state, title, url) {
  window.history.replaceState(state, title, siteUrl(url));
}

export function assignSiteLocation(url) {
  window.location.assign(siteUrl(url));
}

export function replaceSiteLocation(url) {
  window.location.replace(siteUrl(url));
}
