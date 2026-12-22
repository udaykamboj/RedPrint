import { siteUrl } from "./paths.js";

const attributes = ["action", "formAction", "href", "poster", "src", "xlinkHref"];

export function withSiteUrls(type, props) {
  if (import.meta.env.BASE_URL === "/" || typeof type !== "string" || !props) {
    return props;
  }

  const updates = {};
  for (const attribute of attributes) {
    const url = siteUrl(props[attribute]);
    if (url !== props[attribute]) updates[attribute] = url;
  }
  if (typeof props.srcSet === "string" && !props.srcSet.includes("data:")) {
    updates.srcSet = props.srcSet.replace(
      /(^|,\s*)(\/(?!\/)[^\s,]*)/g,
      (_, separator, url) => separator + siteUrl(url),
    );
  }
  if (typeof props.srcDoc === "string") {
    updates.srcDoc = props.srcDoc.replace(
      /\b((?:src|href|poster)=['"])(\/(?!\/)[^'"]*)/gi,
      (_, prefix, url) => prefix + siteUrl(url),
    );
  }
  if (typeof props.style?.backgroundImage === "string") {
    updates.style = {
      ...props.style,
      backgroundImage: props.style.backgroundImage.replace(
        /(url\(['"]?)(\/(?!\/)[^)'"]*)/gi,
        (_, prefix, url) => prefix + siteUrl(url),
      ),
    };
  }
  return Object.keys(updates).length ? { ...props, ...updates } : props;
}
